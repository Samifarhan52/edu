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
               ELEVATEX MODAL & SHOWCASE (Executive Light Theme Harmonized with Site)
               ========================================================================== */
            .elevatex-modal-backdrop {
                position: fixed !important;
                inset: 0 !important;
                width: 100vw !important;
                height: 100dvh !important;
                background: rgba(15, 23, 42, 0.56) !important;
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
                background: #ffffff !important;
                border: 1px solid #e2e8f0 !important;
                border-radius: 22px !important;
                width: 100% !important;
                max-width: 640px !important;
                max-height: 92dvh !important;
                overflow-y: auto !important;
                box-shadow: 0 28px 65px -12px rgba(15, 23, 42, 0.28), 0 0 0 1px rgba(91, 33, 182, 0.08) !important;
                color: #1e293b !important;
                transform: translateY(10px) scale(0.97) !important;
                transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1) !important;
                position: relative !important;
            }

            .elevatex-modal-card::before {
                content: "" !important;
                position: absolute !important;
                inset: 0 0 auto !important;
                height: 4px !important;
                background: linear-gradient(90deg, #4c1d95, #6d28d9, #f59e0b) !important;
                border-radius: 22px 22px 0 0 !important;
            }

            .elevatex-modal-backdrop.active .elevatex-modal-card {
                transform: translateY(0) scale(1) !important;
            }

            .elevatex-card-header {
                background: linear-gradient(160deg, #faf8ff 0%, #ffffff 100%) !important;
                border-bottom: 1px solid #ede9fe !important;
                padding: 18px 22px 14px !important;
                display: flex !important;
                align-items: center !important;
                justify-content: space-between !important;
                gap: 12px !important;
            }

            .elevatex-logo-badge {
                width: 44px !important;
                height: 44px !important;
                border-radius: 13px !important;
                background: #0b1120 !important;
                border: 1.5px solid #ddd6fe !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                flex-shrink: 0 !important;
                padding: 6px !important;
                box-shadow: 0 6px 14px rgba(76, 29, 149, 0.14) !important;
            }

            .elevatex-verified-pill {
                background: #ecfdf5 !important;
                border: 1px solid #a7f3d0 !important;
                color: #047857 !important;
                font-size: 10.5px !important;
                font-weight: 700 !important;
                padding: 3px 9px !important;
                border-radius: 999px !important;
                display: inline-flex !important;
                align-items: center !important;
                gap: 4px !important;
            }

            .elevatex-header-tagline {
                font-size: 12px !important;
                color: #64748b !important;
                display: block !important;
                margin-top: 2px !important;
                line-height: 1.35 !important;
            }

            .elevatex-close-btn {
                background: #f1f5f9 !important;
                border: 1px solid #e2e8f0 !important;
                color: #475569 !important;
                width: 34px !important;
                height: 34px !important;
                border-radius: 50% !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                cursor: pointer !important;
                transition: background 0.18s ease, color 0.18s ease !important;
                flex-shrink: 0 !important;
            }
            .elevatex-close-btn:hover {
                background: #e2e8f0 !important;
                color: #0f172a !important;
            }

            .elevatex-card-body {
                padding: 16px 22px 18px !important;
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
                padding: 5px 12px !important;
                border-radius: 999px !important;
                background: #f8f7ff !important;
                border: 1px solid #e9e4f5 !important;
                font-size: 11.5px !important;
                font-weight: 700 !important;
                color: #4c1d95 !important;
            }

            .elevatex-quick-actions {
                display: grid !important;
                grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
                gap: 10px !important;
                margin-bottom: 14px !important;
            }

            .btn-elevatex-contact {
                display: flex !important;
                align-items: center !important;
                gap: 10px !important;
                padding: 10px 12px !important;
                border-radius: 13px !important;
                text-decoration: none !important;
                transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease !important;
                border: 1.5px solid #e2e8f0 !important;
                background: #ffffff !important;
                min-width: 0 !important;
                box-shadow: 0 4px 12px -4px rgba(15, 23, 42, 0.06) !important;
            }
            .btn-elevatex-contact:hover {
                transform: translateY(-2px) !important;
                box-shadow: 0 10px 20px -6px rgba(15, 23, 42, 0.12) !important;
            }
            .elevatex-act-icon {
                width: 34px !important;
                height: 34px !important;
                border-radius: 10px !important;
                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;
                flex-shrink: 0 !important;
                font-size: 16px !important;
            }
            .btn-elevatex-contact.wa-glow {
                border-color: #bbf7d0 !important;
                background: #f0fdf4 !important;
                color: #14532d !important;
            }
            .btn-elevatex-contact.wa-glow .elevatex-act-icon {
                background: #16a34a !important;
                color: #ffffff !important;
            }
            .btn-elevatex-contact.wa-glow:hover {
                border-color: #16a34a !important;
            }

            .btn-elevatex-contact.call-glow {
                border-color: #fde68a !important;
                background: #fffbeb !important;
                color: #78350f !important;
            }
            .btn-elevatex-contact.call-glow .elevatex-act-icon {
                background: #f59e0b !important;
                color: #ffffff !important;
            }
            .btn-elevatex-contact.call-glow:hover {
                border-color: #f59e0b !important;
            }

            .btn-elevatex-contact.web-glow {
                border-color: #ddd6fe !important;
                background: #f5f3ff !important;
                color: #3b0764 !important;
            }
            .btn-elevatex-contact.web-glow .elevatex-act-icon {
                background: #6d28d9 !important;
                color: #ffffff !important;
            }
            .btn-elevatex-contact.web-glow:hover {
                border-color: #6d28d9 !important;
            }

            /* Light Executive Form Area */
            .elevatex-form-wrapper {
                background: #f8fafc !important;
                border: 1px solid #e2e8f0 !important;
                border-radius: 16px !important;
                padding: 16px 18px !important;
            }

            .elevatex-field-label {
                display: block !important;
                font-size: 11.5px !important;
                font-weight: 700 !important;
                color: #334155 !important;
                margin-bottom: 4px !important;
            }

            .elevatex-input {
                background-color: #ffffff !important;
                border: 1.5px solid #cbd5e1 !important;
                color: #0f172a !important;
                font-size: 13px !important;
                font-weight: 500 !important;
                border-radius: 10px !important;
                padding: 8px 12px !important;
                height: 41px !important;
                line-height: 1.35 !important;
                box-shadow: none !important;
                transition: border-color 0.16s ease, box-shadow 0.16s ease !important;
            }
            textarea.elevatex-input {
                height: auto !important;
                min-height: 60px !important;
                resize: none !important;
            }
            select.elevatex-input {
                display: inline-block !important;
                width: 100% !important;
                appearance: none !important;
                -webkit-appearance: none !important;
                padding: 0 36px 0 12px !important;
                line-height: 39px !important;
                background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%23475569'%3E%3Cpath fill-rule='evenodd' d='M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z' clip-rule='evenodd'/%3E%3C/svg%3E") !important;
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
                font-weight: 400 !important;
            }
            .elevatex-input:focus {
                border-color: #6d28d9 !important;
                box-shadow: 0 0 0 3px rgba(109, 40, 217, 0.14) !important;
                background-color: #ffffff !important;
                outline: none !important;
            }
            .elevatex-input.is-invalid-ex {
                border-color: #dc2626 !important;
                box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.12) !important;
            }
            .elevatex-input::placeholder {
                color: #94a3b8 !important;
                font-weight: 400 !important;
            }

            .elevatex-error-banner {
                display: none !important;
                margin-bottom: 10px !important;
                padding: 8px 12px !important;
                border-radius: 9px !important;
                background: #fef2f2 !important;
                border: 1px solid #fecaca !important;
                color: #b91c1c !important;
                font-size: 12px !important;
                font-weight: 600 !important;
            }
            .elevatex-error-banner.is-visible {
                display: block !important;
            }

            .btn-elevatex-submit {
                background: linear-gradient(135deg, #4c1d95 0%, #6d28d9 60%, #7c3aed 100%) !important;
                color: #ffffff !important;
                font-weight: 700 !important;
                font-size: 13.5px !important;
                border: none !important;
                border-radius: 11px !important;
                padding: 10px 22px !important;
                min-height: 42px !important;
                cursor: pointer !important;
                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;
                gap: 8px !important;
                box-shadow: 0 8px 20px -4px rgba(91, 33, 182, 0.38) !important;
                transition: transform 0.18s ease, box-shadow 0.18s ease !important;
            }
            .btn-elevatex-submit:hover {
                box-shadow: 0 12px 24px -4px rgba(91, 33, 182, 0.5) !important;
                transform: translateY(-1px) !important;
            }

            .elevatex-card-footer {
                background: #f8fafc !important;
                border-top: 1px solid #e2e8f0 !important;
                padding: 11px 22px !important;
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
                    height: 45px !important;
                    font-size: 16px !important;
                }
                select.elevatex-input {
                    line-height: 43px !important;
                }
                .btn-elevatex-submit {
                    width: 100% !important;
                    min-height: 46px !important;
                }
            }

            /* ==========================================================================
               POST-SUBMIT COMPLETION CARD (Executive Light Theme)
               ========================================================================== */
            .elevatex-submission-dialog {
                background: #ffffff !important;
                border: 1px solid #e2e8f0 !important;
                border-radius: 16px !important;
                padding: 24px 20px !important;
                text-align: center !important;
                animation: elevatexDialogEntrance 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards !important;
            }

            @keyframes elevatexDialogEntrance {
                0% { transform: scale(0.96); opacity: 0; }
                100% { transform: scale(1); opacity: 1; }
            }

            .elevatex-dialog-icon {
                width: 60px !important;
                height: 60px !important;
                border-radius: 50% !important;
                background: #ecfdf5 !important;
                border: 2px solid #a7f3d0 !important;
                color: #16a34a !important;
                font-size: 28px !important;
                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;
                margin-bottom: 12px !important;
            }

            .elevatex-site-promo-card {
                background: #f5f3ff !important;
                border: 1px solid #ddd6fe !important;
                border-radius: 14px !important;
                padding: 15px !important;
                margin: 16px 0 !important;
            }

            .btn-elevatex-visit-site {
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                gap: 8px !important;
                width: 100% !important;
                background: linear-gradient(135deg, #4c1d95, #6d28d9) !important;
                color: #ffffff !important;
                font-weight: 700 !important;
                font-size: 14px !important;
                padding: 11px 18px !important;
                border-radius: 11px !important;
                text-decoration: none !important;
                transition: transform 0.2s ease !important;
                border: none !important;
            }
            .btn-elevatex-visit-site:hover {
                transform: translateY(-1px) !important;
                color: #ffffff !important;
            }

            .btn-elevatex-wa-reopen {
                background: #16a34a !important;
                border: none !important;
                color: #ffffff !important;
                border-radius: 10px !important;
                padding: 9px 18px !important;
                font-size: 13px !important;
                font-weight: 700 !important;
                text-decoration: none !important;
                display: inline-flex !important;
                align-items: center !important;
                gap: 6px !important;
            }

            .btn-elevatex-modal-close {
                background: #f1f5f9 !important;
                border: 1px solid #e2e8f0 !important;
                color: #334155 !important;
                border-radius: 10px !important;
                padding: 9px 18px !important;
                font-size: 13px !important;
                font-weight: 600 !important;
                cursor: pointer !important;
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
                if (!show) {
                    input.value = '';
                    input.classList.remove('is-invalid-ex');
                }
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
                                    <h4 class="fw-bold mb-0" id="elevatexTitle" style="font-size:17px; color:#0f172a;">${ELEVATEX_CONFIG.name}</h4>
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
                        <p class="mb-2 fs-13" style="color:#475569; line-height:1.5;">
                            Need a high-speed website, mobile app, or managed digital platform like <strong style="color:#1e293b;">The Edu Consultant</strong>? Connect directly with lead developer <strong style="color:#4c1d95;">Farhan</strong>.
                        </p>

                        <!-- Compact Capabilities Strip -->
                        <div class="elevatex-service-strip">
                            <span class="elevatex-service-chip"><i class="fa-solid fa-globe"></i> Custom Websites</span>
                            <span class="elevatex-service-chip"><i class="fa-solid fa-mobile-screen-button"></i> Mobile &amp; Web Apps</span>
                            <span class="elevatex-service-chip"><i class="fa-solid fa-shield-halved"></i> Hosting &amp; 24/7 Care</span>
                        </div>

                        <!-- Balanced 3-Column Quick Contacts -->
                        <div class="elevatex-quick-actions">
                            <a href="https://wa.me/${ELEVATEX_CONFIG.whatsappInternational}?text=${encodeURIComponent('Hello Farhan! I saw ElavateX on The Edu Consultant website. I would like to discuss building a website / mobile app / platform management.')}"
                               target="_blank" rel="noopener noreferrer" class="btn-elevatex-contact wa-glow">
                                <span class="elevatex-act-icon"><i class="fa-brands fa-whatsapp"></i></span>
                                <div class="text-start" style="min-width:0;">
                                    <span class="d-block fs-10" style="color:#15803d; font-weight:700;">WhatsApp</span>
                                    <span class="d-block fw-bold fs-12 text-truncate">Chat with Farhan</span>
                                </div>
                            </a>

                            <a href="tel:+91${ELEVATEX_CONFIG.phone}" class="btn-elevatex-contact call-glow">
                                <span class="elevatex-act-icon"><i class="fa-solid fa-phone"></i></span>
                                <div class="text-start" style="min-width:0;">
                                    <span class="d-block fs-10" style="color:#b45309; font-weight:700;">Direct Call</span>
                                    <span class="d-block fw-bold fs-12 text-truncate">${ELEVATEX_CONFIG.phoneFormatted}</span>
                                </div>
                            </a>

                            <a href="${ELEVATEX_CONFIG.website}" target="_blank" rel="noopener noreferrer" class="btn-elevatex-contact web-glow">
                                <span class="elevatex-act-icon"><i class="fa-solid fa-globe"></i></span>
                                <div class="text-start" style="min-width:0;">
                                    <span class="d-block fs-10" style="color:#5b21b6; font-weight:700;">Portfolio</span>
                                    <span class="d-block fw-bold fs-12 text-truncate">${ELEVATEX_CONFIG.websiteDisplay}</span>
                                </div>
                            </a>
                        </div>

                        <!-- Clean Executive Quote Form -->
                        <div class="elevatex-form-wrapper" id="elevatexFormContainer">
                            <div class="d-flex align-items-center justify-content-between gap-2 mb-2 pb-2" style="border-bottom:1px solid #e2e8f0;">
                                <h6 class="fw-bold mb-0 fs-13 d-flex align-items-center gap-2" style="color:#0f172a;">
                                    <i class="fa-solid fa-paper-plane" style="color:#6d28d9;"></i>
                                    <span>Request a Project Quote</span>
                                </h6>
                                <span class="fs-11 fw-semibold" style="color:#64748b;">Instant WhatsApp quote</span>
                            </div>

                            <div id="exErrorBanner" class="elevatex-error-banner" role="alert"></div>

                            <form id="elevatexInquiryForm" novalidate onsubmit="window.EduElavateX.handleInquirySubmit(event); return false;">
                                <div class="row g-2 mb-2">
                                    <div class="col-md-6">
                                        <label class="elevatex-field-label" for="exClientName">Your Name / Business <span style="color:#dc2626;">*</span></label>
                                        <input type="text" id="exClientName" class="form-control elevatex-input" placeholder="e.g. Horizon Academy"/>
                                    </div>
                                    <div class="col-md-6">
                                        <label class="elevatex-field-label" for="exClientPhone">WhatsApp / Phone Number <span style="color:#dc2626;">*</span></label>
                                        <input type="tel" id="exClientPhone" class="form-control elevatex-input" placeholder="e.g. +91 98765 43210"/>
                                    </div>
                                </div>
                                <div class="row g-2 mb-2">
                                    <div class="col-md-6">
                                        <label class="elevatex-field-label" for="exClientEmail">Email Address</label>
                                        <input type="email" id="exClientEmail" class="form-control elevatex-input" placeholder="Optional"/>
                                    </div>
                                    <div class="col-md-6">
                                        <label class="elevatex-field-label" for="exProjectType">Project Requirement <span style="color:#dc2626;">*</span></label>
                                        <select id="exProjectType" class="form-select elevatex-input" onchange="window.EduElavateX.toggleOtherField(this); this.classList.remove('is-invalid-ex');">
                                            <option value="" selected>Choose a service</option>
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
                                    <label class="elevatex-field-label" for="exProjectOther">Specify Custom Requirement <span style="color:#dc2626;">*</span></label>
                                    <input type="text" id="exProjectOther" class="form-control elevatex-input" placeholder="e.g. AI CRM Integration, Custom Admission ERP..." maxlength="160"/>
                                </div>
                                <div class="mb-2">
                                    <label class="elevatex-field-label" for="exProjectNotes">Project Details</label>
                                    <textarea id="exProjectNotes" class="form-control elevatex-input" rows="2" placeholder="Briefly share your goals or expected timeline..."></textarea>
                                </div>
                                <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 pt-1">
                                    <div class="fs-11" style="color:#64748b;">
                                        <i class="fa-solid fa-lock me-1" style="color:#16a34a;"></i> Confidential · Direct reply from Farhan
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
                        <a href="${ELEVATEX_CONFIG.website}" target="_blank" rel="noopener noreferrer" class="fs-12 fw-bold text-decoration-none" style="color:#4c1d95;">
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
            const otherEl = document.getElementById('exProjectOther');
            const errBanner = document.getElementById('exErrorBanner');
            const btn = document.getElementById('btnSubmitElavateX');

            [nameEl, phoneEl, typeEl, otherEl].forEach(el => {
                if (el) el.classList.remove('is-invalid-ex');
            });
            if (errBanner) {
                errBanner.textContent = '';
                errBanner.classList.remove('is-visible');
            }

            const showErr = (msg, targetEl) => {
                if (errBanner) {
                    errBanner.textContent = msg;
                    errBanner.classList.add('is-visible');
                }
                if (targetEl) {
                    targetEl.classList.add('is-invalid-ex');
                    targetEl.focus();
                }
            };

            const name = nameEl ? nameEl.value.trim() : '';
            const phone = phoneEl ? phoneEl.value.trim() : '';
            const email = emailEl ? emailEl.value.trim() : '';
            const rawType = typeEl ? typeEl.value.trim() : '';
            const otherVal = otherEl ? otherEl.value.trim() : '';
            const notes = notesEl ? notesEl.value.trim() : '';

            if (!name) return showErr('Please enter your name or business name.', nameEl);
            if (!phone) return showErr('Please enter your WhatsApp or phone number.', phoneEl);
            if (!rawType) return showErr('Please choose a project requirement.', typeEl);
            if (rawType === 'Custom Software / Other' && !otherVal) {
                return showErr('Please specify your custom software requirement.', otherEl);
            }

            const type = (rawType === 'Custom Software / Other' && otherVal) ? `Custom Software / Other (${otherVal})` : rawType;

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

            try {
                if (window.EduLeads && typeof window.EduLeads.saveLead === 'function') {
                    window.EduLeads.saveLead(leadRecord);
                }
            } catch (err) {}

            try {
                if (typeof fetch === 'function') {
                    fetch('api/lead-handler.php', {
                        method: 'POST',
                        keepalive: true,
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(Object.assign({ type: 'elevatex_lead' }, leadRecord))
                    }).catch(function () {});
                }
            } catch (err) {}

            const waMsg = [
                'Hello *ElavateX* Team,',
                '',
                '🚀 *NEW PROJECT INQUIRY*',
                '━━━━━━━━━━━━━━━━━━━━━━━━',
                `👤 *Client / Name:* ${name}`,
                `📱 *WhatsApp / Phone:* ${phone}`,
                `✉️ *Email:* ${email || 'Not provided'}`,
                `🎯 *Requirement:* ${type}`,
                `📝 *Project Scope:* ${notes || 'Requesting custom website / application quote.'}`,
                '━━━━━━━━━━━━━━━━━━━━━━━━',
                '_Sent via TheEduConsultant.in · Engineered by ElavateX_'
            ].join('\n');

            const waUrl = `https://wa.me/${ELEVATEX_CONFIG.whatsappInternational}?text=${encodeURIComponent(waMsg)}`;

            try {
                window.open(waUrl, '_blank');
            } catch (openErr) {
                window.location.href = waUrl;
            }

            const container = document.getElementById('elevatexFormContainer');
            if (container) {
                container.innerHTML = `
                    <div class="elevatex-submission-dialog">
                        <div class="elevatex-dialog-icon">
                            <i class="fa-brands fa-whatsapp"></i>
                        </div>
                        <h5 class="fw-bold mb-2" style="color:#0f172a;">Inquiry Forwarded to Farhan!</h5>
                        <p class="fs-13 mb-3" style="color:#475569;">
                            Your project requirements have been prepared for Farhan on WhatsApp (<strong>${ELEVATEX_CONFIG.phoneFormatted}</strong>).
                        </p>

                        <div class="elevatex-site-promo-card">
                            <div class="d-flex align-items-center justify-content-center gap-2 mb-2">
                                <span class="badge rounded-pill px-2 py-1 fs-11" style="background:#4c1d95;color:#fff;">Official Agency</span>
                                <strong class="fs-14" style="color:#0f172a;">ElavateX Digital Systems</strong>
                            </div>
                            <p class="fs-12 mb-3" style="color:#475569;">
                                Explore live portfolios, custom web apps, and end-to-end platform architecture services.
                            </p>
                            <a href="${ELEVATEX_CONFIG.website}" target="_blank" rel="noopener noreferrer" class="btn-elevatex-visit-site">
                                <i class="fa-solid fa-globe"></i>
                                <span>Visit ElavateX Official Site (${ELEVATEX_CONFIG.websiteDisplay})</span>
                                <i class="fa-solid fa-arrow-up-right-from-square"></i>
                            </a>
                        </div>

                        <div class="d-flex align-items-center justify-content-center gap-2 flex-wrap mt-2">
                            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-elevatex-wa-reopen">
                                <i class="fa-brands fa-whatsapp"></i> Open WhatsApp Chat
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
