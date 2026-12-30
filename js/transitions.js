/**
 * The Edu Consultant® — Dual Motion System:
 *   1) First-Visit Website Entry Reveal (#eduSiteEntryOverlay) — plays ONCE on initial site arrival (or ?intro=1)
 *   2) Page-to-Page Redirect Transition (#eduPageTransitionCurtain) — smooth zero-flash royal silk sweep on navigation
 * Powered by HelloBotz | Engineered by ElavateX.com
 */

(function (window, document) {
    'use strict';

    const ENTRY_KEY = 'edu_entry_played';
    const TX_KEY = 'edu_tx_nav';
    let txSafetyTimer = null;
    let entrySafetyTimer = null;

    function getDestinationLabel(url) {
        const path = (url.pathname || '').split('/').pop().replace(/\.html$/i, '').toLowerCase();
        if (!path || path === 'index') return url.hash === '#pricingSection' ? 'Enterprise Pricing' : 'Home';
        if (path.includes('about-us')) return 'About Us';
        if (path.includes('enquiry-form')) return 'Enquiry Form';
        if (path.includes('contact-us')) return 'Contact Us';
        if (path.includes('database-details')) return 'Database Details';
        if (path.includes('databases')) return 'All Databases';
        if (path.includes('privacy')) return 'Privacy Policy';
        if (path.includes('terms')) return 'Terms & Conditions';
        return 'The Edu Consultant®';
    }

    function normalizePath(pathname) {
        return (pathname || '/').replace(/\/index\.html$/i, '/').replace(/\.html$/i, '').replace(/\/+$/, '') || '/';
    }

    /* =========================================================================
       1. FIRST-VISIT WEBSITE ENTRY REVEAL (Plays strictly once per session)
       ========================================================================= */
    function removeEntryOverlay() {
        if (entrySafetyTimer) {
            clearTimeout(entrySafetyTimer);
            entrySafetyTimer = null;
        }
        document.documentElement.classList.remove('edu-entry-active');
        const el = document.getElementById('eduSiteEntryOverlay');
        if (el) el.remove();
    }

    function playEntryReveal() {
        try {
            sessionStorage.setItem(ENTRY_KEY, '1');
        } catch (e) {}

        const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reducedMotion) {
            removeEntryOverlay();
            return;
        }

        const overlay = document.createElement('div');
        overlay.id = 'eduSiteEntryOverlay';
        overlay.setAttribute('aria-hidden', 'true');
        overlay.innerHTML = `
            <div class="edu-entry-half edu-entry-top"></div>
            <div class="edu-entry-half edu-entry-bottom"></div>
            <div class="edu-entry-center">
                <div class="edu-entry-logo-wrap">
                    <img src="images/logo-theeduconsultant.png" alt="The Edu Consultant" class="edu-entry-logo">
                    <span class="edu-entry-shimmer"></span>
                </div>
                <div class="edu-entry-gold-line"><span></span></div>
                <div class="edu-entry-tagline">Student Admission Leads &amp; Education Data • Since 2012</div>
                <div class="edu-entry-hb">
                    <span>Powered by</span>
                    <img src="images/logo-hellobotz.png" alt="HelloBotz">
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        // Hard fail-safe so site can never stay covered
        entrySafetyTimer = setTimeout(removeEntryOverlay, 1400);

        requestAnimationFrame(() => {
            overlay.classList.add('is-animating');
            document.documentElement.classList.remove('edu-entry-active');
        });

        // Open silk doors smoothly after executive brand presentation (~460ms)
        setTimeout(() => {
            overlay.classList.add('is-splitting');
            document.body.classList.add('edu-hero-entered');
            setTimeout(removeEntryOverlay, 440);
        }, 460);
    }

    /* =========================================================================
       2. CROSS-PAGE REDIRECT TRANSITION (Only on page-to-page navigation)
       ========================================================================= */
    function ensureRedirectCurtain() {
        let curtain = document.getElementById('eduPageTransitionCurtain');
        if (!curtain) {
            curtain = document.createElement('div');
            curtain.id = 'eduPageTransitionCurtain';
            curtain.setAttribute('aria-hidden', 'true');
            curtain.innerHTML = `
                <div class="edu-tx-glow-a"></div>
                <div class="edu-tx-glow-b"></div>
                <div class="edu-tx-stage">
                    <div class="edu-tx-halo-wrap">
                        <div class="edu-tx-halo-ring"></div>
                        <div class="edu-tx-logo-orb">
                            <img src="images/logo-theeduconsultant.png" alt="The Edu Consultant" class="transition-curtain-logo">
                        </div>
                    </div>
                    <div class="edu-tx-dest-pill">
                        <i class="fa-solid fa-arrow-right text-warning" style="font-size: 11px;"></i>
                        <span class="edu-tx-dest-text">Redirecting</span>
                    </div>
                </div>
            `;
            document.body.appendChild(curtain);
        }
        return curtain;
    }

    function clearRedirectCurtain() {
        if (txSafetyTimer) {
            clearTimeout(txSafetyTimer);
            txSafetyTimer = null;
        }
        document.documentElement.classList.remove('edu-tx-arriving');
        const curtain = document.getElementById('eduPageTransitionCurtain');
        if (curtain) {
            curtain.classList.remove('is-entering', 'is-arriving-hold', 'is-leaving');
        }
    }

    // Consume pending page-to-page transition label cleanly before DOMContentLoaded
    let arrivedDest = '';
    try {
        arrivedDest = sessionStorage.getItem(TX_KEY) || '';
        if (arrivedDest) sessionStorage.removeItem(TX_KEY);
    } catch (e) {}

    let shouldPlayEntry = false;
    try {
        const forceIntro = new URLSearchParams(window.location.search).get('intro') === '1';
        const entryPlayed = sessionStorage.getItem(ENTRY_KEY) === '1';
        if (!arrivedDest && (forceIntro || !entryPlayed)) {
            shouldPlayEntry = true;
        }
    } catch (e) {}

    document.addEventListener('DOMContentLoaded', () => {
        // Branch cleanly: NEVER mix Entry Reveal and Redirect Transition
        if (arrivedDest) {
            removeEntryOverlay();
            const curtain = ensureRedirectCurtain();
            const labelEl = curtain.querySelector('.edu-tx-dest-text');
            if (labelEl) labelEl.textContent = arrivedDest;

            // Hold transition curtain synchronously before dropping pre-paint mask -> zero flash
            curtain.classList.add('is-arriving-hold');
            document.documentElement.classList.remove('edu-tx-arriving');

            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    curtain.classList.remove('is-arriving-hold');
                    curtain.classList.add('is-leaving');
                    txSafetyTimer = setTimeout(clearRedirectCurtain, 220);
                });
            });
        } else if (shouldPlayEntry) {
            clearRedirectCurtain();
            playEntryReveal();
        } else {
            removeEntryOverlay();
            clearRedirectCurtain();
        }

        // Cross-page navigation listener (strictly excludes same-page #hash, external, tel, mailto, downloads)
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href]');
            if (!link) return;
            const rawHref = link.getAttribute('href');
            if (
                !rawHref ||
                rawHref.startsWith('#') ||
                rawHref.startsWith('tel:') ||
                rawHref.startsWith('mailto:') ||
                rawHref.startsWith('javascript:') ||
                link.target === '_blank' ||
                link.hasAttribute('download') ||
                e.ctrlKey || e.metaKey || e.shiftKey
            ) {
                return;
            }

            let targetUrl;
            try {
                targetUrl = new URL(link.href, window.location.href);
            } catch (err) {
                return;
            }

            if (targetUrl.origin !== window.location.origin) return;

            // Same-page anchor (e.g. "Pricing" index.html#pricingSection on index.html) -> smooth scroll only
            if (normalizePath(targetUrl.pathname) === normalizePath(window.location.pathname)) {
                clearRedirectCurtain();
                if (targetUrl.hash) {
                    const targetEl = document.getElementById(targetUrl.hash.slice(1));
                    if (targetEl) {
                        e.preventDefault();
                        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        try {
                            history.replaceState(null, '', targetUrl.hash);
                        } catch (err) {}
                    }
                }
                return;
            }

            // Cross-page redirect -> smooth royal silk curtain sweep with click coordinates
            e.preventDefault();
            removeEntryOverlay();
            const destLabel = getDestinationLabel(targetUrl);
            try {
                sessionStorage.setItem(ENTRY_KEY, '1');
                sessionStorage.setItem(TX_KEY, destLabel);
            } catch (err) {}

            const rect = link.getBoundingClientRect();
            const ox = e.clientX || (rect.left + rect.width / 2) || (window.innerWidth / 2);
            const oy = e.clientY || (rect.top + rect.height / 2) || (window.innerHeight / 2);

            const curtain = ensureRedirectCurtain();
            const labelEl = curtain.querySelector('.edu-tx-dest-text');
            if (labelEl) labelEl.textContent = destLabel;

            curtain.classList.remove('is-leaving', 'is-arriving-hold', 'is-entering');
            curtain.style.setProperty('--tx-x', `${Math.round(ox)}px`);
            curtain.style.setProperty('--tx-y', `${Math.round(oy)}px`);

            requestAnimationFrame(() => {
                curtain.classList.add('is-entering');
            });

            txSafetyTimer = setTimeout(clearRedirectCurtain, 1000);

            // Navigate immediately once GPU curtain fades in
            setTimeout(() => {
                window.location.href = targetUrl.href;
            }, 140);
        });

        // Staggered viewport scroll reveal + top scroll progress bar
        const headerEl = document.querySelector('.clay-header');
        if (headerEl && !document.getElementById('eduScrollProgressBar')) {
            const bar = document.createElement('div');
            bar.id = 'eduScrollProgressBar';
            bar.setAttribute('aria-hidden', 'true');
            headerEl.appendChild(bar);
        }

        let scrollRaf = null;
        const syncScrollBar = () => {
            scrollRaf = null;
            const doc = document.documentElement;
            const max = Math.max(1, doc.scrollHeight - window.innerHeight);
            const p = Math.min(1, Math.max(0, window.scrollY / max));
            if (headerEl) headerEl.style.setProperty('--scroll-p', p.toFixed(4));
        };
        window.addEventListener('scroll', () => {
            if (!scrollRaf) scrollRaf = requestAnimationFrame(syncScrollBar);
        }, { passive: true });
        syncScrollBar();

        const revealSelectors = [
            '.clay-stagger-item',
            '.edu-journey-step-card',
            '.edu-network-card',
            '#faqSection .clay-card',
            '.edu-bento-tile',
            '.edu-capability-tile',
            '.edu-story-row'
        ].join(', ');
        const srNodes = Array.from(document.querySelectorAll(revealSelectors));
        const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (!reduced && srNodes.length > 0 && 'IntersectionObserver' in window) {
            const vh = window.innerHeight || 800;
            srNodes.forEach((el, idx) => {
                el.setAttribute('data-edu-sr', '');
                const rect = el.getBoundingClientRect();
                if (rect.top < vh * 0.94) {
                    el.classList.add('is-revealed');
                } else {
                    const colDelay = (idx % 4) * 55;
                    el.style.transitionDelay = `${colDelay}ms`;
                }
            });
            document.documentElement.classList.add('edu-sr-ready');

            const srObs = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-revealed');
                        entry.target.classList.add('clay-page-stagger');
                        srObs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });

            srNodes.forEach((el) => {
                if (!el.classList.contains('is-revealed')) srObs.observe(el);
            });

            // Scroll & hard safety failsafe so scrolled-past sections always stay visible
            window.addEventListener('scroll', () => {
                const winH = window.innerHeight || 800;
                srNodes.forEach((el) => {
                    if (!el.classList.contains('is-revealed') && el.getBoundingClientRect().top < winH * 0.96) {
                        el.classList.add('is-revealed');
                        srObs.unobserve(el);
                    }
                });
            }, { passive: true });
        } else {
            srNodes.forEach((el) => el.classList.add('is-revealed'));
        }
    });

    // Clear cleanly across bfcache back/forward & hash changes
    window.addEventListener('pageshow', (evt) => {
        if (evt.persisted) {
            removeEntryOverlay();
            clearRedirectCurtain();
        }
    });
    window.addEventListener('hashchange', clearRedirectCurtain);
    window.addEventListener('popstate', clearRedirectCurtain);
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) {
            setTimeout(() => {
                const c = document.getElementById('eduPageTransitionCurtain');
                if (c && c.classList.contains('is-entering')) clearRedirectCurtain();
            }, 600);
        }
    });
})(window, document);
