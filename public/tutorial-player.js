// Eğitim sayfası oynatıcısı: kapak tıklanınca youtube-nocookie iframe'i yüklenir; bölüm bağlantıları ve ?t= o saniyeden başlatır.
(function () {
  function load(box, t) {
    if (!box) return;
    var d = box.dataset;
    var q = 'autoplay=1&rel=0&playsinline=1&hl=' + encodeURIComponent(d.hl || 'en');
    if (d.cc) q += '&cc_lang_pref=' + encodeURIComponent(d.cc) + '&cc_load_policy=1';
    if (t) q += '&start=' + t;
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + d.id + '?' + q;
    f.title = d.title || 'YouTube video';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    box.textContent = '';
    box.appendChild(f);
  }
  document.addEventListener('click', function (e) {
    var play = e.target.closest && e.target.closest('.yt-play');
    if (play) { load(play.closest('.yt'), 0); return; }
    var seek = e.target.closest && e.target.closest('[data-seek]');
    if (seek) {
      var box = document.querySelector('.yt');
      if (!box) return;
      e.preventDefault();
      load(box, +seek.dataset.seek);
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      history.replaceState(null, '', '?t=' + seek.dataset.seek);
    }
  });
  var m = location.search.match(/[?&]t=(\d+)/);
  if (m) load(document.querySelector('.yt'), +m[1]);
})();
