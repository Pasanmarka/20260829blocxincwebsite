/* ==========================================================================
   주식회사 브록스(BLOCX INC.) 공통 스크립트
   - GNB / 푸터 / 서브 상단(히어로+브레드크럼) / LNB 를 JS로 주입 (공통 partial 역할)
   - 4개 국어(한/영/중/일) 클라이언트 사이드 i18n:
     · 공통 UI(메뉴/푸터/폼 메시지)는 아래 COMMON 사전
     · 페이지 본문은 각 페이지 하단 <script type="application/json" id="page-i18n"> 의
       {en:{키:번역}, zh:{...}, ja:{...}} + 요소의 data-i18n="키" 매칭 (한국어는 DOM 원문)
   - 모바일 내비(햄버거/아코디언), 배경 비디오 토글, 폼 검증, FAQ 아코디언 포함
   ========================================================================== */
(function () {
  'use strict';

  var LANG_KEY = 'blocx-lang';
  var LANGS = [
    { code: 'ko', label: '한국어', flag: '/assets/img/flags/kr.svg', htmlLang: 'ko' },
    { code: 'en', label: 'English', flag: '/assets/img/flags/us.svg', htmlLang: 'en' },
    { code: 'zh', label: '中文', flag: '/assets/img/flags/cn.svg', htmlLang: 'zh-CN' },
    { code: 'ja', label: '日本語', flag: '/assets/img/flags/jp.svg', htmlLang: 'ja' }
  ];
  var lang = 'ko';
  try { lang = localStorage.getItem(LANG_KEY) || 'ko'; } catch (e) { /* 저장소 차단 환경(쿠키 차단 등)에서도 사이트는 동작해야 함 */ }
  if (!LANGS.some(function (l) { return l.code === lang; })) lang = 'ko';

  /* ---------- 사이트맵 (GNB/LNB/브레드크럼의 단일 소스) ---------- */
  var SITE_MAP = [
    {
      path: '/company/', href: '/company/greeting.html',
      title: { ko: '회사소개', en: 'Company', zh: '公司介绍', ja: '会社紹介' },
      items: [
        { href: '/company/greeting.html', title: { ko: 'CEO 인사말', en: 'CEO Message', zh: 'CEO致辞', ja: 'CEOごあいさつ' } },
        { href: '/company/about.html', title: { ko: '회사개요', en: 'About Us', zh: '公司概况', ja: '会社概要' } },
        { href: '/company/history.html', title: { ko: '연혁', en: 'History', zh: '发展历程', ja: '沿革' } },
        { href: '/company/certification.html', title: { ko: '인증현황', en: 'Certifications', zh: '认证现况', ja: '認証状況' } },
        { href: '/company/location.html', title: { ko: '오시는길', en: 'Location', zh: '来访路线', ja: 'アクセス' } }
      ]
    },
    {
      path: '/products/', href: '/products/erv.html',
      title: { ko: '제품소개', en: 'Products', zh: '产品介绍', ja: '製品紹介' },
      items: [
        { href: '/products/erv.html', title: { ko: '전열교환기', en: 'ERV', zh: '全热交换器', ja: '全熱交換器' } },
        { href: '/products/circulator.html', title: { ko: '공기순환기', en: 'Air Circulator', zh: '空气循环机', ja: '空気循環機' } },
        { href: '/products/system.html', title: { ko: '환기시스템/부속자재', en: 'Systems & Parts', zh: '通风系统/配件', ja: '換気システム・部材' } }
      ]
    },
    {
      path: '/cases/', href: '/cases/technology.html',
      title: { ko: '기술·시공사례', en: 'Technology & Cases', zh: '技术·施工案例', ja: '技術・施工事例' },
      items: [
        { href: '/cases/technology.html', title: { ko: '기술소개', en: 'Our Technology', zh: '技术介绍', ja: '技術紹介' } },
        { href: '/cases/reference.html', title: { ko: '시공/납품사례', en: 'References', zh: '施工/供货案例', ja: '施工・納入事例' } }
      ]
    },
    {
      path: '/library/', href: '/library/catalog.html',
      title: { ko: '자료실', en: 'Resources', zh: '资料室', ja: '資料室' },
      items: [
        { href: '/library/catalog.html', title: { ko: '카탈로그 다운로드', en: 'Catalog', zh: '产品目录下载', ja: 'カタログ' } },
        { href: '/library/spec.html', title: { ko: '시방서/도면 다운로드', en: 'Specs & Drawings', zh: '规格书/图纸下载', ja: '仕様書・図面' } }
      ]
    },
    {
      path: '/support/', href: '/support/estimate.html',
      title: { ko: '고객지원', en: 'Support', zh: '客户支持', ja: 'サポート' },
      items: [
        { href: '/support/estimate.html', title: { ko: '견적문의', en: 'Request a Quote', zh: '报价咨询', ja: 'お見積り' } },
        { href: '/support/as.html', title: { ko: 'A/S문의', en: 'After-Sales Service', zh: '售后服务', ja: 'アフターサービス' } },
        { href: '/support/faq.html', title: { ko: '자주묻는질문', en: 'FAQ', zh: '常见问题', ja: 'よくあるご質問' } }
      ]
    },
    {
      path: '/notice/', href: '/notice/index.html',
      title: { ko: '공지사항', en: 'Notice', zh: '公告', ja: 'お知らせ' },
      items: []
    }
  ];

  /* ---------- 공통 UI 문자열 사전 ---------- */
  var COMMON = {
    skip: { ko: '본문 바로가기', en: 'Skip to content', zh: '跳到正文', ja: '本文へスキップ' },
    home: { ko: '홈', en: 'Home', zh: '首页', ja: 'ホーム' },
    privacy: { ko: '개인정보처리방침', en: 'Privacy Policy', zh: '隐私政策', ja: 'プライバシーポリシー' },
    emailReject: { ko: '이메일무단수집거부', en: 'No Unauthorized Email Collection', zh: '禁止擅自收集电子邮件', ja: 'メール無断収集拒否' },
    // ceo/bizNo/fax 라벨은 현재 미사용 — 킥오프에서 실데이터 확보 시 renderFooter에 복원용
    ceo: { ko: '대표자', en: 'CEO', zh: '代表', ja: '代表者' },
    addr: { ko: '주소', en: 'Address', zh: '地址', ja: '住所' },
    bizNo: { ko: '사업자등록번호', en: 'Business Reg. No.', zh: '营业执照号', ja: '事業者登録番号' },
    tel: { ko: '대표전화', en: 'Tel', zh: '电话', ja: '電話' },
    fax: { ko: '팩스', en: 'Fax', zh: '传真', ja: 'FAX' },
    telDisplay: { ko: '031-804-9385', en: '+82-31-804-9385', zh: '+82-31-804-9385', ja: '+82-31-804-9385' },
    email: { ko: '이메일', en: 'Email', zh: '电子邮件', ja: 'メール' },
    addrVal: {
      ko: '경기도 김포시 사우중로 1',
      en: '1, Sau-jungno, Gimpo-si, Gyeonggi-do, Republic of Korea',
      zh: '韩国京畿道金浦市沙隅中路1',
      ja: '韓国京畿道金浦市サウ中路1'
    },
    navMain: { ko: '주 메뉴', en: 'Main menu', zh: '主菜单', ja: 'メインメニュー' },
    navLoc: { ko: '현재 위치', en: 'You are here', zh: '当前位置', ja: '現在位置' },
    menuOpen: { ko: '메뉴 열기', en: 'Open menu', zh: '打开菜单', ja: 'メニューを開く' },
    menuClose: { ko: '메뉴 닫기', en: 'Close menu', zh: '关闭菜单', ja: 'メニューを閉じる' },
    langSelect: { ko: '언어 선택', en: 'Select language', zh: '选择语言', ja: '言語選択' },
    videoPause: { ko: '배경영상 정지', en: 'Pause background video', zh: '暂停背景视频', ja: '背景動画を停止' },
    videoPlay: { ko: '배경영상 재생', en: 'Play background video', zh: '播放背景视频', ja: '背景動画を再生' },
    /* 폼 검증 메시지 */
    errRequired: { ko: '필수 항목입니다.', en: 'This field is required.', zh: '此项为必填项。', ja: '必須項目です。' },
    errEmail: { ko: '올바른 이메일 형식이 아닙니다.', en: 'Please enter a valid email address.', zh: '请输入有效的电子邮件地址。', ja: '有効なメールアドレスを入力してください。' },
    errConsent: { ko: '개인정보 수집·이용에 동의해 주세요.', en: 'Please agree to the collection and use of personal information.', zh: '请同意收集和使用个人信息。', ja: '個人情報の収集・利用に同意してください。' },
    errEndpoint: {
      ko: '폼 전송 엔드포인트가 아직 설정되지 않았습니다. (킥오프 후 Formspree/Netlify Forms 주소 설정 필요)',
      en: 'The form endpoint is not configured yet.',
      zh: '表单提交端点尚未配置。',
      ja: 'フォーム送信先がまだ設定されていません。'
    }
  };

  function t(obj) { return (obj && (obj[lang] || obj.ko)) || ''; }

  /* ---------- 페이지 로컬 번역 사전 ---------- */
  var pageDict = { en: {}, zh: {}, ja: {} };
  var koTitle = ''; // 한국어 문서 제목 백업

  function loadPageDict() {
    var el = document.getElementById('page-i18n');
    if (!el) return;
    try {
      var data = JSON.parse(el.textContent);
      ['en', 'zh', 'ja'].forEach(function (l) { if (data[l]) pageDict[l] = data[l]; });
    } catch (e) { /* 잘못된 JSON이면 한국어 원문 유지 */ }
  }

  function applyI18n() {
    document.documentElement.lang = LANGS.filter(function (l) { return l.code === lang; })[0].htmlLang;
    var nodes = document.querySelectorAll('[data-i18n]');
    nodes.forEach(function (node) {
      var key = node.getAttribute('data-i18n');
      // 원문은 노드별로 캐시 (같은 키를 여러 노드가 공유해도 각자 원문 유지)
      if (node.__ko === undefined) node.__ko = node.innerHTML;
      if (lang === 'ko') { node.innerHTML = node.__ko; return; }
      var v = pageDict[lang] && pageDict[lang][key];
      node.innerHTML = (v !== undefined && v !== '') ? v : node.__ko; // 번역 누락 시 한국어 폴백
    });
    // 문서 제목 번역 (page-i18n 의 "meta.title" 키 사용, 없으면 원문 유지)
    if (!koTitle) koTitle = document.title;
    if (lang === 'ko') document.title = koTitle;
    else if (pageDict[lang] && pageDict[lang]['meta.title']) document.title = pageDict[lang]['meta.title'];
  }

  /* ---------- 현재 위치 파악 ---------- */
  var pagePath = document.body.getAttribute('data-page') || location.pathname;
  var currentSection = null, currentItem = null;
  SITE_MAP.forEach(function (sec) {
    if (pagePath.indexOf(sec.path) === 0) {
      currentSection = sec;
      sec.items.forEach(function (it) { if (it.href === pagePath) currentItem = it; });
      if (!currentItem && sec.items.length === 0 && sec.href === pagePath) currentItem = sec;
    }
  });

  /* ---------- 헤더(GNB) 렌더 ---------- */
  function renderHeader() {
    var host = document.getElementById('header');
    if (!host) return;
    var cur = LANGS.filter(function (l) { return l.code === lang; })[0];
    var html = '';
    html += '<a href="#content" class="skip-link">' + t(COMMON.skip) + '</a>';
    html += '<header class="site-header"><div class="header-inner">';
    html += '<a href="/index.html" class="logo"><img src="/assets/img/logo.svg" alt="주식회사 브록스 BLOCX INC. 로고">BLOCX</a>';
    html += '<div class="gnb-wrap"><nav aria-label="' + t(COMMON.navMain) + '"><ul class="gnb">';
    SITE_MAP.forEach(function (sec) {
      var isActive = currentSection === sec;
      var hasSub = sec.items.length > 0;
      html += '<li class="' + (hasSub ? 'has-sub' : '') + (isActive ? ' active' : '') + '">';
      html += '<a href="' + sec.href + '"' + (hasSub ? ' aria-expanded="false"' : '') + '>' + t(sec.title) + '</a>';
      if (hasSub) {
        html += '<ul class="dropdown">';
        sec.items.forEach(function (it) {
          html += '<li><a href="' + it.href + '">' + t(it.title) + '</a></li>';
        });
        html += '</ul>';
      }
      html += '</li>';
    });
    html += '</ul></nav></div>';
    html += '<div class="header-right">';
    html += '<div class="lang-switcher">';
    html += '<button type="button" class="lang-current" aria-haspopup="true" aria-expanded="false" aria-label="' + t(COMMON.langSelect) + '">';
    html += '<img class="flag" src="' + cur.flag + '" alt="">' + '<span>' + cur.label + '</span><span class="caret" aria-hidden="true">▼</span></button>';
    html += '<div class="lang-menu" role="menu">';
    LANGS.forEach(function (l) {
      html += '<button type="button" role="menuitem" data-lang="' + l.code + '" class="' + (l.code === lang ? 'active' : '') + '">';
      html += '<img class="flag" src="' + l.flag + '" alt="">' + l.label + '</button>';
    });
    html += '</div></div>';
    html += '<button type="button" class="nav-toggle" aria-expanded="false" aria-label="' + t(COMMON.menuOpen) + '"><span></span><span></span><span></span></button>';
    html += '</div></div></header>';
    host.innerHTML = html;
    bindHeaderEvents();
  }

  function bindHeaderEvents() {
    var toggle = document.querySelector('.nav-toggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        var open = document.body.classList.toggle('nav-open');
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? t(COMMON.menuClose) : t(COMMON.menuOpen));
      });
    }
    // 모바일: 대메뉴 탭 → 아코디언 (767px 이하에서만 링크 이동 차단)
    document.querySelectorAll('.gnb > li.has-sub > a').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (window.innerWidth <= 767) {
          e.preventDefault();
          var li = a.parentElement;
          var open = li.classList.toggle('open');
          a.setAttribute('aria-expanded', String(open));
        }
      });
    });
    // 언어 전환 드롭다운 (요소 스코프 — 재렌더 시마다 새 요소에 바인딩)
    var switcher = document.querySelector('.lang-switcher');
    var curBtn = switcher && switcher.querySelector('.lang-current');
    if (curBtn) {
      curBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = switcher.classList.toggle('open');
        curBtn.setAttribute('aria-expanded', String(open));
      });
      switcher.querySelectorAll('.lang-menu button').forEach(function (b) {
        b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
      });
    }
    // 문서 레벨 리스너는 1회만 바인딩 (언어 전환 재렌더 시 누적 방지) — 현재 DOM을 매번 조회
    if (!docListenersBound) {
      docListenersBound = true;
      document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        if (document.body.classList.contains('nav-open')) {
          document.body.classList.remove('nav-open');
          var tg = document.querySelector('.nav-toggle');
          if (tg) { tg.setAttribute('aria-expanded', 'false'); tg.setAttribute('aria-label', t(COMMON.menuOpen)); tg.focus(); }
        }
        // 언어 메뉴가 열려 있었다면 닫고 포커스를 트리거 버튼으로 복귀
        if (document.querySelector('.lang-switcher.open')) {
          closeLangMenu();
          var lb = document.querySelector('.lang-current');
          if (lb) lb.focus();
        }
      });
      document.addEventListener('click', function (e) {
        var sw = document.querySelector('.lang-switcher.open'); // 닫혀 있으면 즉시 종료
        if (sw && !sw.contains(e.target)) closeLangMenu();
      });
    }
  }

  var docListenersBound = false;
  function closeLangMenu() {
    var sw = document.querySelector('.lang-switcher');
    if (!sw) return;
    sw.classList.remove('open');
    var b = sw.querySelector('.lang-current');
    if (b) b.setAttribute('aria-expanded', 'false');
  }

  /* ---------- 서브 상단(히어로+브레드크럼) / LNB 렌더 ---------- */
  function renderSubShell() {
    var top = document.getElementById('page-top');
    if (top && currentSection) {
      var pageTitle = currentItem ? t(currentItem.title) : t(currentSection.title);
      var html = '<section class="page-hero"><div><h1>' + pageTitle + '</h1></div></section>';
      html += '<nav class="breadcrumb" aria-label="' + t(COMMON.navLoc) + '"><ol>';
      html += '<li><a href="/index.html">' + t(COMMON.home) + '</a></li>';
      html += '<li>' + t(currentSection.title) + '</li>';
      if (currentItem && currentItem !== currentSection) html += '<li>' + t(currentItem.title) + '</li>';
      html += '</ol></nav>';
      top.innerHTML = html;
    }
    var lnb = document.getElementById('lnb');
    if (lnb && currentSection && currentSection.items.length > 0) {
      var h = '<h2>' + t(currentSection.title) + '</h2><ul>';
      currentSection.items.forEach(function (it) {
        h += '<li><a href="' + it.href + '"' + (it === currentItem ? ' class="active" aria-current="page"' : '') + '>' + t(it.title) + '</a></li>';
      });
      h += '</ul>';
      lnb.innerHTML = h;
    }
  }

  /* ---------- 푸터 렌더 ---------- */
  function renderFooter() {
    var host = document.getElementById('footer');
    if (!host) return;
    var html = '<footer class="site-footer"><div class="footer-inner">';
    html += '<div class="footer-links">';
    html += '<a href="/privacy.html" class="privacy-link">' + t(COMMON.privacy) + '</a>';
    html += '<span>' + t(COMMON.emailReject) + '</span>';
    html += '</div>';
    html += '<address>';
    html += '<strong>주식회사 브록스 (BLOCX INC.)</strong><br>';
    // 대표자/사업자등록번호/팩스/상세주소는 킥오프에서 확보 후 이 블록에 추가 (미확인 정보는 표기하지 않음)
    html += t(COMMON.addr) + ': ' + t(COMMON.addrVal) + '<br>';
    html += t(COMMON.tel) + ': <a href="tel:+82-31-804-9385">' + t(COMMON.telDisplay) + '</a> &nbsp;|&nbsp; ' + t(COMMON.email) + ': <a href="mailto:blocxinc@gmail.com">blocxinc@gmail.com</a>';
    html += '</address>';
    // 통신판매업 신고번호: 판매행위(결제 기능)가 있는 경우에만 표기 — 현재 소개형 사이트로 생략
    html += '<p class="copyright">© 2026 BLOCX INC. All rights reserved.</p>';
    html += '</div></footer>';
    host.innerHTML = html;
  }

  /* ---------- 언어 변경 ---------- */
  function setLang(code) {
    if (code === lang) { closeLangMenu(); return; }
    lang = code;
    try { localStorage.setItem(LANG_KEY, code); } catch (e) { /* 저장 실패해도 이번 세션의 전환은 진행 */ }
    document.body.classList.remove('nav-open'); // 모바일 메뉴가 열린 채 전환 시 상태 불일치 방지
    renderHeader();
    renderSubShell();
    renderFooter();
    applyI18n();
    if (syncVideoLabel) syncVideoLabel(); // 배경영상 토글 aria-label도 현재 언어로 갱신
    var lb = document.querySelector('.lang-current');
    if (lb) lb.focus(); // 재렌더로 이전 버튼이 사라지므로 키보드 포커스 복귀
  }

  /* ---------- 메인: 배경 비디오 재생/정지 토글 ---------- */
  var syncVideoLabel = null;
  function initVideo() {
    var video = document.getElementById('bg-video');
    var btn = document.getElementById('video-toggle');
    if (!video || !btn) return;
    // 로드 실패 시 poster 배경 유지 (video 요소에 poster 배경이 CSS로 깔려 있음)
    // 중간 <source> 실패는 브라우저가 다음 소스로 넘어가므로, "마지막" source의 error만 전체 실패로 간주
    function onFail() { video.style.display = 'none'; btn.style.display = 'none'; }
    var sources = video.querySelectorAll('source');
    if (sources.length) sources[sources.length - 1].addEventListener('error', onFail);
    else video.addEventListener('error', onFail);
    function sync() {
      var paused = video.paused;
      btn.textContent = paused ? '▶' : '❚❚';
      btn.setAttribute('aria-label', paused ? t(COMMON.videoPlay) : t(COMMON.videoPause));
    }
    btn.addEventListener('click', function () {
      if (video.paused) video.play(); else video.pause();
      sync();
    });
    video.addEventListener('play', sync);
    video.addEventListener('pause', sync);
    syncVideoLabel = sync;
    sync();
  }

  /* ---------- 폼 검증 (견적/AS 문의) ---------- */
  function initForms() {
    document.querySelectorAll('form.validate-form').forEach(function (form) {
      form.setAttribute('novalidate', '');
      form.addEventListener('submit', function (e) {
        var ok = true;
        // honeypot: 봇이 채우면 조용히 차단
        var hp = form.querySelector('.hp-field input');
        if (hp && hp.value) { e.preventDefault(); return; }
        form.querySelectorAll('[required]').forEach(function (field) {
          var row = field.closest('.form-row') || field.closest('.consent-check');
          var err = row ? row.querySelector('.form-error') || (row.parentElement && row.parentElement.querySelector('.form-error')) : null;
          var bad = false, msg = '';
          if (field.type === 'checkbox') {
            if (!field.checked) { bad = true; msg = t(COMMON.errConsent); }
          } else if (!field.value.trim()) {
            bad = true; msg = t(COMMON.errRequired);
          } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
            bad = true; msg = t(COMMON.errEmail);
          }
          if (row) row.classList.toggle('invalid', bad);
          if (err && bad) err.textContent = msg;
          if (bad && ok) { field.focus(); ok = false; }
        });
        if (!ok) { e.preventDefault(); return; }
        // [미확인-플레이스홀더] 엔드포인트 미설정(플레이스홀더 action 또는 action 미지정)이면 전송 차단 + 안내
        // 주의: 호스팅이 Cloudflare Pages라 자체 폼 처리(Netlify Forms류)가 없음 — 킥오프에서 Formspree 등 외부 endpoint를 action에 반드시 지정할 것
        if ((form.getAttribute('action') || '[').indexOf('[') !== -1) {
          e.preventDefault();
          var note = form.querySelector('.endpoint-note');
          if (note) { note.textContent = t(COMMON.errEndpoint); note.style.display = 'block'; note.style.color = '#DC2626'; }
        }
      });
    });
  }

  /* ---------- FAQ 등 아코디언 ---------- */
  function initAccordions() {
    document.querySelectorAll('.accordion-item > button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!open));
      });
    });
  }

  /* ---------- 초기화 ---------- */
  loadPageDict();
  renderHeader();
  renderSubShell();
  renderFooter();
  applyI18n();
  initVideo();
  initForms();
  initAccordions();
})();
