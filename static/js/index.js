// Play each video only while it is on screen (keeps CPU low with many looping videos). Works from file:// too.
document.addEventListener('DOMContentLoaded', function () {
  var videos = document.querySelectorAll('video[data-autoplay-visible]');
  if (!('IntersectionObserver' in window)) {
    videos.forEach(function (v) { v.play().catch(function () {}); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.play().catch(function () {});
      } else {
        e.target.pause();
      }
    });
  }, { threshold: 0.25 });
  videos.forEach(function (v) { io.observe(v); });
});
