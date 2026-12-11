// رفتارهای سایت. لازم نیست چیزی را اینجا تغییر دهید.
document.documentElement.classList.add('js');
var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var $ = function (id) { return document.getElementById(id); };

try {
  $('year').textContent = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric' })
    .format(new Date()).replace(/[^۰-۹]/g, '');
} catch (e) {}

// ظاهر شدن نرم هنگام اسکرول
var ups = document.querySelectorAll('.up');
if ('IntersectionObserver' in window && !calm) {
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  ups.forEach(function (el) { io.observe(el); });
} else { ups.forEach(function (el) { el.classList.add('in'); }); }

function safePlay(v) { if (!v) return; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
var featureVideo = $('feature-video'), aiVideo = $('ai-video');
if (calm) { featureVideo.removeAttribute('autoplay'); featureVideo.pause(); }

// تب‌ها
var tabs = document.querySelectorAll('.tab');
function showTab(name) {
  tabs.forEach(function (t) {
    var on = t.dataset.tab === name;
    t.classList.toggle('active', on);
    t.setAttribute('aria-selected', on ? 'true' : 'false');
    var panel = $('panel-' + t.dataset.tab);
    panel.hidden = !on;
    if (on) { panel.classList.remove('enter'); void panel.offsetWidth; panel.classList.add('enter'); }
  });
  if (name === 'ai' && !calm) safePlay(aiVideo); else aiVideo.pause();
}
tabs.forEach(function (t) { t.addEventListener('click', function () { showTab(t.dataset.tab); }); });
// کاشی‌های «نمونه‌کارها» و «هوش مصنوعی» تب درست را باز می‌کنند
document.querySelectorAll('a[data-tab]').forEach(function (a) {
  a.addEventListener('click', function () { showTab(a.dataset.tab); });
});

// ===== پخش ویدیو با صدا =====
function source(url) {
  var m;
  if (/\.(mp4|webm|mov)(\?|$)/i.test(url)) return { video: url };
  if ((m = url.match(/instagram\.com\/(?:reel|reels|p)\/([\w-]+)/))) return { src: 'https://www.instagram.com/reel/' + m[1] + '/embed' };
  if ((m = url.match(/youtube\.com\/shorts\/([\w-]{11})/))) return { src: 'https://www.youtube-nocookie.com/embed/' + m[1] + '?autoplay=1&rel=0' };
  if ((m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/))) return { src: 'https://www.youtube-nocookie.com/embed/' + m[1] + '?autoplay=1&rel=0', wide: true };
  if ((m = url.match(/aparat\.com\/v\/(\w+)/))) return { src: 'https://www.aparat.com/video/video/embed/videohash/' + m[1] + '/vt/frame', wide: true };
  return null;
}
var player = $('player'), frame = player.querySelector('.frame');
function resume() {
  if (!calm) safePlay(featureVideo);
  if (!calm && !$('panel-ai').hidden) safePlay(aiVideo);
}
if (player.showModal) {
  player.querySelector('.close').addEventListener('click', function () { player.close(); });
  player.addEventListener('click', function (e) { if (e.target === player) player.close(); });
  player.addEventListener('close', function () { frame.innerHTML = ''; resume(); });
}
document.querySelectorAll('[data-video]').forEach(function (a) {
  a.addEventListener('click', function (e) {
    var s = source(a.getAttribute('href') || '');
    if (!s || !player.showModal) { a.target = '_blank'; a.rel = 'noopener'; return; }
    e.preventDefault();
    document.querySelectorAll('video').forEach(function (v) { v.pause(); });
    player.classList.toggle('wide', !!s.wide);
    frame.innerHTML = s.video
      ? '<video src="' + s.video + '" controls autoplay playsinline></video>'
      : '<iframe src="' + s.src + '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="ویدیو"></iframe>';
    player.showModal();
  });
});
