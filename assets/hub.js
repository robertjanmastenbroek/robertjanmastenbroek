/* Hub behaviour — nav toggle · reveal on scroll · signup · door tracking */
(function () {
    'use strict';

    /* ── NAV ───────────────────────────────────────────── */
    var toggle = document.querySelector('.menu-toggle');
    var links = document.getElementById('navMenu');
    if (toggle && links) {
        toggle.addEventListener('click', function () {
            var open = links.classList.toggle('open');
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        links.addEventListener('click', function (e) {
            if (e.target.tagName === 'A') {
                links.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    /* ── REVEAL ────────────────────────────────────────── */
    var targets = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && targets.length) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (en.isIntersecting) {
                    en.target.classList.add('visible');
                    io.unobserve(en.target);
                }
            });
        }, { threshold: 0.12 });
        targets.forEach(function (t) { io.observe(t); });
    } else {
        targets.forEach(function (t) { t.classList.add('visible'); });
    }

    /* ── SIGNUP ────────────────────────────────────────── */
    function track(name, params) {
        if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
    }

    var form = document.getElementById('email-form');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var btn = document.getElementById('subscribe-btn');
            var input = document.getElementById('subscribe-email');
            var ok = document.getElementById('email-success');
            var source = form.getAttribute('data-source') || 'hub';
            btn.textContent = '...';
            btn.disabled = true;
            fetch('/api/subscribe', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: input.value, source: source })
            }).then(function (r) { return r.json(); }).then(function (d) {
                if (d && d.ok) {
                    form.style.display = 'none';
                    if (ok) ok.style.display = 'block';
                    track('signup', { source: source });
                } else {
                    throw new Error('failed');
                }
            }).catch(function () {
                btn.textContent = 'Try again';
                btn.disabled = false;
            });
        });
    }

    /* ── DOOR + OUTBOUND TRACKING ──────────────────────── */
    document.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('[data-door]');
        if (!a) return;
        track('door_click', {
            door: a.getAttribute('data-door'),
            destination: a.getAttribute('href')
        });
    });
})();
