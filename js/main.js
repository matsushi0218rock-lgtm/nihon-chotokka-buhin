// 日本超特価部品 — デモサイト 共通スクリプト

// モバイルナビ開閉
(function () {
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
  }
})();

// Hero テキストを1文字ずつフェードイン
(function () {
  var targets = document.querySelectorAll('.hero .reveal');
  if (!targets.length) return;
  var step = 45;   // 1文字あたりの遅延(ms)
  var i = 0;       // 全要素を通した連番

  function wrap(node) {
    Array.prototype.slice.call(node.childNodes).forEach(function (child) {
      if (child.nodeType === 3) { // テキストノード
        var frag = document.createDocumentFragment();
        child.textContent.split('').forEach(function (ch) {
          var span = document.createElement('span');
          span.className = 'char';
          span.textContent = ch;
          span.style.animationDelay = (i++ * step) + 'ms';
          frag.appendChild(span);
        });
        node.replaceChild(frag, child);
      } else if (child.nodeType === 1 && child.tagName !== 'BR') {
        wrap(child); // 色付きspanなどは中身を再帰処理
      }
    });
  }

  targets.forEach(function (el) { wrap(el); });
})();

// スクロールでカードを下からフェードアップ表示
(function () {
  var cards = document.querySelectorAll('.feat, .product');
  if (!cards.length) return;
  if (!('IntersectionObserver' in window)) {
    cards.forEach(function (c) { c.classList.add('is-visible'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      // 入ったら表示、完全に出たらリセット（再表示時に再度発動）
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    });
  }, { threshold: 0.2 });
  cards.forEach(function (c) { io.observe(c); });
})();

// お問い合わせフォーム（デモ用：実送信なし）
(function () {
  var form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var required = form.querySelectorAll('[required]');
    var ok = true;
    required.forEach(function (el) {
      if (!el.value.trim()) {
        el.style.borderColor = '#d6182b';
        ok = false;
      } else {
        el.style.borderColor = '';
      }
    });
    var email = form.querySelector('[name="email"]');
    if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      email.style.borderColor = '#d6182b';
      ok = false;
    }
    if (!ok) {
      alert('未入力または形式に誤りのある項目があります。ご確認ください。');
      return;
    }
    var success = document.getElementById('formSuccess');
    if (success) {
      success.style.display = 'block';
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    form.reset();
  });
})();
