/**
 * The Edu Consultant® — Lightweight Public Shell Runtime (~2.5 KB)
 * Powers: Mobile Bottom Dock, Sticky Header Scroll Sync, Offcanvas Drawer Close, Toast Alerts
 * Replaces 170 KB admin CMS bundle on public pages for zero-lag startup.
 */
(function (window, document) {
    'use strict';

    const EduCMS = {
        showToast: function (title, message) {
            let container = document.getElementById('eduToastContainer');
            if (!container) {
                container = document.createElement('div');
                container.id = 'eduToastContainer';
                container.style.cssText = 'position:fixed;bottom:84px;right:20px;z-index:2147483000;display:flex;flex-direction:column;gap:8px;max-width:340px;';
                document.body.appendChild(container);
            }
            const toast = document.createElement('div');
            toast.style.cssText = 'background:#1e1b4b;color:#fff;padding:12px 16px;border-radius:14px;box-shadow:0 12px 28px rgba(30,27,75,0.28);font-size:13px;line-height:1.45;border-left:4px solid #10b981;transition:opacity .2s ease,transform .2s ease;';
            toast.innerHTML = `<strong style="display:block;font-size:13.5px;margin-bottom:2px;">${String(title || '')}</strong><span style="opacity:.9;">${message ? String(message) : ''}</span>`;
            container.appendChild(toast);
            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateY(8px)';
                setTimeout(() => toast.remove(), 220);
            }, 3800);
        },

        renderMobileBottomDock: function () {
            if (document.querySelector('.mobile-bottom-dock')) return;

            const cleanPath = (window.location.pathname || '/').replace(/\/index\.html$/i, '/').replace(/\.html$/i, '').replace(/\/+$/, '') || '/';
            const isHome = cleanPath === '/';
            const isAbout = cleanPath === '/about-us' || cleanPath === '/about-us-details';
            const isContact = cleanPath === '/contact-us' || cleanPath === '/enquiry-form';

            const dock = document.createElement('nav');
            dock.className = 'mobile-bottom-dock';
            dock.setAttribute('aria-label', 'Mobile Navigation Bar');
            dock.innerHTML = `
                <a href="/" class="dock-item ${isHome ? 'active' : ''}">
                    <i class="fa-solid fa-house"></i>
                    <span>Home</span>
                </a>
                <a href="/#pricingSection" class="dock-item">
                    <i class="fa-solid fa-tags"></i>
                    <span>Pricing</span>
                </a>
                <a href="https://wa.me/918050854449" target="_blank" rel="noopener noreferrer" class="dock-item dock-item-highlight" aria-label="Chat on WhatsApp">
                    <div class="dock-highlight-circle" style="background:#25D366;box-shadow:0 4px 12px rgba(37,211,102,0.42);">
                        <i class="fa-brands fa-whatsapp text-white" style="font-size:18px;"></i>
                    </div>
                    <span style="font-weight:800;color:#15803d;">WhatsApp</span>
                </a>
                <a href="/about-us" class="dock-item ${isAbout ? 'active' : ''}">
                    <i class="fa-solid fa-circle-info"></i>
                    <span>About Us</span>
                </a>
                <a href="/enquiry-form" class="dock-item ${isContact ? 'active' : ''}">
                    <i class="fa-solid fa-envelope"></i>
                    <span>Contact</span>
                </a>
            `;
            document.body.appendChild(dock);

            const headerEl = document.querySelector('.clay-header');
            if (headerEl) {
                let scrolledState = null;
                const syncHeaderScroll = () => {
                    const next = window.scrollY > 24;
                    if (next !== scrolledState) {
                        scrolledState = next;
                        headerEl.classList.toggle('is-scrolled', next);
                    }
                };
                syncHeaderScroll();
                window.addEventListener('scroll', syncHeaderScroll, { passive: true });
            }

            const offcanvasEl = document.getElementById('offcanvasNavbar');
            if (offcanvasEl && headerEl) {
                offcanvasEl.addEventListener('show.bs.offcanvas', () => headerEl.classList.add('edu-drawer-open'));
                offcanvasEl.addEventListener('hidden.bs.offcanvas', () => headerEl.classList.remove('edu-drawer-open'));
                offcanvasEl.querySelectorAll('a.nav-link[href*="#"]').forEach(link => {
                    link.addEventListener('click', () => {
                        if (window.bootstrap && window.bootstrap.Offcanvas) {
                            const inst = window.bootstrap.Offcanvas.getInstance(offcanvasEl);
                            if (inst) inst.hide();
                        }
                    });
                });
            }
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => EduCMS.renderMobileBottomDock());
    } else {
        EduCMS.renderMobileBottomDock();
    }

    window.EduCMS = EduCMS;
})(window, document);
