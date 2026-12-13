/* qr.js — 가게 명함 현장 QR용 최소 QR 인코더 (바이트 모드, ECC M, 버전 1~10)
   외부 라이브러리 없이 동작합니다. qrMatrix(text) → { size, rows } (rows: '1'/'0' 문자열 배열) */
(function (global) {
  'use strict';

  /* RS 블록 표: [블록 수, 블록당 총 코드워드, 블록당 데이터 코드워드] */
  var RS = {
    1: [[1, 26, 16]],
    2: [[1, 44, 28]],
    3: [[1, 70, 44]],
    4: [[2, 50, 32]],
    5: [[2, 67, 43]],
    6: [[4, 43, 27]],
    7: [[4, 49, 31]],
    8: [[2, 60, 38], [2, 61, 39]],
    9: [[3, 58, 36], [2, 59, 37]],
    10: [[4, 69, 43], [1, 70, 44]]
  };

  var ALIGN = {
    1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30],
    6: [6, 34], 7: [6, 22, 38], 8: [6, 24, 42], 9: [6, 26, 46], 10: [6, 28, 50]
  };

  /* GF(2^8) */
  var EXP = new Array(512), LOG = new Array(256);
  (function () {
    var x = 1;
    for (var i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (var j = 255; j < 512; j++) EXP[j] = EXP[j - 255];
  })();

  function mul(a, b) {
    if (a === 0 || b === 0) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  function genPoly(deg) {
    var poly = [1];
    for (var i = 0; i < deg; i++) {
      var next = new Array(poly.length + 1);
      next[0] = poly[0];
      for (var k = 1; k < poly.length; k++) next[k] = poly[k] ^ mul(EXP[i], poly[k - 1]);
      next[poly.length] = mul(EXP[i], poly[poly.length - 1]);
      poly = next;
    }
    return poly;
  }

  function utf8(text) {
    var bytes = [];
    for (var i = 0; i < text.length; i++) {
      var c = text.charCodeAt(i);
      if (c < 0x80) bytes.push(c);
      else if (c < 0x800) {
        bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      } else if (c >= 0xd800 && c <= 0xdbff && i + 1 < text.length) {
        var c2 = text.charCodeAt(i + 1);
        var cp = 0x10000 + ((c - 0xd800) << 10) + (c2 - 0xdc00);
        bytes.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
        i++;
      } else {
        bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }
    return bytes;
  }

  function blocks(ver) {
    var out = [], spec = RS[ver], eccLen = 0;
    for (var i = 0; i < spec.length; i++) {
      eccLen = spec[i][1] - spec[i][2];
      for (var n = 0; n < spec[i][0]; n++) {
        out.push({ total: spec[i][1], data: spec[i][2], ecc: eccLen });
      }
    }
    return out;
  }

  function capacity(ver) {
    var b = blocks(ver), sum = 0;
    for (var i = 0; i < b.length; i++) sum += b[i].data;
    return sum;
  }

  function buildCodewords(bytes, ver) {
    var bl = blocks(ver);
    var totalData = capacity(ver);
    var bits = [];
    function push(val, len) {
      for (var i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    }
    push(4, 4);                       /* 바이트 모드 */
    push(bytes.length, ver < 10 ? 8 : 16);
    for (var i = 0; i < bytes.length; i++) push(bytes[i], 8);

    var capBits = totalData * 8;
    var term = Math.min(4, capBits - bits.length);
    for (var t = 0; t < term; t++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    var data = [];
    for (var b = 0; b < bits.length; b += 8) {
      var v = 0;
      for (var k = 0; k < 8; k++) v = (v << 1) | bits[b + k];
      data.push(v);
    }
    var pads = [0xec, 0x11], p = 0;
    while (data.length < totalData) { data.push(pads[p++ % 2]); }

    /* 블록 분할 */
    var dataBlocks = [], eccBlocks = [], offset = 0;
    for (var bi = 0; bi < bl.length; bi++) {
      var spec = bl[bi];
      var d = data.slice(offset, offset + spec.data);
      offset += spec.data;
      var gen = genPoly(spec.ecc);
      var buf = d.concat(new Array(spec.ecc).fill(0));
      for (var i2 = 0; i2 < spec.data; i2++) {
        var factor = buf[i2];
        if (factor !== 0) {
          for (var j = 0; j <= spec.ecc; j++) buf[i2 + j] ^= mul(gen[j], factor);
        }
      }
      dataBlocks.push(d);
      eccBlocks.push(buf.slice(spec.data));
    }

    /* 인터리브: 데이터(열 단위) → ECC(열 단위) */
    var out = [], maxData = 0, maxEcc = 0;
    for (var i3 = 0; i3 < dataBlocks.length; i3++) {
      maxData = Math.max(maxData, dataBlocks[i3].length);
      maxEcc = Math.max(maxEcc, eccBlocks[i3].length);
    }
    for (var c = 0; c < maxData; c++) {
      for (var r = 0; r < dataBlocks.length; r++) {
        if (c < dataBlocks[r].length) out.push(dataBlocks[r][c]);
      }
    }
    for (var c2 = 0; c2 < maxEcc; c2++) {
      for (var r2 = 0; r2 < eccBlocks.length; r2++) {
        if (c2 < eccBlocks[r2].length) out.push(eccBlocks[r2][c2]);
      }
    }
    return out;
  }

  function bitLen(n) {
    var len = 0;
    while (n !== 0) { len++; n >>>= 1; }
    return len;
  }

  function bchFormat(data) {
    var d = data << 10;
    while (bitLen(d) - bitLen(0x537) >= 0) d ^= 0x537 << (bitLen(d) - bitLen(0x537));
    return ((data << 10) | d) ^ 0x5412;
  }

  function bchVersion(v) {
    var d = v << 12;
    while (bitLen(d) - bitLen(0x1f25) >= 0) d ^= 0x1f25 << (bitLen(d) - bitLen(0x1f25));
    return (v << 12) | d;
  }

  function makeMatrix(ver, codewords) {
    var size = ver * 4 + 17;
    var m = [], reserved = [];
    for (var y = 0; y < size; y++) {
      m.push(new Array(size).fill(0));
      reserved.push(new Array(size).fill(0));
    }

    function setFn(x, y, dark) {
      if (x < 0 || y < 0 || x >= size || y >= size) return;
      m[y][x] = dark ? 1 : 0;
      reserved[y][x] = 1;
    }

    function finder(cx, cy) {
      for (var dy = -1; dy <= 7; dy++) {
        for (var dx = -1; dx <= 7; dx++) {
          var x = cx + dx, y = cy + dy;
          if (x < 0 || y < 0 || x >= size || y >= size) continue;
          var on = (dx >= 0 && dx <= 6 && dy >= 0 && dy <= 6) &&
            (dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4));
          setFn(x, y, on);
        }
      }
    }

    finder(0, 0);
    finder(size - 7, 0);
    finder(0, size - 7);

    /* 타이밍 패턴 */
    for (var i = 8; i < size - 8; i++) {
      setFn(i, 6, i % 2 === 0);
      setFn(6, i, i % 2 === 0);
    }

    /* 얼라인먼트 패턴 */
    var pos = ALIGN[ver];
    for (var a = 0; a < pos.length; a++) {
      for (var b = 0; b < pos.length; b++) {
        var ax = pos[a], ay = pos[b];
        if ((ax <= 8 && ay <= 8) || (ax <= 8 && ay >= size - 9) || (ax >= size - 9 && ay <= 8)) continue;
        for (var uy = -2; uy <= 2; uy++) {
          for (var ux = -2; ux <= 2; ux++) {
            var onA = Math.max(Math.abs(ux), Math.abs(uy)) !== 1;
            setFn(ax + ux, ay + uy, onA);
          }
        }
      }
    }

    /* 포맷 정보 자리 예약 */
    for (var f = 0; f <= 8; f++) { setFn(f, 8, false); setFn(8, f, false); }
    for (var f2 = 1; f2 <= 8; f2++) { setFn(size - f2, 8, false); setFn(8, size - f2, false); }
    setFn(8, size - 8, true);   /* 다크 모듈 */

    /* 버전 정보 (v7 이상) */
    if (ver >= 7) {
      var vbits = bchVersion(ver);
      for (var v = 0; v < 18; v++) {
        var bit = (vbits >> v) & 1;
        setFn(Math.floor(v / 3), size - 11 + (v % 3), bit === 1);
        setFn(size - 11 + (v % 3), Math.floor(v / 3), bit === 1);
      }
    }

    /* 데이터 배치 */
    var bi = 0, bitIdx = 0;
    var dir = -1, y = size - 1;
    for (var x = size - 1; x > 0; x -= 2) {
      if (x === 6) x = 5;
      for (;;) {
        for (var c = 0; c < 2; c++) {
          var xx = x - c;
          if (!reserved[y][xx]) {
            var bit2 = 0;
            if (bi < codewords.length * 8) {
              bit2 = (codewords[bi] >> (7 - bitIdx)) & 1;
              bitIdx++;
              if (bitIdx === 8) { bitIdx = 0; bi++; }
            }
            m[y][xx] = bit2;
          }
        }
        y += dir;
        if (y < 0 || y >= size) { y -= dir; dir = -dir; break; }
      }
    }

    /* 마스크 선택 */
    function masked(mask) {
      var copy = m.map(function (row) { return row.slice(); });
      for (var yy = 0; yy < size; yy++) {
        for (var xx2 = 0; xx2 < size; xx2++) {
          if (reserved[yy][xx2]) continue;
          var inv;
          switch (mask) {
            case 0: inv = (yy + xx2) % 2 === 0; break;
            case 1: inv = yy % 2 === 0; break;
            case 2: inv = xx2 % 3 === 0; break;
            case 3: inv = (yy + xx2) % 3 === 0; break;
            case 4: inv = (Math.floor(yy / 2) + Math.floor(xx2 / 3)) % 2 === 0; break;
            case 5: inv = ((yy * xx2) % 2 + (yy * xx2) % 3) === 0; break;
            case 6: inv = (((yy * xx2) % 2 + (yy * xx2) % 3) % 2) === 0; break;
            default: inv = (((yy + xx2) % 2 + (yy * xx2) % 3) % 2) === 0; break;
          }
          if (inv) copy[yy][xx2] ^= 1;
        }
      }
      return copy;
    }

    function putFormat(grid, mask) {
      var bits = bchFormat((0 << 3) | mask); /* ECC M = 00 */
      for (var i4 = 0; i4 <= 5; i4++) grid[i4][8] = (bits >> i4) & 1;
      grid[7][8] = (bits >> 6) & 1;
      grid[8][8] = (bits >> 7) & 1;
      grid[8][7] = (bits >> 8) & 1;
      for (var i5 = 9; i5 <= 14; i5++) grid[8][14 - i5] = (bits >> i5) & 1;
      for (var i6 = 0; i6 <= 7; i6++) grid[8][size - 1 - i6] = (bits >> i6) & 1;
      for (var i7 = 8; i7 <= 14; i7++) grid[size - 15 + i7][8] = (bits >> i7) & 1;
      grid[size - 8][8] = 1;
    }

    function penalty(grid) {
      var score = 0, s = size, x2, y2;
      /* 규칙 1: 같은 색 5개 이상 연속 */
      for (y2 = 0; y2 < s; y2++) {
        var run = 1;
        for (x2 = 1; x2 < s; x2++) {
          if (grid[y2][x2] === grid[y2][x2 - 1]) { run++; if (run === 5) score += 3; else if (run > 5) score++; }
          else run = 1;
        }
      }
      for (x2 = 0; x2 < s; x2++) {
        var run2 = 1;
        for (y2 = 1; y2 < s; y2++) {
          if (grid[y2][x2] === grid[y2 - 1][x2]) { run2++; if (run2 === 5) score += 3; else if (run2 > 5) score++; }
          else run2 = 1;
        }
      }
      /* 규칙 2: 2x2 같은 색 블록 */
      for (y2 = 0; y2 < s - 1; y2++) {
        for (x2 = 0; x2 < s - 1; x2++) {
          var v = grid[y2][x2];
          if (v === grid[y2][x2 + 1] && v === grid[y2 + 1][x2] && v === grid[y2 + 1][x2 + 1]) score += 3;
        }
      }
      /* 규칙 3: 1:1:3:1:1 패턴 */
      var pat1 = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0];
      var pat2 = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
      function match(arr, p, at) {
        for (var i8 = 0; i8 < 11; i8++) if (arr[at + i8] !== p[i8]) return false;
        return true;
      }
      for (y2 = 0; y2 < s; y2++) {
        for (x2 = 0; x2 <= s - 11; x2++) {
          if (match(grid[y2], pat1, x2) || match(grid[y2], pat2, x2)) score += 40;
        }
      }
      for (x2 = 0; x2 < s; x2++) {
        var col = [];
        for (y2 = 0; y2 < s; y2++) col.push(grid[y2][x2]);
        for (y2 = 0; y2 <= s - 11; y2++) {
          if (match(col, pat1, y2) || match(col, pat2, y2)) score += 40;
        }
      }
      /* 규칙 4: 어두운 모듈 비율 */
      var dark = 0;
      for (y2 = 0; y2 < s; y2++) for (x2 = 0; x2 < s; x2++) dark += grid[y2][x2];
      var ratio = Math.abs((dark * 100) / (s * s) - 50);
      score += Math.floor(ratio / 5) * 10;
      return score;
    }

    var best = null, bestScore = Infinity;
    for (var mask = 0; mask < 8; mask++) {
      var g = masked(mask);
      putFormat(g, mask);
      var sc = penalty(g);
      if (sc < bestScore) { bestScore = sc; best = g; }
    }
    return best;
  }

  function qrMatrix(text) {
    var bytes = utf8(String(text));
    var ver = 0;
    for (var v = 1; v <= 10; v++) {
      var capBits = capacity(v) * 8;
      var header = 4 + (v < 10 ? 8 : 16);
      if (header + bytes.length * 8 <= capBits) { ver = v; break; }
    }
    if (!ver) return null;
    var cw = buildCodewords(bytes, ver);
    var grid = makeMatrix(ver, cw);
    var rows = grid.map(function (row) { return row.join(''); });
    return { size: ver * 4 + 17, version: ver, rows: rows };
  }

  function qrSvg(text, opts) {
    var q = qrMatrix(text);
    if (!q) return '';
    opts = opts || {};
    var quiet = opts.quiet == null ? 3 : opts.quiet;
    var dim = q.size + quiet * 2;
    var dark = opts.dark || '#17150F';
    var light = opts.light || '#FCFAF4';
    var path = [];
    for (var y = 0; y < q.size; y++) {
      var x = 0;
      while (x < q.size) {
        if (q.rows[y].charAt(x) === '1') {
          var start = x;
          while (x < q.size && q.rows[y].charAt(x) === '1') x++;
          path.push('M' + (start + quiet) + ' ' + (y + quiet) + 'h' + (x - start) + 'v1h-' + (x - start) + 'z');
        } else x++;
      }
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + dim + ' ' + dim + '" shape-rendering="crispEdges" role="img" aria-label="가게 명함 QR 코드">' +
      '<rect width="' + dim + '" height="' + dim + '" fill="' + light + '"/>' +
      '<path d="' + path.join('') + '" fill="' + dark + '"/></svg>';
  }

  global.qrMatrix = qrMatrix;
  global.qrSvg = qrSvg;
})(typeof globalThis !== 'undefined' ? globalThis : this);
