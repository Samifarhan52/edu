/**
 * ElavateX - Official Developer Signature & Digital Engineering Modal
 * Powers:
 * 1. Global "Developer: ElavateX" interactive footer trigger (Light-mode executive styling)
 * 2. Enterprise Developer Showcase & Direct Client Ingestion Modal
 * 3. Direct WhatsApp routing to Farhan (+91 7676808068)
 * 4. Official Agency Portal integration (elavatex.com) & Post-Submission Visit Site Pop-up
 */

(function (window, document) {
    'use strict';

    const ELEVATEX_CONFIG = {
        name: 'ElavateX',
        tagline: 'Architecting High-Speed Websites, Apps & Software Platforms',
        leadName: 'Farhan',
        phone: '7676808068',
        phoneFormatted: '+91 7676808068',
        whatsappInternational: '917676808068',
        website: 'https://elavatex.com',
        websiteDisplay: 'ElavateX.com',
        email: 'contact@elavatex.com',
        services: [
            { icon: 'fa-globe', title: 'Custom Websites', desc: 'High-speed, SEO-first & Responsive' },
            { icon: 'fa-mobile-screen-button', title: 'Mobile & Web Apps', desc: 'iOS, Android, SaaS & Portals' },
            { icon: 'fa-shield-halved', title: 'Platform Managing', desc: 'Hosting, 24/7 Security & Maintenance' }
        ]
    };

    // Inject self-contained, cache-immune styles directly to ensure instant executive rendering
    function injectElavateXStyles() {
        if (document.getElementById('elevatexCoreStyles')) return;
        const style = document.createElement('style');
        style.id = 'elevatexCoreStyles';
        style.textContent = `
            /* ==========================================================================
               ELEVATEX DEVELOPER BUTTON (Ultra-Clean Executive White Footer Match)
               ========================================================================== */
            .btn-elevatex-developer {
                display: inline-flex !important;
                align-items: center !important;
                gap: 8px !important;
                padding: 7px 18px !important;
                border-radius: 50px !important;
                background: #ffffff !important;
                border: 1.5px solid #e2e8f0 !important;
                color: #1e293b !important;
                font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
                font-size: 12px !important;
                font-weight: 600 !important;
                cursor: pointer !important;
                transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
                box-shadow: 0 2px 8px rgba(0, 0, 100, 0.04) !important;
                outline: none !important;
                text-decoration: none !important;
                line-height: 1 !important;
            }

            .btn-elevatex-developer:hover {
                background: #f8fafc !important;
                border-color: #000064 !important;
                box-shadow: 0 4px 18px rgba(0, 0, 100, 0.12) !important;
                transform: translateY(-2px) !important;
            }

            .elevatex-pulse-indicator {
                width: 8px !important;
                height: 8px !important;
                border-radius: 50% !important;
                background: #10b981 !important;
                box-shadow: 0 0 8px rgba(16, 185, 129, 0.6) !important;
                display: inline-block !important;
                animation: elevatexPulseDot 2s infinite ease-in-out !important;
            }

            .elevatex-dev-label {
                color: #64748b !important;
                font-weight: 600 !important;
                font-size: 11px !important;
                text-transform: uppercase !important;
                letter-spacing: 0.6px !important;
            }

            .elevatex-brand-title {
                color: #000064 !important;
                font-weight: 800 !important;
                font-size: 13px !important;
                letter-spacing: 0.3px !important;
                transition: color 0.2s ease !important;
            }

            .btn-elevatex-developer:hover .elevatex-brand-title {
                color: #2563eb !important;
            }

            .elevatex-dev-arrow {
                color: #2563eb !important;
                font-size: 11px !important;
                display: inline-flex !important;
                align-items: center !important;
                transition: transform 0.2s ease !important;
            }

            .btn-elevatex-developer:hover .elevatex-dev-arrow {
                transform: translate(2px, -2px) !important;
                color: #1d4ed8 !important;
            }

            @keyframes elevatexPulseDot {
                0%, 100% { transform: scale(1); opacity: 1; }
                50% { transform: scale(1.35); opacity: 0.55; }
            }

            /* ==========================================================================
               ELEVATEX MODAL & SHOWCASE
               ========================================================================== */
            .elevatex-modal-backdrop {
                position: fixed !important;
                inset: 0 !important;
                width: 100vw !important;
                height: 100dvh !important;
                background: rgba(4, 8, 20, 0.82) !important;
                z-index: 2147483646 !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                padding: 14px !important;
                opacity: 0 !important;
                pointer-events: none !important;
                transition: opacity 0.22s ease !important;
                box-sizing: border-box !important;
                font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
            }

            .elevatex-modal-backdrop.active {
                opacity: 1 !important;
                pointer-events: auto !important;
            }

            .elevatex-modal-card {
                background: linear-gradient(165deg, #0d1426 0%, #090e1c 100%) !important;
                border: 1px solid rgba(148, 163, 184, 0.18) !important;
                border-radius: 20px !important;
                width: 100% !important;
                max-width: 620px !important;
                max-height: 92dvh !important;
                overflow-y: auto !important;
                box-shadow: 0 28px 65px -12px rgba(0, 0, 0, 0.78), 0 0 0 1px rgba(56, 189, 248, 0.10) !important;
                color: #f1f5f9 !important;
                transform: translateY(10px) scale(0.97) !important;
                transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1) !important;
                position: relative !important;
            }

            .elevatex-modal-card::before {
                content: "" !important;
                position: absolute !important;
                inset: 0 0 auto !important;
                height: 3.5px !important;
                background: linear-gradient(90deg, #3b82f6, #06b6d4, #10b981) !important;
                border-radius: 20px 20px 0 0 !important;
            }

            .elevatex-modal-backdrop.active .elevatex-modal-card {
                transform: translateY(0) scale(1) !important;
            }

            .elevatex-card-header {
                background: rgba(255, 255, 255, 0.025) !important;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
                padding: 16px 20px 14px !important;
                display: flex !important;
                align-items: center !important;
                justify-content: space-between !important;
                gap: 12px !important;
            }

            .elevatex-logo-badge {
                width: 42px !important;
                height: 42px !important;
                border-radius: 12px !important;
                background: #030712 !important;
                border: 1px solid rgba(56, 189, 248, 0.28) !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                flex-shrink: 0 !important;
                padding: 6px !important;
            }

            .elevatex-verified-pill {
                background: rgba(16, 185, 129, 0.14) !important;
                border: 1px solid rgba(16, 185, 129, 0.32) !important;
                color: #34d399 !important;
                font-size: 10.5px !important;
                font-weight: 700 !important;
                padding: 2px 8px !important;
                border-radius: 999px !important;
                display: inline-flex !important;
                align-items: center !important;
                gap: 4px !important;
            }

            .elevatex-header-tagline {
                font-size: 11.5px !important;
                color: #94a3b8 !important;
                display: block !important;
                margin-top: 2px !important;
                line-height: 1.35 !important;
            }

            .elevatex-close-btn {
                background: rgba(255, 255, 255, 0.07) !important;
                border: 1px solid rgba(255, 255, 255, 0.14) !important;
                color: #cbd5e1 !important;
                width: 32px !important;
                height: 32px !important;
                border-radius: 50% !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                cursor: pointer !important;
                transition: background 0.18s ease, color 0.18s ease !important;
                flex-shrink: 0 !important;
            }
            .elevatex-close-btn:hover {
                background: rgba(255, 255, 255, 0.2) !important;
                color: #ffffff !important;
            }

            .elevatex-card-body {
                padding: 16px 20px 18px !important;
            }

            .elevatex-service-strip {
                display: flex !important;
                flex-wrap: wrap !important;
                align-items: center !important;
                gap: 7px !important;
                margin-bottom: 14px !important;
            }
            .elevatex-service-chip {
                display: inline-flex !important;
                align-items: center !important;
                gap: 6px !important;
                padding: 5px 11px !important;
                border-radius: 999px !important;
                background: rgba(255, 255, 255, 0.045) !important;
                border: 1px solid rgba(255, 255, 255, 0.09) !important;
                font-size: 11.5px !important;
                font-weight: 600 !important;
                color: #e2e8f0 !important;
            }

            .elevatex-quick-actions {
                display: grid !important;
                grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
                gap: 9px !important;
                margin-bottom: 14px !important;
            }

            .btn-elevatex-contact {
                display: flex !important;
                align-items: center !important;
                gap: 10px !important;
                padding: 10px 12px !important;
                border-radius: 12px !important;
                text-decoration: none !important;
                transition: transform 0.18s ease, background 0.18s ease, border-color 0.18s ease !important;
                border: 1px solid rgba(255, 255, 255, 0.1) !important;
                min-width: 0 !important;
            }
            .btn-elevatex-contact:hover {
                transform: translateY(-2px) !important;
            }
            .elevatex-act-icon {
                width: 32px !important;
                height: 32px !important;
                border-radius: 9px !important;
                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;
                flex-shrink: 0 !important;
                font-size: 15px !important;
            }
            .btn-elevatex-contact.wa-glow {
                background: rgba(16, 185, 129, 0.09) !important;
                border-color: rgba(16, 185, 129, 0.26) !important;
                color: #ecfdf5 !important;
            }
            .btn-elevatex-contact.wa-glow .elevatex-act-icon {
                background: rgba(16, 185, 129, 0.18) !important;
                color: #34d399 !important;
            }
            .btn-elevatex-contact.wa-glow:hover {
                background: rgba(16, 185, 129, 0.18) !important;
                border-color: #34d399 !important;
            }

            .btn-elevatex-contact.call-glow {
                background: rgba(245, 158, 11, 0.09) !important;
                border-color: rgba(245, 158, 11, 0.26) !important;
                color: #fffbeb !important;
            }
            .btn-elevatex-contact.call-glow .elevatex-act-icon {
                background: rgba(245, 158, 11, 0.18) !important;
                color: #fbbf24 !important;
            }
            .btn-elevatex-contact.call-glow:hover {
                background: rgba(245, 158, 11, 0.18) !important;
                border-color: #fbbf24 !important;
            }

            .btn-elevatex-contact.web-glow {
                background: rgba(59, 130, 246, 0.10) !important;
                border-color: rgba(59, 130, 246, 0.28) !important;
                color: #eff6ff !important;
            }
            .btn-elevatex-contact.web-glow .elevatex-act-icon {
                background: rgba(59, 130, 246, 0.20) !important;
                color: #60a5fa !important;
            }
            .btn-elevatex-contact.web-glow:hover {
                background: rgba(59, 130, 246, 0.20) !important;
                border-color: #60a5fa !important;
            }

            /* Form Area */
            .elevatex-form-wrapper {
                background: rgba(255, 255, 255, 0.03) !important;
                border: 1px solid rgba(148, 163, 184, 0.14) !important;
                border-radius: 15px !important;
                padding: 16px !important;
            }

            .elevatex-input {
                background-color: #0b1324 !important;
                border: 1px solid rgba(148, 163, 184, 0.22) !important;
                color: #f8fafc !important;
                font-size: 13px !important;
                border-radius: 10px !important;
                padding: 9px 12px !important;
                height: 42px !important;
                line-height: 1.35 !important;
                box-shadow: none !important;
                transition: border-color 0.16s ease, box-shadow 0.16s ease !important;
            }
            textarea.elevatex-input {
                height: auto !important;
                min-height: 64px !important;
                resize: none !important;
            }
            select.elevatex-input {
                display: inline-block !important;
                width: 100% !important;
                appearance: none !important;
                -webkit-appearance: none !important;
                padding: 0 36px 0 12px !important;
                line-height: 40px !important;
                background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%2394a3b8'%3E%3Cpath fill-rule='evenodd' d='M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z' clip-rule='evenodd'/%3E%3C/svg%3E") !important;
                background-repeat: no-repeat !important;
                background-position: right 10px center !important;
                background-size: 16px 16px !important;
                cursor: pointer !important;
            }
            select.elevatex-input::-ms-expand {
                display: none !important;
            }
            select.elevatex-input::picker-icon {
                display: none !important;
            }
            select.elevatex-input:has(option[value=""]:checked) {
                color: #64748b !important;
            }
            .elevatex-input:focus {
                border-color: #38bdf8 !important;
                box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.18) !important;
                background-color: #0e172d !important;
                outline: none !important;
            }
            .elevatex-input::placeholder {
                color: #64748b !important;
            }

            .btn-elevatex-submit {
                background: linear-gradient(135deg, #2563eb 0%, #06b6d4 55%, #10b981 100%) !important;
                color: #ffffff !important;
                font-weight: 700 !important;
                font-size: 13.5px !important;
                border: none !important;
                border-radius: 11px !important;
                padding: 10px 20px !important;
                min-height: 42px !important;
                cursor: pointer !important;
                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;
                gap: 8px !important;
                box-shadow: 0 8px 20px -4px rgba(6, 182, 212, 0.36) !important;
                transition: transform 0.18s ease, box-shadow 0.18s ease !important;
            }
            .btn-elevatex-submit:hover {
                box-shadow: 0 12px 24px -4px rgba(6, 182, 212, 0.5) !important;
                transform: translateY(-1px) !important;
            }

            .elevatex-card-footer {
                background: rgba(255, 255, 255, 0.02) !important;
                border-top: 1px solid rgba(255, 255, 255, 0.07) !important;
                padding: 11px 20px !important;
                display: flex !important;
                align-items: center !important;
                justify-content: space-between !important;
                flex-wrap: wrap !important;
                gap: 8px !important;
            }

            @media (max-width: 600px) {
                .elevatex-modal-backdrop {
                    padding: 10px !important;
                }
                .elevatex-card-header {
                    padding: 14px 16px !important;
                }
                .elevatex-card-body {
                    padding: 14px 15px 16px !important;
                }
                .elevatex-quick-actions {
                    grid-template-columns: 1fr !important;
                    gap: 8px !important;
                }
                .elevatex-input {
                    height: 46px !important;
                    font-size: 16px !important;
                }
                select.elevatex-input {
                    line-height: 44px !important;
                }
                .btn-elevatex-submit {
                    width: 100% !important;
                    min-height: 46px !important;
                }
            }

            /* ==========================================================================
               POST-SUBMIT "VISIT SITE ELEVATEX.COM" POPUP OVERLAY
               ========================================================================== */
            .elevatex-submission-dialog {
                background: linear-gradient(145deg, #0f172a 0%, #070d19 100%) !important;
                border: 1px solid rgba(59, 130, 246, 0.35) !important;
                border-radius: 18px !important;
                padding: 28px 24px !important;
                text-align: center !important;
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6), 0 0 30px rgba(37, 99, 235, 0.25) !important;
                animation: elevatexDialogEntrance 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards !important;
            }

            @keyframes elevatexDialogEntrance {
                0% { transform: scale(0.9); opacity: 0; }
                100% { transform: scale(1); opacity: 1; }
            }

            .elevatex-dialog-icon {
                width: 68px !important;
                height: 68px !important;
                border-radius: 50% !important;
                background: rgba(16, 185, 129, 0.15) !important;
                border: 2px solid #10b981 !important;
                color: #10b981 !important;
                font-size: 32px !important;
                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;
                margin-bottom: 16px !important;
                box-shadow: 0 0 24px rgba(16, 185, 129, 0.4) !important;
            }

            .elevatex-site-promo-card {
                background: rgba(255, 255, 255, 0.04) !important;
                border: 1px solid rgba(255, 255, 255, 0.12) !important;
                border-radius: 14px !important;
                padding: 16px !important;
                margin: 20px 0 !important;
            }

            .btn-elevatex-visit-site {
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                gap: 8px !important;
                width: 100% !important;
                background: linear-gradient(135deg, #2563eb, #00f0ff) !important;
                color: #070d19 !important;
                font-weight: 800 !important;
                font-size: 14.5px !important;
                padding: 12px 20px !important;
                border-radius: 50px !important;
                text-decoration: none !important;
                transition: all 0.25s ease !important;
                box-shadow: 0 0 20px rgba(0, 240, 255, 0.45) !important;
                border: none !important;
            }
            .btn-elevatex-visit-site:hover {
                transform: translateY(-2px) !important;
                box-shadow: 0 0 28px rgba(0, 240, 255, 0.7) !important;
                color: #070d19 !important;
            }

            .btn-elevatex-wa-reopen {
                background: rgba(16, 185, 129, 0.15) !important;
                border: 1px solid rgba(16, 185, 129, 0.35) !important;
                color: #34d399 !important;
                border-radius: 50px !important;
                padding: 8px 18px !important;
                font-size: 13px !important;
                font-weight: 700 !important;
                text-decoration: none !important;
                display: inline-flex !important;
                align-items: center !important;
                gap: 6px !important;
                transition: all 0.2s ease !important;
            }
            .btn-elevatex-wa-reopen:hover {
                background: #10b981 !important;
                color: #070d19 !important;
            }

            .btn-elevatex-modal-close {
                background: rgba(255, 255, 255, 0.08) !important;
                border: 1px solid rgba(255, 255, 255, 0.14) !important;
                color: #cbd5e1 !important;
                border-radius: 50px !important;
                padding: 8px 20px !important;
                font-size: 13px !important;
                font-weight: 600 !important;
                cursor: pointer !important;
                transition: all 0.2s ease !important;
            }
            .btn-elevatex-modal-close:hover {
                background: rgba(255, 255, 255, 0.2) !important;
                color: #ffffff !important;
            }
        `;
        document.head.appendChild(style);
    }

    const EduElavateX = {
        config: ELEVATEX_CONFIG,

        init: function () {
            // Defer heavy modal styles until user opens the ElavateX popup
        },

        openModal: function () {
            injectElavateXStyles();
            let modal = document.getElementById('elevatexDevModal');
            if (!modal) {
                this.renderModal();
                modal = document.getElementById('elevatexDevModal');
            }
            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        },

        closeModal: function () {
            const modal = document.getElementById('elevatexDevModal');
            if (modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        },

        toggleOtherField: function (selectEl) {
            const wrap = document.getElementById('exProjectOtherWrap');
            const input = document.getElementById('exProjectOther');
            if (!wrap) return;
            const show = selectEl && selectEl.value === 'Custom Software / Other';
            wrap.style.display = show ? 'block' : 'none';
            if (input) {
                input.required = show;
                if (!show) input.value = '';
            }
        },

        renderModal: function () {
            let existing = document.getElementById('elevatexDevModal');
            if (existing) existing.remove();

            const modalHtml = `
            <div id="elevatexDevModal" class="elevatex-modal-backdrop" onclick="if(event.target === this) window.EduElavateX.closeModal();">
                <div class="elevatex-modal-card" role="dialog" aria-modal="true" aria-labelledby="elevatexTitle">
                    <!-- Executive Header -->
                    <div class="elevatex-card-header">
                        <div class="d-flex align-items-center gap-3" style="min-width:0;">
                            <div class="elevatex-logo-badge">
                                <img src="images/logo-elavatex-badge.png" alt="ElavateX" style="height: 26px; width: auto; display: block;">
                            </div>
                            <div style="min-width:0;">
                                <div class="d-flex align-items-center gap-2 flex-wrap">
                                    <h4 class="fw-bold mb-0 text-white" id="elevatexTitle" style="font-size:17px;">${ELEVATEX_CONFIG.name}</h4>
                                    <span class="elevatex-verified-pill"><i class="fa-solid fa-circle-check"></i> Official Partner</span>
                                </div>
                                <span class="elevatex-header-tagline">${ELEVATEX_CONFIG.tagline}</span>
                            </div>
                        </div>
                        <button type="button" class="elevatex-close-btn" onclick="window.EduElavateX.closeModal();" aria-label="Close Modal">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <!-- Modal Body -->
                    <div class="elevatex-card-body" id="elevatexModalMainBody">
                        <p class="mb-2 fs-13" style="color:#cbd5e1; line-height:1.5;">
                            Need a high-speed website, mobile app, or managed digital platform like <strong>The Edu Consultant</strong>? Connect directly with lead developer <strong>Farhan</strong>.
                        </p>

                        <!-- Compact Capabilities Strip -->
                        <div class="elevatex-service-strip">
                            <span class="elevatex-service-chip"><i class="fa-solid fa-globe" style="color:#38bdf8;"></i> Custom Websites</span>
                            <span class="elevatex-service-chip"><i class="fa-solid fa-mobile-screen-button" style="color:#fbbf24;"></i> Mobile &amp; Web Apps</span>
                            <span class="elevatex-service-chip"><i class="fa-solid fa-shield-halved" style="color:#34d399;"></i> Hosting &amp; 24/7 Care</span>
                        </div>

                        <!-- Balanced 3-Column Quick Contacts -->
                        <div class="elevatex-quick-actions">
                            <a href="https://wa.me/${ELEVATEX_CONFIG.whatsappInternational}?text=${encodeURIComponent('Hello Farhan! I saw ElavateX on The Edu Consultant website. I would like to discuss building a website / mobile app / platform management.')}"
                               target="_blank" rel="noopener noreferrer" class="btn-elevatex-contact wa-glow">
                                <span class="elevatex-act-icon"><i class="fa-brands fa-whatsapp"></i></span>
                                <div class="text-start" style="min-width:0;">
                                    <span class="d-block fs-10" style="color:#6ee7b7; font-weight:700;">WhatsApp</span>
                                    <span class="d-block fw-bold fs-12 text-truncate">Chat with Farhan</span>
                                </div>
                            </a>

                            <a href="tel:+91${ELEVATEX_CONFIG.phone}" class="btn-elevatex-contact call-glow">
                                <span class="elevatex-act-icon"><i class="fa-solid fa-phone"></i></span>
                                <div class="text-start" style="min-width:0;">
                                    <span class="d-block fs-10" style="color:#fcd34d; font-weight:700;">Direct Call</span>
                                    <span class="d-block fw-bold fs-12 text-truncate">${ELEVATEX_CONFIG.phoneFormatted}</span>
                                </div>
                            </a>

                            <a href="${ELEVATEX_CONFIG.website}" target="_blank" rel="noopener noreferrer" class="btn-elevatex-contact web-glow">
                                <span class="elevatex-act-icon"><i class="fa-solid fa-globe"></i></span>
                                <div class="text-start" style="min-width:0;">
                                    <span class="d-block fs-10" style="color:#93c5fd; font-weight:700;">Portfolio</span>
                                    <span class="d-block fw-bold fs-12 text-truncate">${ELEVATEX_CONFIG.websiteDisplay}</span>
                                </div>
                            </a>
                        </div>

                        <!-- Clean Compact Quote Form -->
                        <div class="elevatex-form-wrapper" id="elevatexFormContainer">
                            <div class="d-flex align-items-center justify-content-between gap-2 mb-2">
                                <h6 class="fw-bold text-white mb-0 fs-13 d-flex align-items-center gap-2">
                                    <i class="fa-solid fa-paper-plane" style="color:#38bdf8;"></i>
                                    <span>Request a Project Quote</span>
                                </h6>
                                <span class="fs-11" style="color:#64748b;">Instant WhatsApp quote</span>
                            </div>

                            <form id="elevatexInquiryForm" onsubmit="window.EduElavateX.handleInquirySubmit(event); return false;">
                                <div class="row g-2 mb-2">
                                    <div class="col-md-6">
                                        <input type="text" id="exClientName" class="form-control elevatex-input" placeholder="Your Name or Business *" required/>
                                    </div>
                                    <div class="col-md-6">
                                        <input type="tel" id="exClientPhone" class="form-control elevatex-input" placeholder="WhatsApp / Phone Number *" required/>
                                    </div>
                                </div>
                                <div class="row g-2 mb-2">
                                    <div class="col-md-6">
                                        <input type="email" id="exClientEmail" class="form-control elevatex-input" placeholder="Email Address (Optional)"/>
                                    </div>
                                    <div class="col-md-6">
                                        <select id="exProjectType" class="form-select elevatex-input" onchange="window.EduElavateX.toggleOtherField(this);" required>
                                            <option value="" selected>Select Requirement *</option>
                                            <option value="New Website Development">New Website Development</option>
                                            <option value="Mobile App (iOS / Android)">Mobile App (iOS / Android)</option>
                                            <option value="Web Application & Portal">Web Application & Portal</option>
                                            <option value="Website Redesign & Speed Optimization">Website Redesign & Speed</option>
                                            <option value="Platform Management & Maintenance">Platform Management & Maintenance</option>
                                            <option value="Custom Software / Other">Custom Software / Other</option>
                                        </select>
                                    </div>
                                </div>
                                <div class="mb-2" id="exProjectOtherWrap" style="display:none;">
                                    <input type="text" id="exProjectOther" class="form-control elevatex-input" placeholder="Specify your custom requirement *" maxlength="160"/>
                                </div>
                                <div class="mb-2">
                                    <textarea id="exProjectNotes" class="form-control elevatex-input" rows="2" placeholder="Briefly describe your project or timeline..."></textarea>
                                </div>
                                <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 pt-1">
                                    <div class="fs-11" style="color:#94a3b8;">
                                        <i class="fa-solid fa-lock me-1" style="color:#34d399;"></i> Confidential · Direct reply from Farhan
                                    </div>
                                    <button type="submit" id="btnSubmitElavateX" class="btn-elevatex-submit">
                                        <span>Submit to Developer</span>
                                        <i class="fa-brands fa-whatsapp"></i>
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    <!-- Footer Note -->
                    <div class="elevatex-card-footer">
                        <span class="fs-11" style="color:#64748b;">© 2026 ElavateX Digital Systems</span>
                        <a href="${ELEVATEX_CONFIG.website}" target="_blank" rel="noopener noreferrer" class="fs-12 fw-semibold text-decoration-none" style="color:#38bdf8;">
                            Visit ${ELEVATEX_CONFIG.websiteDisplay} <i class="fa-solid fa-arrow-up-right-from-square ms-1"></i>
                        </a>
                    </div>
                </div>
            </div>
            `;

            document.body.insertAdjacentHTML('beforeend', modalHtml);
        },

        handleInquirySubmit: function (e) {
            e.preventDefault();
            const nameEl = document.getElementById('exClientName');
            const phoneEl = document.getElementById('exClientPhone');
            const emailEl = document.getElementById('exClientEmail');
            const typeEl = document.getElementById('exProjectType');
            const notesEl = document.getElementById('exProjectNotes');
            const btn = document.getElementById('btnSubmitElavateX');

            const name = nameEl ? nameEl.value.trim() : '';
            const phone = phoneEl ? phoneEl.value.trim() : '';
            const email = emailEl ? emailEl.value.trim() : '';
            const rawType = typeEl ? typeEl.value : 'General Development';
            const otherEl = document.getElementById('exProjectOther');
            const otherVal = otherEl ? otherEl.value.trim() : '';
            if (rawType === 'Custom Software / Other' && !otherVal) {
                alert('Please specify your custom project requirement.');
                if (otherEl) otherEl.focus();
                return;
            }
            const type = (rawType === 'Custom Software / Other' && otherVal) ? `Custom Software / Other (${otherVal})` : rawType;
            const notes = notesEl ? notesEl.value.trim() : '';

            if (!name || !phone) {
                alert('Please provide your name and contact phone number.');
                return;
            }

            if (btn) {
                btn.disabled = true;
                btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i> Connecting to WhatsApp...';
            }

            const leadRecord = {
                name: name,
                phone: phone,
                email: email || 'Not provided',
                source: 'ElavateX Developer Signature Ingestion',
                destination: `Service: ${type}`,
                message: `ElavateX Project Inquiry for [${type}]. Notes: ${notes || 'No notes provided'}`,
                whatsappOptIn: true
            };

            // 1. Save lead in local pipeline if available
            try {
                if (window.EduLeads && typeof window.EduLeads.saveLead === 'function') {
                    window.EduLeads.saveLead(leadRecord);
                }
            } catch (err) {}

            // 2. Dispatch to Hostinger PHP backend if available
            try {
                if (typeof fetch === 'function') {
                    fetch('api/lead-handler.php', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(Object.assign({ type: 'elevatex_lead' }, leadRecord))
                    }).catch(function () {});
                }
            } catch (err) {}

            // 3. Construct WhatsApp Message to Farhan (7676808068)
            const waMsg = [
                `🚀 *NEW PROJECT INQUIRY | ELEVATEX*`,
                `━━━━━━━━━━━━━━━━━━━━━━━━━`,
                `👤 *Client / Name:* ${name}`,
                `📱 *WhatsApp / Phone:* ${phone}`,
                `✉️ *Email:* ${email || 'Not provided'}`,
                `🎯 *Requirement:* ${type}`,
                `📝 *Project Scope:* ${notes || 'Looking for website / application / platform management quote.'}`,
                `━━━━━━━━━━━━━━━━━━━━━━━━━`,
                `🌐 *Source:* The Edu Consultant (Official Site)`
            ].join('\n');

            const waUrl = `https://wa.me/${ELEVATEX_CONFIG.whatsappInternational}?text=${encodeURIComponent(waMsg)}`;

            // 4. Open WhatsApp directly to Farhan
            try {
                window.open(waUrl, '_blank');
            } catch (openErr) {
                window.location.href = waUrl;
            }

            // 5. Display Dedicated "Visit Site ElavateX.com" Completion Pop-up Dialog
            const container = document.getElementById('elevatexFormContainer');
            if (container) {
                container.innerHTML = `
                    <div class="elevatex-submission-dialog">
                        <div class="elevatex-dialog-icon">
                            <i class="fa-brands fa-whatsapp"></i>
                        </div>
                        <h4 class="fw-bold text-white mb-2">Inquiry Forwarded to Farhan!</h4>
                        <p class="text-slate-300 fs-13 mb-3">
                            Your project requirements have been prepared and sent directly to Farhan's WhatsApp (<strong>${ELEVATEX_CONFIG.phoneFormatted}</strong>).
                        </p>

                        <!-- High-Visibility ElavateX.com Visit Site Card -->
                        <div class="elevatex-site-promo-card">
                            <div class="d-flex align-items-center justify-content-center gap-2 mb-2">
                                <span class="badge bg-primary text-white px-2 py-1 fs-11">Official Agency</span>
                                <strong class="text-white fs-15">ElavateX Digital Systems</strong>
                            </div>
                            <p class="text-slate-400 fs-12 mb-3">
                                Explore our live portfolios, custom apps, platform management and full software architecture services.
                            </p>
                            <a href="${ELEVATEX_CONFIG.website}" target="_blank" rel="noopener noreferrer" class="btn-elevatex-visit-site">
                                <i class="fa-solid fa-globe"></i>
                                <span>Visit ElavateX Official Site (${ELEVATEX_CONFIG.websiteDisplay})</span>
                                <i class="fa-solid fa-arrow-up-right-from-square"></i>
                            </a>
                        </div>

                        <div class="d-flex align-items-center justify-content-center gap-2 flex-wrap mt-3">
                            <a href="${waUrl}" target="_blank" class="btn-elevatex-wa-reopen">
                                <i class="fa-brands fa-whatsapp"></i> Re-open WhatsApp
                            </a>
                            <button type="button" class="btn-elevatex-modal-close" onclick="window.EduElavateX.closeModal();">
                                Close Window
                            </button>
                        </div>
                    </div>
                `;
            }
        }
    };

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            EduElavateX.closeModal();
        }
    });

    // Auto-inject styles on DOMContentLoaded or immediately
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', EduElavateX.init);
    } else {
        EduElavateX.init();
    }

    window.EduElavateX = EduElavateX;
    window.EduElevateX = EduElavateX;

})(window, document);
