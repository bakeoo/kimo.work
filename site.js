// Ana sayfadaki üç etkileşim. JavaScript kapalıyken sayfa yine okunur;
// yalnızca soru, mentor sesi ve fiyat geçişi sabit kalır.
(function () {
  'use strict';

  // Dene: uygulamanın tanışma sorularından biri.
  var quiz = document.querySelector('.quiz');
  if (quiz) {
    var reply = quiz.querySelector('.reply');
    var steps = document.querySelectorAll('.ladder li');
    quiz.querySelectorAll('.opts button').forEach(function (b, _, all) {
      b.addEventListener('click', function () {
        var ok = b.hasAttribute('data-ok');
        all.forEach(function (x) {
          x.disabled = true;
          if (x.hasAttribute('data-ok')) x.classList.add('ok');
        });
        if (!ok) b.classList.add('no');
        reply.className = 'reply ' + (ok ? 'ok' : 'no');
        reply.innerHTML = ok
          ? '<b>Yakaladın!</b> Bildiğin soru bir aşama ilerler; bir dahaki görüşme 3 gün sonra.'
          : '<b>Olsun, bunun için varım.</b> Donan bal katı hâle geçer. Bu soruyu yarın yeniden soracağım.';
        steps.forEach(function (s, i) { s.classList.toggle('on', i <= (ok ? 1 : 0)); });
      });
    });
  }

  // Mentorlar: uygulamadaki bildirim metinleri, sırayla.
  var says = document.querySelector('.says');
  if (says) {
    var lines = {
      'muazzez-teyze': ['Çayını koydum kuzum, 6 tekrarı birlikte halledelim.', 'Sofra hazır, 6 tekrar seni bekliyor. Soğumadan gel.', 'Canım, bugün 6 soru bekliyor seni. Hazır olunca başlarız.'],
      'sanayi-ustasi': ['Tezgâhta 6 soru duruyor evlat. Geç başına.', 'Somunu arada sıkmazsan gevşer. 6 tekrar, bildiğini sağlamlaştırır.', 'İş birikmesin: 6 tekrar hazır.'],
      'adanali-arabeskci': ['Eski hataların kapıda, 6 tane. Alalım içeri gülüm.', '6 soru var gardaşım, gel şu dertle yüzleşelim.', 'Akşamın hüznü çökmeden 6 soruyu bitirelim, sonra gönül rahat.'],
      'okul-muduru': ['Zil çaldı. Bugün 6 soru var, hazır olunca başlayalım.', 'Tahtaya 6 soru yazdım. Acele yok, sırayla gidelim.', 'Sevgili öğrencim, etüt saati geldi: 6 soru seni bekliyor.']
    };
    var turn = {};
    var buttons = document.querySelectorAll('.mentors button');
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.dataset.mentor;
        var pressed = b.getAttribute('aria-pressed') === 'true';
        turn[id] = pressed ? ((turn[id] || 0) + 1) % lines[id].length : (turn[id] || 0);
        buttons.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        says.querySelector('img').src = './img/mentor-' + id + '.webp';
        says.querySelector('b').textContent = b.dataset.name;
        says.querySelector('p').textContent = lines[id][turn[id]];
      });
    });
  }

  // Aylık / yıllık.
  var seg = document.querySelector('.seg');
  if (seg) {
    var price = document.querySelector('.plan.plus .price');
    var sub = document.querySelector('.plan.plus .sub');
    seg.querySelectorAll('button').forEach(function (b, _, all) {
      b.addEventListener('click', function () {
        var year = b.dataset.plan === 'yil';
        all.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        price.innerHTML = year ? '33,33 ₺ <small>/ay</small>' : '39,99 ₺ <small>/ay</small>';
        sub.textContent = year ? 'Yılda 399,99 ₺ olarak tahsil edilir; aylık plana göre %17 daha uygun.' : 'Her ay yenilenir.';
      });
    });
  }

  // İndirme çubuğu: giriş görünmezken, kapanıştan önce.
  var dock = document.querySelector('.dock');
  var hero = document.querySelector('.hero');
  var end = document.querySelector('.final');
  if (dock && hero && end && 'IntersectionObserver' in window) {
    var seen = { hero: true, end: false };
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { seen[e.target === hero ? 'hero' : 'end'] = e.isIntersecting; });
      dock.classList.toggle('show', !seen.hero && !seen.end);
    });
    io.observe(hero);
    io.observe(end);
  }
})();
