/* AI 가게 명함 — 한 줄 생성기 · 업종 예시 탭 · QR */
(function () {
  'use strict';

  var SITE = 'https://gthan74-ops.github.io/azit-anseong/ai-store-card/';

  /* ── 업종별 기본값 ─────────────────────────────────── */
  var CATS = {
    food: {
      label: '음식점',
      hours: '17:00–23:00 · 매주 월 휴무',
      place: '경기 안성시 공도읍 만정리',
      menu: '곱창 · 볶음밥 · 주류',
      type: 'Restaurant',
      cuisine: '한식 · 숯불구이',
      prefix: '오늘은 ',
      ask: '{name} 오늘 뭐가 좋아?',
      close: '자리가 없을 수 있으니 방문 전에 전화로 확인해 보세요.'
    },
    bakery: {
      label: '카페 · 베이커리',
      hours: '08:00–19:00 · 재료 소진 시 마감',
      place: '경기 안성시 공도읍',
      menu: '소금빵 · 식빵 · 커피',
      type: 'Bakery',
      prefix: '오늘은 ',
      ask: '{name} 오늘 뭐가 좋아?',
      close: '재료가 떨어지면 일찍 마감하니 오후 방문 전에 확인해 보세요.'
    },
    local: {
      label: '로컬 특산품',
      hours: '10:00–18:00 · 주말에도 열립니다',
      place: '경기 안성시 공도읍 아지트 안성',
      menu: '요리소금 · 스틱 포장 · 선물 세트',
      type: 'Store',
      prefix: '',
      ask: '{name} 이거 뭐야?',
      close: '시식과 구매 문의를 받습니다.'
    },
    beauty: {
      label: '미용 · 뷰티',
      hours: '화–일 10:00–19:00 · 월 휴무',
      place: '경기 안성시 공도읍',
      menu: '커트 · 두피 클리닉 · 헤어 스파',
      type: 'HairSalon',
      prefix: '',
      ask: '{name} 예약할 수 있어?',
      close: '예약제로 운영하니 원하는 시간을 미리 잡아 두세요.'
    },
    class: {
      label: '학원 · 공방',
      hours: '수–일 10:00–18:00 · 클래스 예약제',
      place: '경기 안성시 공도읍 만정리',
      menu: '원데이 클래스 · 정규반 · 재료 포함',
      type: 'EducationalOrganization',
      prefix: '오늘은 ',
      ask: '{name} 이번 주 수업 있어?',
      close: '클래스는 예약제로, 인원이 차면 마감됩니다.'
    },
    service: {
      label: '동네 서비스',
      hours: '09:00–21:00 · 연중무휴',
      place: '경기 안성시 공도읍',
      menu: '출장 열쇠 · 도어락 교체 · 잠금 수리',
      type: 'HomeAndConstructionBusiness',
      prefix: '오늘은 ',
      ask: '{name} 오늘 문 여나요?',
      close: '급하면 전화로 바로 연락하세요.'
    },
    etc: {
      label: '동네 가게',
      hours: '10:00–19:00 · 일요일 휴무',
      place: '경기 안성시 공도읍',
      menu: '대표 메뉴와 가격은 등록할 때 채워집니다',
      type: 'LocalBusiness',
      prefix: '',
      ask: '{name} 오늘 영업해?',
      close: '방문 전에 전화로 확인해 보세요.'
    }
  };

  /* ── 예시 가게 6곳 (업종 갤러리와 같은 정보) ─────────── */
  var PRESETS = [
    {
      key: '공도곱창', name: '공도 참숯곱창', code: '/공도곱창', cat: 'food',
      line: '공도곱창 · 한우곱창 2인분 시 볶음밥 무료',
      feature: '한우곱창 2인분 시 볶음밥 무료',
      say: '오늘은 한우곱창 2인분을 시키면 볶음밥이 무료입니다.',
      hours: '17:00–23:00 · 매주 월 휴무',
      place: '경기 안성시 공도읍 만정리',
      menu: '한우소곱창 22,000 · 야채곱창 13,000',
      cuisine: '숯불 곱창'
    },
    {
      key: '오늘의식빵', name: '오늘의식빵', code: '/오늘의식빵', cat: 'bakery',
      line: '오늘의식빵 · 매일 아침 8시 갓 구운 소금빵',
      feature: '매일 아침 8시 갓 구운 소금빵',
      say: '오늘은 아침 8시에 갓 구운 소금빵을 냅니다.',
      hours: '08:00–19:00 · 재료 소진 시 마감',
      place: '경기 안성시 공도읍',
      menu: '소금빵 3,000 · 식빵 6,500 · 커피 3,500'
    },
    {
      key: '황금배소금', name: '황금배소금', code: '/황금배소금', cat: 'local',
      line: '황금배소금 · 안성 배즙 5회 코팅 천일염',
      feature: '안성 배즙 5회 코팅 천일염',
      say: '안성 배즙을 다섯 번 코팅한 천일염입니다.',
      hours: '10:00–18:00 · 주말에도 열립니다',
      place: '경기 안성시 공도읍 아지트 안성',
      menu: '황금배소금 120g · 스틱 포장 · 시식 세트'
    },
    {
      key: '결헤어살롱', name: '결 헤어살롱', code: '/결헤어살롱', cat: 'beauty',
      line: '결 헤어살롱 · 1인 예약제 두피 클리닉',
      feature: '1인 예약제 두피 클리닉',
      say: '한 사람씩 예약받는 두피 클리닉을 합니다.',
      hours: '화–일 10:00–19:00 · 월 휴무',
      place: '경기 안성시 공도읍',
      menu: '커트 · 두피 클리닉 · 헤어 스파'
    },
    {
      key: '만정도자기공방', name: '만정 도자기공방', code: '/만정도자기공방', cat: 'class',
      line: '만정도자기공방 · 주말 원데이 클래스 두 자리 남음',
      feature: '주말 원데이 클래스, 두 자리 남음',
      say: '이번 주 토요일 오후 2시 원데이 클래스에 두 자리가 남았습니다.',
      hours: '수–일 10:00–18:00 · 클래스 예약제',
      place: '경기 안성시 공도읍 만정리',
      menu: '원데이 클래스 · 정규반 · 재료 포함'
    },
    {
      key: '한길열쇠', name: '한길열쇠', code: '/한길열쇠', cat: 'service',
      line: '한길열쇠 · 공도·만정 출장 열쇠 20분 도착',
      feature: '공도·만정 출장 열쇠 20분 도착',
      say: '공도·만정 일대는 20분 안에 도착합니다.',
      ask: '{name} 지금 출장 돼?',
      hours: '09:00–21:00 · 연중무휴',
      place: '경기 안성시 공도읍',
      menu: '출장 열쇠 · 도어락 교체 · 잠금 수리'
    }
  ];

  /* ── 문장 다듬기 ───────────────────────────────────── */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function sentence(text) {
    var t = String(text || '').trim().replace(/[.。]+$/, '');
    if (!t) return '';
    if (/(니다|어요|아요|해요|세요|합니다)$/.test(t)) return t + '.';
    if (/남음$/.test(t)) return t.replace(/남음$/, '남아 있습니다') + '.';
    if (/있음$/.test(t)) return t.replace(/있음$/, '있습니다') + '.';
    if (/중$/.test(t)) return t + '입니다.';
    if (/무료$/.test(t)) return t + '입니다.';
    if (/도착$/.test(t)) return t + '합니다.';
    return t + '입니다.';
  }

  function hoursSentence(hours) {
    var parts = String(hours).split('·').map(function (s) { return s.trim(); }).filter(Boolean);
    if (parts.length > 1) {
      var tail = parts.slice(1).join(', ');
      var end = /(니다|어요|아요|해요|세요)$/.test(tail) ? '.' : '입니다.';
      return parts[0] + ' 운영하고, ' + tail + end;
    }
    return parts[0] + '에 운영합니다.';
  }

  function inferCat(text) {
    var t = text || '';
    var rules = [
      ['service', /열쇠|도어락|잠금|수리|철물|세탁|청소|이사|배관|정비|카센터|부동산|꽃집|출장/],
      ['beauty', /헤어|미용|살롱|네일|피부|두피|왁싱|바버|뷰티|속눈썹/],
      ['class', /공방|학원|클래스|원데이|레슨|교습|과외|스쿨|도자기|목공|요가|필라테스/],
      ['bakery', /식빵|빵|베이커리|카페|커피|디저트|케이크|도넛|브런치|소금빵/],
      ['local', /소금|배즙|특산|농장|과수|된장|장아찌|청년|로컬|스튜디오/],
      ['food', /곱창|고기|식당|국밥|분식|치킨|피자|횟집|순대|백반|삼겹|갈비|파스타|라멘|정식|술집/]
    ];
    for (var i = 0; i < rules.length; i++) {
      if (rules[i][1].test(t)) return rules[i][0];
    }
    return 'etc';
  }

  /* ── 한 줄 파싱 ───────────────────────────────────── */
  function parseLine(raw) {
    var line = String(raw || '').replace(/\s+/g, ' ').trim();
    if (!line) return null;
    var name = line, feature = '';
    var m = line.match(/(.+?)\s*[·|｜:：–—]\s*(.*)$/);
    if (!m) m = line.match(/(.+?)\s+-\s+(.*)$/);
    if (m && m[1].trim()) {
      name = m[1].trim();
      feature = m[2].trim();
    } else {
      var sp = line.indexOf(' ');
      if (sp > 0) {
        name = line.slice(0, sp).trim();
        feature = line.slice(sp + 1).trim();
      }
    }
    name = name.replace(/^["'“”‘’\[]+|["'“”‘’\]]+$/g, '').trim();
    feature = feature.replace(/^[\s\-–—:：·]+/, '').replace(/[.。]+$/, '').trim();
    if (!name) return null;
    if (name.length > 24) name = name.slice(0, 24);
    if (feature.length > 70) feature = feature.slice(0, 70);
    return { name: name, feature: feature };
  }

  function findPreset(text) {
    var flat = String(text || '').replace(/\s+/g, '');
    for (var i = 0; i < PRESETS.length; i++) {
      if (flat.indexOf(PRESETS[i].key) !== -1) return PRESETS[i];
    }
    return null;
  }

  function buildStore(raw) {
    var p = parseLine(raw) || { name: '가게명', feature: '' };
    var preset = findPreset(raw);
    var name = preset ? preset.name : p.name;
    var code = preset ? preset.code : '/' + name.replace(/\s+/g, '');
    var catKey = preset ? preset.cat : inferCat(name + ' ' + p.feature);
    var cat = CATS[catKey] || CATS.etc;
    var feature = p.feature || (preset ? preset.feature : '');
    var hours = preset ? preset.hours : cat.hours;
    var place = preset ? preset.place : cat.place;
    var menu = preset ? preset.menu : cat.menu;

    var say = '';
    if (preset && preset.say) say = preset.say;
    else if (feature) say = cat.prefix + sentence(feature);

    var ask = ((preset && preset.ask) || cat.ask || '{name} 오늘 영업해?').replace('{name}', name);
    var ai = '네, ' + name + '입니다.';
    if (say) ai += ' ' + say;
    ai += ' ' + hoursSentence(hours);
    ai += ' ' + place + '에 있습니다.';
    ai += ' ' + cat.close;

    return {
      name: name, code: code, cat: cat, catKey: catKey,
      feature: feature, say: say, hours: hours, place: place, menu: menu,
      ask: ask, ai: ai
    };
  }

  /* ── QR 주소 ──────────────────────────────────────── */
  function cardUrl(name) {
    var short = String(name).replace(/\s+/g, '').slice(0, 12);
    var url = SITE + '?c=' + encodeURIComponent(short);
    if (typeof qrMatrix === 'function' && !qrMatrix(url)) return SITE;
    return url;
  }

  function qrInto(el, url, size) {
    if (!el) return;
    if (typeof qrSvg !== 'function') { el.textContent = ''; return; }
    var svg = qrSvg(url, { quiet: 2, dark: '#17150F', light: '#FFFFFF' });
    if (!svg) return;
    el.innerHTML = svg;
  }

  /* ── 화면 요소 ────────────────────────────────────── */
  var el = {
    form: document.getElementById('makeForm'),
    input: document.getElementById('lineInput'),
    stage: document.getElementById('stage'),
    state: document.getElementById('stageState'),
    aiAsk: document.getElementById('aiAsk'),
    aiText: document.getElementById('aiText'),
    aiSrc: document.getElementById('aiSrc'),
    aiApi: document.getElementById('aiApi'),
    aiMini: document.getElementById('aiMiniCard'),
    cardCode: document.getElementById('cardCode'),
    cardName: document.getElementById('cardName'),
    cardHours: document.getElementById('cardHours'),
    cardMenu: document.getElementById('cardMenu'),
    cardPromo: document.getElementById('cardPromo'),
    cardQr: document.getElementById('cardQr'),
    cardUrl: document.getElementById('cardUrl'),
    llms: document.getElementById('codeLlms'),
    json: document.getElementById('codeJson'),
    copyBtn: document.getElementById('copyBtn'),
    copyState: document.getElementById('copyState')
  };
  if (!el.form) return;

  var current = null;
  var typingTimer = null;
  var started = false;
  var dirty = false;

  /* 마지막으로 만든 한 줄을 이 기기에 남긴다(키 하나에 값 하나) */
  var LS_KEY = 'sim.line';
  try {
    var savedLine = window.localStorage.getItem(LS_KEY);
    if (savedLine) el.input.value = savedLine;
  } catch (e) { /* 저장이 막혀 있어도 화면은 그대로 동작한다 */ }

  function menuHtml(menu) {
    return '<b>대표 메뉴</b>' + esc(menu);
  }

  function render(store, animate) {
    current = store;
    var promoHtml = store.feature ? esc(store.feature) : '오늘의 안내는 등록 후 표시됩니다';

    el.aiAsk.textContent = store.ask;
    el.aiText.textContent = store.ai;
    el.aiSrc.textContent = '출처 · AI 가게 명함 ' + store.code + ' · 방금 갱신';
    el.aiApi.textContent = 'GET /v1/stores/' + store.code.replace(/^\//, '') + ' → 200 OK · 0.2s';

    el.aiMini.innerHTML =
      '<div class="mini-top"><span class="mini-code mono">' + esc(store.code) + '</span><span class="mini-badge">공식</span></div>' +
      '<p class="mini-name">' + esc(store.name) + '</p>' +
      '<p class="mini-line">' + esc(store.hours) + '</p>' +
      (store.feature ? '<p class="mini-promo">' + esc(store.feature) + '</p>' : '');

    el.cardCode.textContent = store.code;
    el.cardName.textContent = store.name;
    el.cardHours.innerHTML = esc(store.hours.split('·')[0].trim()) + '<br>' + esc(store.place);
    el.cardMenu.innerHTML = menuHtml(store.menu);
    el.cardPromo.textContent = promoHtml;

    var url = cardUrl(store.name);
    qrInto(el.cardQr, url, 78);
    el.cardUrl.innerHTML = 'gthan74-ops.github.io<br>/azit-anseong/ai-store-card/?c=' + esc(store.name.replace(/\s+/g, '').slice(0, 12));

    el.llms.textContent =
      '# ' + store.name + ' (' + store.code + ')\n' +
      '> ' + (store.feature || '오늘의 안내는 등록 후 표시됩니다') + '\n\n' +
      '## 기본 정보\n' +
      '- 위치: ' + store.place + '\n' +
      '- 영업시간: ' + store.hours + '\n' +
      '- 대표 메뉴: ' + store.menu + '\n' +
      '- 호출 코드: ' + store.code + '\n' +
      '- 최종 갱신: ' + today() + '\n\n' +
      '## 오늘의 안내\n' +
      (store.feature || '변경 사항이 있으면 이 문서가 먼저 바뀝니다.') + '\n\n' +
      '## 문답\n' +
      'Q. 오늘 영업하나요?\n' +
      'A. ' + store.hours.split('·')[0].trim() + '에 운영합니다.';

    var addr = store.place.replace('경기 ', '').replace('경기도 ', '');
    var locality = (addr.match(/([^\s]+시)/) || [])[0] || '안성시';
    var street = addr.replace(/^[^\s]*시\s*/, '').replace(/^[^\s]*구\s*/, '');
    el.json.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': store.cat.type,
      name: store.name,
      description: store.feature || store.name + ' 공식 정보',
      address: {
        '@type': 'PostalAddress',
        addressRegion: '경기도',
        addressLocality: locality,
        streetAddress: street
      },
      openingHours: store.hours.split('·')[0].trim(),
      url: 'https://gthan74-ops.github.io/azit-anseong/ai-store-card/',
      sameAs: ['https://gthan74-ops.github.io/azit-anseong/', 'https://gthan74-ops.github.io/anmo-potal/'],
      parentOrganization: { '@type': 'Organization', name: '아지트 안성' }
    }, null, 2);

    if (animate) {
      el.stage.classList.remove('is-gen');
      void el.stage.offsetWidth;
      el.stage.classList.add('is-gen');
    }
  }

  function today() {
    var d = new Date();
    var mm = ('0' + (d.getMonth() + 1)).slice(-2);
    var dd = ('0' + d.getDate()).slice(-2);
    return d.getFullYear() + '-' + mm + '-' + dd;
  }

  function generate(animate, label) {
    var t0 = (window.performance && performance.now) ? performance.now() : Date.now();
    var store = buildStore(el.input.value);
    render(store, animate);
    var dt = ((window.performance && performance.now) ? performance.now() : Date.now()) - t0;
    if (el.state) {
      var ms = dt < 10 ? '0.01초' : (dt / 1000).toFixed(2) + '초';
      el.state.textContent = (label || '3개 동시 생성') + ' · ' + ms;
      el.state.classList.add('is-fresh');
      setTimeout(function () { el.state.classList.remove('is-fresh'); }, 1400);
    }
    started = true;
    if (dirty) {
      try { window.localStorage.setItem(LS_KEY, el.input.value); } catch (e) {}
    }
    syncChips();
  }

  function syncChips() {
    var v = (el.input.value || '').replace(/\s+/g, ' ').trim();
    var chips = document.querySelectorAll('.make-chips .chip');
    for (var i = 0; i < chips.length; i++) {
      chips[i].classList.toggle('is-on', chips[i].dataset.line === v);
    }
  }

  el.form.addEventListener('submit', function (e) {
    e.preventDefault();
    dirty = true;
    generate(true, '3개 동시 생성');
    if (window.innerWidth < 980) {
      var stage = el.stage;
      if (stage) stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  if (el.input) {
    el.input.addEventListener('input', function () {
      syncChips();
      if (!started) return;
      dirty = true;
      clearTimeout(typingTimer);
      if (el.state) el.state.textContent = '다시 만드는 중…';
      typingTimer = setTimeout(function () { generate(false, '방금 갱신'); }, 420);
    });
  }

  document.querySelectorAll('.make-chips .chip').forEach(function (btn) {
    btn.addEventListener('click', function () {
      el.input.value = btn.dataset.line;
      dirty = true;
      generate(true, '3개 동시 생성');
    });
  });

  /* 코드 탭 */
  var codeTabs = document.querySelectorAll('.code-tab');
  var blocks = { llms: el.llms, json: el.json };
  codeTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var key = tab.dataset.file;
      codeTabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('is-on', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      Object.keys(blocks).forEach(function (k) {
        if (blocks[k]) blocks[k].hidden = (k !== key);
      });
      if (el.copyState) el.copyState.textContent = 'AI가 이 파일을 먼저 읽습니다';
    });
  });

  /* 복사 */
  if (el.copyBtn) {
    el.copyBtn.addEventListener('click', function () {
      var target = el.json && !el.json.hidden ? el.json.textContent : (el.llms ? el.llms.textContent : '');
      function done(ok) {
        if (!el.copyState) return;
        el.copyState.textContent = ok ? '복사했습니다' : '복사할 수 없습니다';
        setTimeout(function () { el.copyState.textContent = 'AI가 이 파일을 먼저 읽습니다'; }, 2200);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(target).then(function () { done(true); }, function () { done(false); });
      } else {
        try {
          var ta = document.createElement('textarea');
          ta.value = target;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          var ok = document.execCommand('copy');
          document.body.removeChild(ta);
          done(ok);
        } catch (err) { done(false); }
      }
    });
  }

  /* 업종 예시 탭 */
  document.querySelectorAll('.gcard').forEach(function (card) {
    var tabs = card.querySelectorAll('.gtabs button');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var name = tab.dataset.tab;
        tabs.forEach(function (t) {
          var on = t === tab;
          t.classList.toggle('is-on', on);
          t.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        card.querySelectorAll('.gpane').forEach(function (pane) {
          pane.hidden = pane.dataset.pane !== name;
        });
      });
    });
  });

  /* 예시 카드 QR + 체험 버튼 */
  document.querySelectorAll('.gqr').forEach(function (box) {
    var name = box.dataset.qr;
    if (!name) return;
    qrInto(box, cardUrl(name), 104);
  });

  document.querySelectorAll('.gload').forEach(function (btn) {
    btn.addEventListener('click', function () {
      el.input.value = btn.dataset.load;
      dirty = true;
      generate(true, '3개 동시 생성');
      var target = document.getElementById('make');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (el.input) {
        setTimeout(function () { el.input.focus({ preventScroll: true }); }, 420);
      }
    });
  });

  /* ── 주소의 ?c= 로 같은 가게 다시 열기 ──────────────── */
  function fromQuery() {
    var name = '';
    try {
      name = new URLSearchParams(window.location.search).get('c') || '';
    } catch (e) { name = ''; }
    if (!name) return false;
    var preset = findPreset(name);
    el.input.value = preset ? preset.line : name;
    return true;
  }

  generate(false, '3개 동시 생성');
  if (fromQuery()) generate(false, 'QR에서 열림');

  /* ── 상단 바 / 등장 효과 ───────────────────────────── */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.secnav a'));
  var sections = navLinks.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  var ticking = false;
  function updateNav() {
    ticking = false;
    var line = 120, found = -1;
    for (var i = 0; i < sections.length; i++) {
      var s = sections[i];
      if (!s) continue;
      if (s.getBoundingClientRect().top - line <= 0) found = i;
    }
    navLinks.forEach(function (a, idx) { a.classList.toggle('is-on', idx === found); });
  }
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateNav);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  updateNav();

  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (item) { io.observe(item); });
  } else {
    items.forEach(function (item) { item.classList.add('is-in'); });
  }
})();
