/* Voice clips — swap the thumbnail for a player on click.
   youtube-nocookie so nothing third-party loads before the visitor asks. */
(function () {
    'use strict';

    function play(btn) {
        var id = btn.getAttribute('data-yt');
        if (!id) return;
        var iframe = document.createElement('iframe');
        iframe.setAttribute('src', 'https://www.youtube-nocookie.com/embed/' + id +
            '?autoplay=1&rel=0&modestbranding=1&playsinline=1');
        iframe.setAttribute('title', btn.getAttribute('data-title') || 'Video');
        iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
        iframe.setAttribute('allowfullscreen', '');
        btn.parentNode.replaceChild(iframe, btn);
        if (typeof window.gtag === 'function') {
            window.gtag('event', 'video_play', { video: id });
        }
    }

    document.addEventListener('click', function (e) {
        var btn = e.target.closest && e.target.closest('[data-yt]');
        if (btn) { e.preventDefault(); play(btn); }
    });
})();
