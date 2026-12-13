/* AI 가게 명함 / 아지트 안성 — 한 줄 생성기 · 업종 예시 · QR (2026.12 리뉴얼) */
(function () {
  'use strict';

  var SITE = 'https://gthan74-ops.github.io/azit-anseong/ai-store-card/';
  var IS_MINI = document.documentElement.hasAttribute('data-wide');

  /* ── 업종별 기본값 ─────────────────────────────────── */
  var CATS = {
    food: {
      label: '음식점',
      hours: '17:00–23:00 · 매주 월 휴무',
      place: '경기 안성시 공도읍 만정리',
      menu: '곱창 · 볶음밥 · 주류',
      type: 'Restaurant',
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

  /* ── 예시 가게 6곳 ────────────────────────────────── */
  var PRESETS = [
    {
      key: '공도곱창', name: '공도 참숯곱창', code: '/공도곱창', cat: 'food',
      line: '공도곱창 · 한우곱창 2인분 시 볶음밥 무료',
      feature: '한우곱창 2인분 시 볶음밥 무료',
      say: '오늘은 한우곱창 2인분을 시키면 볶음밥이 무료입니다.',
      hours: '17:00–23:00 · 매주 월 휴무',
      place: '경기 안성시 공도읍 만정리',
      menu: '한우소곱창 22,000 · 야채곱창 13,000',
      points: [
        '오늘의 이벤트가 AI 답변 첫 문장에 옵니다.',
        '2인분 주문 조건까지 정확히 안내합니다.',
        '월요일 휴무가 지도와 AI 답변에 함께 반영됩니다.'
      ]
    },
    {
      key: '오늘의식빵', name: '오늘의식빵', code: '/오늘의식빵', cat: 'bakery',
      line: '오늘의식빵 · 매일 아침 8시 갓 구운 소금빵',
      feature: '매일 아침 8시 갓 구운 소금빵',
      say: '오늘은 아침 8시에 갓 구운 소금빵을 냅니다.',
      hours: '08:00–19:00 · 재료 소진 시 마감',
      place: '경기 안성시 공도읍',
      menu: '소금빵 3,000 · 식빵 6,500 · 커피 3,500',
      points: [
        '굽는 시간이 손님의 방문 시간을 정합니다.',
        '잔여 수량과 마감 안내를 한 줄로 바꿉니다.',
        '픽업 예약 문의가 명함에서 바로 이어집니다.'
      ]
    },
    {
      key: '황금배소금', name: '황금배소금', code: '/황금배소금', cat: 'local',
      line: '황금배소금 · 안성 배즙 5회 코팅 천일염',
      feature: '안성 배즙 5회 코팅 천일염',
      say: '안성 배즙을 다섯 번 코팅한 천일염입니다.',
      hours: '10:00–18:00 · 주말에도 열립니다',
      place: '경기 안성시 공도읍 아지트 안성',
      menu: '황금배소금 120g · 스틱 포장 · 시식 세트',
      points: [
        '원재료와 만드는 방식을 AI가 정확히 인용합니다.',
        '지역 특산품은 이야기가 곧 검색 결과가 됩니다.',
        '시식·구매 문의가 명함 한 번에 이어집니다.'
      ]
    },
    {
      key: '결헤어살롱', name: '결 헤어살롱', code: '/결헤어살롱', cat: 'beauty',
      line: '결 헤어살롱 · 1인 예약제 두피 클리닉',
      feature: '1인 예약제 두피 클리닉',
      say: '한 사람씩 예약받는 두피 클리닉을 합니다.',
      hours: '화–일 10:00–19:00 · 월 휴무',
      place: '경기 안성시 공도읍',
      menu: '커트 · 두피 클리닉 · 헤어 스파',
      points: [
        '예약제·주차·휴무를 먼저 알려 헛걸음을 막습니다.',
        '디자이너별 메뉴와 가격을 명함에 담습니다.',
        '예약 문의가 AI 답변에서 바로 이어집니다.'
      ]
    },
    {
      key: '만정도자기공방', name: '만정 도자기공방', code: '/만정도자기공방', cat: 'class',
      line: '만정도자기공방 · 주말 원데이 클래스 두 자리 남음',
      feature: '주말 원데이 클래스, 두 자리 남음',
      say: '이번 주 토요일 오후 2시 원데이 클래스에 두 자리가 남았습니다.',
      hours: '수–일 10:00–18:00 · 클래스 예약제',
      place: '경기 안성시 공도읍 만정리',
      menu: '원데이 클래스 · 정규반 · 재료 포함',
      points: [
        '클래스 시간과 잔여 자리를 오늘 기준으로 알립니다.',
        '재료비와 소요 시간을 미리 안내합니다.',
        '블로그 후기 대신 공식 정보로 예약을 받습니다.'
      ]
    },
    {
      key: '한길열쇠', name: '한길열쇠', code: '/한길열쇠', cat: 'service',
      line: '한길열쇠 · 공도·만정 출장 열쇠 20분 도착',
      feature: '공도·만정 출장 열쇠 20분 도착',
      say: '공도·만정 일대는 20분 안에 도착합니다.',
      ask: '{name} 지금 출장 돼?',
      hours: '09:00–21:00 · 연중무휴',
      place: '경기 안성시 공도읍',
      menu: '출장 열쇠 · 도어락 교체 · 잠금 수리',
      points: [
        '출장 가능 지역과 도착 시간을 먼저 알려 줍니다.',
        '야간·휴일 운영 여부가 실시간으로 바뀝니다.',
        '급할 때 전화 연결이 명함 한 번에 됩니다.'
      ]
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

  /* ── QR ───────────────────────────────────────────── */
  function cardUrl(name) {
    var short = String(name).replace(/\s+/g, '').slice(0, 12);
    var url = SITE + '?c=' + encodeURIComponent(short);
    if (typeof qrMatrix === 'function' && !qrMatrix(url)) return SITE;
    return url;
  }

  function qrInto(el, url) {
    if (!el) return;
    if (typeof qrSvg !== 'function') { el.textContent = ''; return; }
    var svg = qrSvg(url, { quiet: 2, dark: '#141413', light: '#ffffff' });
    if (!svg) return;
    el.innerHTML = svg;
  }

  /* ── 화면 요소 ─────────────────────────────────────── */
  var el = {
    form: document.getElementById('makeForm'),
    input: document.getElementById('lineInput'),
    stage: document.getElementById('stage'),
    state: document.getElementById('stageState'),
    aiAsk: document.getElementById('aiAsk'),
    aiText: document.getElementById('aiText'),
    aiSrc: document.getElementById('aiSrc'),
    aiApi: document.getElementById('aiApi'),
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

  var typingTimer = null;
  var started = false;
  var dirty = false;
  var LS_KEY = 'card.line';

  /* 미니앱에서만 마지막 한 줄을 이 기기에 남긴다 */
  if (IS_MINI) {
    try {
      var saved = window.localStorage.getItem(LS_KEY);
      if (saved) el.input.value = saved;
    } catch (e) { /* 저장이 막혀 있어도 화면은 그대로 동작한다 */ }
  }

  function today() {
    var d = new Date();
    var mm = ('0' + (d.getMonth() + 1)).slice(-2);
    var dd = ('0' + d.getDate()).slice(-2);
    return d.getFullYear() + '-' + mm + '-' + dd;
  }

  function render(store, animate) {
    el.aiAsk.textContent = store.ask;
    el.aiText.textContent = store.ai;
    el.aiSrc.textContent = '출처 · AI 가게 명함 ' + store.code + ' · 방금 갱신';
    el.aiApi.textContent = 'GET /v1/stores/' + store.code.replace(/^\//, '') + ' · 200 OK · 0.2s';

    el.cardCode.textContent = store.code;
    el.cardName.textContent = store.name;
    el.cardHours.textContent = store.hours.split('·')[0].trim() + ' · ' + store.place;
    el.cardMenu.innerHTML = '<b>대표 메뉴</b>' + esc(store.menu);
    el.cardPromo.textContent = store.feature || '오늘의 안내는 등록 후 표시됩니다';

    var url = cardUrl(store.name);
    qrInto(el.cardQr, url);
    el.cardUrl.textContent = 'gthan74-ops.github.io/azit-anseong/ai-store-card/?c=' +
      store.name.replace(/\s+/g, '').slice(0, 12);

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
      url: SITE,
      sameAs: ['https://gthan74-ops.github.io/azit-anseong/', 'https://gthan74-ops.github.io/anmo-potal/'],
      parentOrganization: { '@type': 'Organization', name: '아지트 안성' }
    }, null, 2);

    if (animate) {
      el.stage.classList.remove('is-gen');
      void el.stage.offsetWidth;
      el.stage.classList.add('is-gen');
    }
  }

  function generate(animate, label) {
    var t0 = (window.performance && performance.now) ? performance.now() : Date.now();
    var store = buildStore(el.input.value);
    render(store, animate);
    var dt = ((window.performance && performance.now) ? performance.now() : Date.now()) - t0;
    if (el.state) {
      var ms = dt < 10 ? '0.01초' : (dt / 1000).toFixed(2) + '초';
      el.state.textContent = (label || '방금 만든 결과') + ' · ' + ms;
      el.state.classList.add('is-fresh');
      setTimeout(function () { el.state.classList.remove('is-fresh'); }, 1400);
    }
    if (IS_MINI && dirty) {
      try { window.localStorage.setItem(LS_KEY, el.input.value); } catch (e) { /* 무시 */ }
      dirty = false;
    }
    started = true;
    syncChips();
  }

  function syncChips() {
    var v = (el.input.value || '').replace(/\s+/g, ' ').trim();
    var chips = document.querySelectorAll('.chips .chip');
    for (var i = 0; i < chips.length; i++) {
      chips[i].classList.toggle('is-on', chips[i].dataset.line === v);
    }
  }

  el.form.addEventListener('submit', function (e) {
    e.preventDefault();
    dirty = true;
    generate(true, '세 가지 동시 생성');
    if (window.innerWidth < 1020 && el.stage) {
      el.stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  el.input.addEventListener('input', function () {
    syncChips();
    if (!started) return;
    dirty = true;
    clearTimeout(typingTimer);
    if (el.state) el.state.textContent = '다시 만드는 중…';
    typingTimer = setTimeout(function () { generate(false, '방금 갱신'); }, 420);
  });

  document.querySelectorAll('.chips .chip').forEach(function (btn) {
    btn.addEventListener('click', function () {
      el.input.value = btn.dataset.line;
      dirty = true;
      generate(true, '세 가지 동시 생성');
    });
  });

  /* ── 코드 탭 ──────────────────────────────────────── */
  var codeTabs = document.querySelectorAll('.panel .tab');
  codeTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var key = tab.dataset.file;
      codeTabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('is-on', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      if (el.llms) el.llms.hidden = (key !== 'llms');
      if (el.json) el.json.hidden = (key !== 'json');
      if (el.copyState) el.copyState.textContent = 'AI가 이 파일을 먼저 읽습니다';
    });
  });

  /* COPY-BEGIN */
  /* ── 복사 (공개 페이지) ───────────────────────────── */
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

  /* COPY-END */
  /* ── 업종 예시 ────────────────────────────────────── */
  var exCode = document.getElementById('exCode');
  var exTitle = document.getElementById('exTitle');
  var exLine = document.getElementById('exLine');
  var exAsk = document.getElementById('exAsk');
  var exAnswer = document.getElementById('exAnswer');
  var exPoints = document.getElementById('exPoints');
  var exQr = document.getElementById('exQr');
  var exLoad = document.getElementById('exLoad');
  var exItems = Array.prototype.slice.call(document.querySelectorAll('.ex-item'));
  var exTabs = Array.prototype.slice.call(document.querySelectorAll('.ex-tab'));
  var exPanes = Array.prototype.slice.call(document.querySelectorAll('.ex-pane'));
  var exCurrent = PRESETS[0];

  function selectStore(i) {
    var preset = PRESETS[i];
    if (!preset) return;
    exCurrent = preset;
    var store = buildStore(preset.line);
    if (exCode) exCode.textContent = store.code;
    if (exTitle) exTitle.textContent = store.name;
    if (exLine) exLine.textContent = preset.feature;
    if (exAsk) exAsk.textContent = store.ask;
    if (exAnswer) exAnswer.textContent = store.ai;
    if (exPoints) {
      exPoints.innerHTML = preset.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('');
    }
    qrInto(exQr, cardUrl(preset.name));
    if (exLoad) exLoad.dataset.load = preset.line;
    if (exLoad) exLoad.innerHTML = '이 가게로 체험하기 <span aria-hidden="true">→</span>';
    exItems.forEach(function (btn, idx) {
      var on = idx === i;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    setExPane('ai');
  }

  function setExPane(name) {
    exTabs.forEach(function (t) {
      var on = t.dataset.pane === name;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    exPanes.forEach(function (pane) {
      pane.hidden = pane.dataset.pane !== name;
    });
  }

  exItems.forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectStore(parseInt(btn.dataset.store, 10));
    });
  });
  exTabs.forEach(function (tab) {
    tab.addEventListener('click', function () { setExPane(tab.dataset.pane); });
  });
  if (exLoad) {
    exLoad.addEventListener('click', function () {
      el.input.value = exCurrent.line;
      dirty = true;
      generate(true, '세 가지 동시 생성');
      var target = document.getElementById('make');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
  if (exItems.length) selectStore(0);

  /* ── ?c= 로 같은 가게 다시 열기 ───────────────────── */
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

  var hadQuery = fromQuery();
  generate(false, hadQuery ? 'QR에서 열림' : '방금 만든 결과');

  /* ── 상단 바 · 섹션 표시 ─────────────────────────── */
  var bar = document.getElementById('topbar');
  if (bar) {
    var onScroll = function () { bar.classList.toggle('is-stuck', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.secnav a'));
  if (navLinks.length) {
    var sections = navLinks.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
    var ticking = false;
    function updateNav() {
      ticking = false;
      var found = -1;
      for (var i = 0; i < sections.length; i++) {
        var s = sections[i];
        if (!s) continue;
        if (s.getBoundingClientRect().top - 130 <= 0) found = i;
      }
      navLinks.forEach(function (a, idx) { a.classList.toggle('is-on', idx === found); });
    }
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateNav);
    }, { passive: true });
    updateNav();
  }

  /* ── 등장 효과 ───────────────────────────────────── */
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
