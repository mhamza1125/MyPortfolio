// Muhammad Hamza — Portfolio interactions
(function () {
    'use strict';

    var WHATSAPP_NUMBER = '923314657496';
    var EMAIL = 'mhamza1125@gmail.com';

    // ─── Mobile menu ───
    var navbar = document.getElementById('navbar');
    var toggle = document.getElementById('mobile-menu');
    var navLinks = document.getElementById('nav-links');

    function setMenu(open) {
        navLinks.classList.toggle('active', open);
        toggle.classList.toggle('open', open);
        navbar.classList.toggle('menu-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }

    toggle.addEventListener('click', function () {
        setMenu(!navLinks.classList.contains('active'));
    });

    navLinks.addEventListener('click', function (e) {
        if (e.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') setMenu(false);
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth > 960) setMenu(false);
    });

    // ─── Navbar background on scroll ───
    function onScroll() {
        navbar.classList.toggle('scrolled', window.scrollY > 20);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // ─── Active nav link ───
    var links = Array.prototype.slice.call(navLinks.querySelectorAll('a[href^="#"]:not(.btn)'));
    var sections = links
        .map(function (l) { return document.querySelector(l.getAttribute('href')); })
        .filter(Boolean);

    if ('IntersectionObserver' in window) {
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                links.forEach(function (l) {
                    l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id);
                });
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        sections.forEach(function (s) { spy.observe(s); });

        // ─── Reveal on scroll ───
        var revealer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        document.querySelectorAll('.reveal').forEach(function (el) { revealer.observe(el); });
    } else {
        document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
    }

    // ─── Contact form → WhatsApp or email (no backend needed) ───
    var form = document.getElementById('contact-form');
    var errorBox = document.getElementById('form-error');
    var channel = 'whatsapp';

    form.querySelectorAll('button[data-channel]').forEach(function (btn) {
        btn.addEventListener('click', function () { channel = btn.dataset.channel; });
    });

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        var f = form.elements;
        var nameEl = f.namedItem('name');
        var emailEl = f.namedItem('email');
        var msgEl = f.namedItem('message');

        var name = nameEl.value.trim();
        var email = emailEl.value.trim();
        var subject = f.namedItem('subject').value;
        var message = msgEl.value.trim();

        var invalid = [];
        if (!name) invalid.push(nameEl);
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) invalid.push(emailEl);
        if (!message) invalid.push(msgEl);

        [nameEl, emailEl, msgEl].forEach(function (f) {
            f.classList.toggle('invalid', invalid.indexOf(f) !== -1);
        });

        if (invalid.length) {
            errorBox.textContent = 'Please fill in your name, a valid email and a message.';
            errorBox.hidden = false;
            invalid[0].focus();
            return;
        }
        errorBox.hidden = true;

        if (channel === 'email') {
            var body = message + '\n\n— ' + name + ' (' + email + ')';
            window.location.href = 'mailto:' + EMAIL +
                '?subject=' + encodeURIComponent('[Portfolio] ' + subject) +
                '&body=' + encodeURIComponent(body);
        } else {
            var text = 'Hi Hamza, I\'m ' + name + ' (' + email + ').\n' +
                'Topic: ' + subject + '\n\n' + message;
            window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
        }
    });

    // ─── Footer year ───
    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
})();
