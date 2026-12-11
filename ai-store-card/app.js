/* AI 가게 명함 — 체험 화면 */
(function () {
  'use strict';

  var PRESETS = {
    gopchang: {
      code: '/공도곱창',
      name: '공도 참숯곱창',
      promo: '오늘 오후 5시~7시, 소주·음료 1병 서비스',
      menu: '한우소곱창 22,000원 · 야채곱창 13,000원',
      hours: '16:00~24:00 (매주 월 휴무) · 공도읍 만정리',
      badge: '공식 등록 · 실시간 응답',
      warn: false,
      note: ''
    },
    salt: {
      code: '/황금배소금',
      name: '황금배소금',
      promo: '안성 배로 만든 요리소금, 시식·구매 문의 받습니다',
      menu: '황금배소금 120g · 시범 판매 준비 중',
      hours: '경기 안성시 공도읍 · 아지트 안성 브랜드 스튜디오',
      badge: '공식 등록 · 로컬 브랜드',
      warn: false,
      note: ''
    },
    post: {
      code: '/공도우체국',
      name: '공도우체국',
      promo: '',
      menu: '우편 · 택배 · 금융 업무',
      hours: '평일 09:00~18:00 (토·일 휴무) · 공도읍 승두길 50',
      badge: '지도·포털 기본 정보',
      warn: true,
      note: '사장님 등록 전에는 AI가 포털·지도에 있는 기본 정보만 보여줍니다. 등록하면 오늘의 안내까지 카드에 담깁니다.'
    }
  };

  var el = {
    code: document.getElementById('fCode'),
    name: document.getElementById('fName'),
    promo: document.getElementById('fPromo'),
    menu: document.getElementById('fMenu'),
    hours: document.getElementById('fHours'),
    form: document.getElementById('storeForm'),
    card: document.getElementById('storeCard'),
    bubble: document.getElementById('askBubble'),
    api: document.getElementById('apiLine'),
    save: document.getElementById('saveState'),
    thread: document.getElementById('thread')
  };
  if (!el.card) return;

  var typingTimer = null;
  var saveTimer = null;
  var activeBadge = PRESETS.gopchang.badge;
  var activeWarn = false;
  var activeNote = '';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function currentCode() {
    var raw = (el.code.value || '').trim();
    if (!raw) return '/가게명';
    return raw.charAt(0) === '/' ? raw : '/' + raw;
  }

  function renderCard() {
    var code = currentCode();
    var name = (el.name.value || '').trim() || '상호명';
    var hours = (el.hours.value || '').trim();
    var menu = (el.menu.value || '').trim();
    var promo = (el.promo.value || '').trim();

    var html = '';
    html += '<div class="scard-top">';
    html += '<span class="scard-badge' + (activeWarn ? ' warn' : '') + '">' + esc(activeBadge) + '</span>';
    html += '<span class="scard-code">' + esc(code) + '</span>';
    html += '</div>';
    html += '<h3 class="scard-name">' + esc(name) + '</h3>';
    if (hours) html += '<p class="scard-hours">' + esc(hours) + '</p>';
    if (menu) html += '<div class="scard-menu"><b>대표 메뉴</b>' + esc(menu) + '</div>';
    if (promo) html += '<p class="scard-promo">' + esc(promo) + '</p>';
    if (activeNote) html += '<p class="scard-note">' + esc(activeNote) + '</p>';
    html += '<div class="scard-actions">';
    html += '<span>길찾기</span><span>전화</span><span>카드 저장</span>';
    html += '<span style="margin-left:auto;">손님은 카드에서 바로 연결</span>';
    html += '</div>';

    el.card.innerHTML = html;
    el.card.style.animation = 'none';
    /* force reflow so the card animation replays on each edit */
    void el.card.offsetWidth;
    el.card.style.animation = '';

    el.bubble.textContent = code;
    el.api.textContent = 'GET /v1/stores/' + code.replace(/^\//, '') + ' → 200 OK';
  }

  function markSaved() {
    el.save.classList.remove('is-typing');
    el.save.textContent = '방금 저장 · 응답 갱신';
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      el.save.textContent = '저장됨';
    }, 2600);
  }

  function onEdit() {
    document.querySelectorAll('.chip').forEach(function (c) { c.classList.remove('is-on'); });
    renderCard();
    el.save.classList.add('is-typing');
    el.save.textContent = '수정 중…';
    clearTimeout(typingTimer);
    typingTimer = setTimeout(markSaved, 420);
    clearTimeout(saveTimer);
  }

  [el.code, el.name, el.promo, el.menu, el.hours].forEach(function (input) {
    if (input) input.addEventListener('input', onEdit);
  });

  document.querySelectorAll('.chip').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var preset = PRESETS[btn.dataset.preset];
      if (!preset) return;
      el.code.value = preset.code;
      el.name.value = preset.name;
      el.promo.value = preset.promo;
      el.menu.value = preset.menu;
      el.hours.value = preset.hours;
      activeBadge = preset.badge;
      activeWarn = !!preset.warn;
      activeNote = preset.note || '';
      document.querySelectorAll('.chip').forEach(function (c) { c.classList.remove('is-on'); });
      btn.classList.add('is-on');
      renderCard();
      markSaved();
    });
  });

  if (el.form) {
    el.form.addEventListener('submit', function (e) {
      e.preventDefault();
      renderCard();
      markSaved();
      if (window.innerWidth < 860 && el.thread) {
        el.thread.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  renderCard();

  /* top bar */
  var bar = document.getElementById('topbar');
  function onScroll() {
    if (!bar) return;
    bar.classList.toggle('is-stuck', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* reveal on scroll */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (item) { io.observe(item); });
  } else {
    items.forEach(function (item) { item.classList.add('is-in'); });
  }
})();
