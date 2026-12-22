(function () {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    /* reveal on scroll */
    var items = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window && !reduce.matches) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    io.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -6% 0px', threshold: 0.12 });
        items.forEach(function (el) { io.observe(el); });
    } else {
        items.forEach(function (el) { el.classList.add('in'); });
    }

    /* scroll-linked motion */
    var root = document.documentElement;
    var word = document.querySelector('.hero-word');
    var imgs = document.querySelectorAll('.hero-image img, .hero-cutout');
    var band = document.querySelector('.band-track');
    var ticking = false;

    function frame() {
        var y = window.scrollY || window.pageYOffset || 0;
        var max = root.scrollHeight - window.innerHeight;
        root.style.setProperty('--p', max > 0 ? Math.min(y / max, 1).toFixed(4) : '0');

        if (!reduce.matches) {
            var t = Math.min(y, 900);
            if (word) { word.style.transform = 'translate3d(' + (-t * 0.13).toFixed(1) + 'px,0,0)'; }
            imgs.forEach(function (el) { el.style.transform = 'scale(' + (1 + (t / 900) * 0.09).toFixed(3) + ')'; });
            if (band) { band.style.transform = 'translate3d(' + (-Math.min(y, 2600) * 0.16).toFixed(1) + 'px,0,0)'; }
        }
        ticking = false;
    }

    function onScroll() {
        if (!ticking) { ticking = true; window.requestAnimationFrame(frame); }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    frame();

    /* pointer-follow glow on cards and buttons */
    document.querySelectorAll('.feature-card, .btn').forEach(function (el) {
        el.addEventListener('pointermove', function (e) {
            var r = el.getBoundingClientRect();
            el.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
            el.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
        });
    });
})();
