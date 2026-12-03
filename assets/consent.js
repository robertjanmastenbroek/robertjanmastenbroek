/* Consent — Google Consent Mode v2, denied until the visitor chooses.
   Loaded by every page, before or after gtag; safe either way. */
(function () {
    'use strict';
    var KEY = 'rjm-consent';
    var banner = document.getElementById('consent');
    var stored = null;
    try { stored = localStorage.getItem(KEY); } catch (e) {}

    function send(granted) {
        if (typeof window.gtag === 'function') {
            window.gtag('consent', 'update', {
                analytics_storage: granted ? 'granted' : 'denied',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied'
            });
        }
    }

    if (stored === 'granted') { send(true); }
    if (stored === null && banner) {
        banner.classList.add('show');
        Array.prototype.forEach.call(banner.querySelectorAll('button[data-choice]'), function (b) {
            b.addEventListener('click', function () {
                var granted = b.getAttribute('data-choice') === 'granted';
                try { localStorage.setItem(KEY, granted ? 'granted' : 'denied'); } catch (e) {}
                send(granted);
                banner.classList.remove('show');
            });
        });
    }
})();
