
(function () {
  'use strict';

  /* ---------- 移动端导航折叠 ---------- */
  var navToggle = document.getElementById('navToggle');
  var siteNav = document.getElementById('siteNav');

  function closeNav() {
    siteNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  navToggle.addEventListener('click', function () {
    var isOpen = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  siteNav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      closeNav();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeNav();
    }
  });

  /* ---------- Toast ---------- */
  var toast = document.getElementById('toast');
  var toastTimer = null;

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, 2000);
  }

  /* ---------- 搜索与标签筛选 ---------- */
  var searchInput = document.getElementById('searchInput');
  var clearSearch = document.getElementById('clearSearch');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.video-card'));
  var resultTip = document.getElementById('resultTip');
  var emptyTip = document.getElementById('emptyTip');
  var activeCat = 'all';

  function applyFilter() {
    var kw = searchInput.value.trim().toLowerCase();
    var visible = 0;

    cards.forEach(function (card) {
      var cat = card.getAttribute('data-cat') || '';
      var keys = (card.getAttribute('data-keywords') || '').toLowerCase();
      var text = (card.textContent || '').toLowerCase();
      var matchCat = activeCat === 'all' || cat === activeCat;
      var matchKw = kw === '' || keys.indexOf(kw) !== -1 || text.indexOf(kw) !== -1;
      var ok = matchCat && matchKw;
      card.classList.toggle('hide', !ok);
      if (ok) visible++;
    });

    resultTip.textContent = '当前共展示 ' + visible + ' 部节目。';
    emptyTip.classList.toggle('show', visible === 0);
  }

  searchInput.addEventListener('input', applyFilter);

  clearSearch.addEventListener('click', function () {
    searchInput.value = '';
    activeCat = 'all';
    chips.forEach(function (c) {
      c.classList.toggle('active', c.getAttribute('data-cat') === 'all');
    });
    applyFilter();
    searchInput.focus();
    showToast('已清空筛选条件');
  });

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      activeCat = chip.getAttribute('data-cat');
      chips.forEach(function (c) {
        c.classList.toggle('active', c === chip);
      });
      applyFilter();
    });
  });

  /* ---------- 点赞 ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.like-btn'), function (btn) {
    btn.addEventListener('click', function () {
      var numEl = btn.querySelector('.like-num');
      var num = parseInt(numEl.textContent, 10) || 0;
      var liked = btn.classList.toggle('liked');
      numEl.textContent = liked ? num + 1 : Math.max(0, num - 1);
      showToast(liked ? '已点赞，感谢你的反馈' : '已取消点赞');
    });
  });

  /* ---------- 收藏 ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.save-btn'), function (btn) {
    btn.addEventListener('click', function () {
      var saved = btn.classList.toggle('saved');
      btn.textContent = saved ? '已收藏' : '收藏';
      showToast(saved ? '已加入个人片单' : '已从片单移除');
    });
  });

  /* ---------- FAQ 展开折叠 ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.faq-q'), function (q) {
    q.addEventListener('click', function () {
      var panel = q.nextElementSibling;
      var expanded = q.getAttribute('aria-expanded') === 'true';
      q.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      panel.classList.toggle('open', !expanded);
    });
  });

  /* ---------- 回到顶部 ---------- */
  var toTop = document.getElementById('toTop');

  function onScroll() {
    if (window.scrollY > 480) {
      toTop.classList.add('show');
    } else {
      toTop.classList.remove('show');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- 初始状态 ---------- */
  applyFilter();
})();
