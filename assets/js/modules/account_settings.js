// assets/js/modules/account_settings.js
// Account Settings: read-only account summary and a secure change-password form

import api from '../api.js?v=8';
import { escapeHtml, showToast, confirmAction } from '../ui.js?v=28';

const PASSWORD_RULE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/;

const SHIELD_LOCK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><rect x="9" y="11" width="6" height="5" rx="1"></rect><path d="M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11"></path></svg>';

const APPEARANCE_KEY = 'caprs-appearance';
const ASSETS_KEY = 'caprs-brand-assets';
const DEFAULT_ASSETS = {
    clinicLogo: 'logo.png?v=3',
    doctorPhoto: ''
};
const APPEARANCE_DEFAULTS = {
    theme: 'default',
    mode: 'light',
    accent: 'blue',
    density: 'normal',
    radius: 'rounded'
};

const cleanAppearanceCopy = () => document.documentElement.lang === 'fa' ? {
    title: 'ظاهر برنامه', subtitle: 'ظاهر و نحوه نمایش پنل را شخصی‌سازی کنید.',
    theme: 'تم رابط کاربری', themeHint: 'سبک کلی کارت‌ها و سطوح برنامه',
    mode: 'حالت نمایش', modeHint: 'روشن، تاریک یا هماهنگ با سیستم',
    accent: 'رنگ تأکیدی', accentHint: 'رنگ دکمه‌ها و وضعیت فعال',
    density: 'تراکم محتوا', densityHint: 'فاصله بین بخش‌ها و کنترل‌ها',
    radius: 'گردی گوشه‌ها', radiusHint: 'میزان گردی کارت‌ها و دکمه‌ها', save: 'ذخیره ظاهر', saved: 'ظاهر برنامه ذخیره شد.',
    default: 'پیش‌فرض', glass: 'شیشه‌ای', claude: 'کلود', minimal: 'مینیمال', light: 'روشن', dark: 'تاریک', system: 'هماهنگ با سیستم', blue: 'آبی', teal: 'فیروزه‌ای', green: 'سبز', amber: 'کهربایی', rose: 'رز', normal: 'استاندارد', compact: 'فشرده', rounded: 'گرد', soft: 'ملایم'
} : {
    title: 'Appearance', subtitle: 'Customize the look and density of your workspace.',
    theme: 'Interface Theme', themeHint: 'Overall style of cards and surfaces',
    mode: 'Display Mode', modeHint: 'Light, dark, or follow system preference',
    accent: 'Accent Color', accentHint: 'Buttons and active states',
    density: 'Content Density', densityHint: 'Spacing between sections and controls',
    radius: 'Corner Radius', radiusHint: 'Roundness of cards and controls', save: 'Save Appearance', saved: 'Appearance saved.',
    default: 'Default', glass: 'Glass', claude: 'Claude', minimal: 'Minimal', light: 'Light', dark: 'Dark', system: 'System', blue: 'Blue', teal: 'Teal', green: 'Green', amber: 'Amber', rose: 'Rose', normal: 'Comfortable', compact: 'Compact', rounded: 'Rounded', soft: 'Soft'
};

const appearanceCopy = () => document.documentElement.lang === 'fa' ? {
    title: 'ظاهر برنامه', subtitle: 'ظاهر و نحوه نمایش پنل را شخصی‌سازی کنید.',
    theme: 'تم رابط کاربری', themeHint: 'سبک کلی کارت‌ها و سطوح برنامه',
    mode: 'حالت نمایش', modeHint: 'روشن، تاریک یا هماهنگ با سیستم',
    accent: 'رنگ تأکیدی', accentHint: 'رنگ دکمه‌ها و وضعیت فعال',
    density: 'تراکم محتوا', densityHint: 'فاصله بین بخش‌ها و کنترل‌ها',
    radius: 'گردی گوشه‌ها', radiusHint: 'میزان گردی کارت‌ها و دکمه‌ها', save: 'ذخیره ظاهر', saved: 'ظاهر برنامه ذخیره شد.',
    default: 'پیش‌فرض', glass: 'شیشه‌ای', claude: 'کلود', minimal: 'مینیمال', light: 'روشن', dark: 'تاریک', system: 'هماهنگ با سیستم', blue: 'آبی', teal: 'فیروزه‌ای', green: 'سبز', amber: 'کهربایی', rose: 'رز', normal: 'استاندارد', compact: 'فشرده', rounded: 'گرد', soft: 'ملایم'
} : {
    title: 'Appearance', subtitle: 'Customize the look and density of your workspace.',
    theme: 'Interface Theme', themeHint: 'Overall style of cards and surfaces',
    mode: 'Display Mode', modeHint: 'Light, dark, or follow system preference',
    accent: 'Accent Color', accentHint: 'Buttons and active states',
    density: 'Content Density', densityHint: 'Spacing between sections and controls',
    radius: 'Corner Radius', radiusHint: 'Roundness of cards and controls', save: 'Save Appearance', saved: 'Appearance saved.',
    default: 'Default', glass: 'Glass', claude: 'Claude', minimal: 'Minimal', light: 'Light', dark: 'Dark', system: 'System', blue: 'Blue', teal: 'Teal', green: 'Green', amber: 'Amber', rose: 'Rose', normal: 'Comfortable', compact: 'Compact', rounded: 'Rounded', soft: 'Soft'
};

const readAppearance = () => ({ ...APPEARANCE_DEFAULTS, ...(JSON.parse(localStorage.getItem(APPEARANCE_KEY) || '{}')) });
const readAssets = () => ({ ...DEFAULT_ASSETS, ...(JSON.parse(localStorage.getItem(ASSETS_KEY) || '{}')) });

const persistAsset = (key, value) => {
    const assets = readAssets();
    assets[key] = value;
    localStorage.setItem(ASSETS_KEY, JSON.stringify(assets));
    return assets;
};

const applyAppearance = (appearance) => {
    const root = document.documentElement;
    const mode = appearance.mode === 'system'
        ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
        : appearance.mode;
    const accents = {
        blue: ['#5b82a7', '#476f94', '#dce8f3'], teal: ['#4c8f91', '#397274', '#d8eeee'],
        green: ['#4b9b78', '#36785c', '#dcefe6'], amber: ['#c28b42', '#9d6d2d', '#f5ead6'],
        rose: ['#b56e7a', '#8e4d59', '#f3dfe3']
    };
    const [accent, hover, light] = accents[appearance.accent] || accents.blue;
    root.dataset.mode = mode;
    root.dataset.theme = appearance.theme;
    root.dataset.density = appearance.density;
    root.dataset.radius = appearance.radius;
    root.style.setProperty('--primary', accent);
    root.style.setProperty('--primary-hover', hover);
    root.style.setProperty('--primary-light', light);
    root.style.setProperty('--primary-dark', hover);
    root.style.setProperty('--radius-md', appearance.radius === 'soft' ? '10px' : '14px');
    root.style.setProperty('--radius-lg', appearance.radius === 'soft' ? '14px' : '20px');
    root.style.setProperty('--density-unit', appearance.density === 'compact' ? '0.85' : '1');
};

export default {
    container: null,
    user: null,

    async init(container) {
        this.container = container;
        if (!this.languageHandler) {
            this.languageHandler = () => {
                if (!this.container) return;
                this.renderStructure();
                this.attachEventListeners();
                this.loadAccount();
            };
            window.addEventListener('caprs:language-changed', this.languageHandler);
        }
        applyAppearance(readAppearance());
        this.renderStructure();
        this.attachEventListeners();
        this.loadAccount();
    },

    renderStructure() {
        const copy = cleanAppearanceCopy();
        const appearance = readAppearance();
        this.container.innerHTML = `
            <div class="page-intro">
                <div>
                    <h2 class="page-title">Settings</h2>
                    <p class="page-subtitle">Manage your account information and sign-in credentials.</p>
                </div>
            </div>

            <div class="card appearance-card">
                <div class="card-header appearance-card-header">
                    <div>
                        <span class="settings-eyebrow">${document.documentElement.lang === 'fa' ? 'شخصی‌سازی پنل' : 'WORKSPACE PERSONALIZATION'}</span>
                        <h3 class="card-title">${copy.title}</h3>
                        <p class="card-subtitle">${copy.subtitle}</p>
                    </div>
                    <div class="appearance-status"><span class="appearance-status-dot"></span>${document.documentElement.lang === 'fa' ? 'ذخیره خودکار در این مرورگر' : 'Saved on this browser'}</div>
                </div>
                <form id="appearance-form" class="card-body appearance-form">
                    <div class="appearance-section-heading">
                        <span class="appearance-section-icon">✦</span>
                        <div><h4>${document.documentElement.lang === 'fa' ? 'ظاهر و چیدمان' : 'Look & feel'}</h4><p>${document.documentElement.lang === 'fa' ? 'سبک، رنگ و تراکم مناسب کار روزانه را انتخاب کنید.' : 'Choose the visual language that fits your daily workflow.'}</p></div>
                    </div>
                    <div class="appearance-controls-grid">
                        ${this.appearanceSelect('appearance-theme', copy.theme, copy.themeHint, appearance.theme, [['default', copy.default], ['glass', copy.glass], ['claude', copy.claude], ['minimal', copy.minimal]])}
                        ${this.appearanceSelect('appearance-mode', copy.mode, copy.modeHint, appearance.mode, [['light', copy.light], ['dark', copy.dark], ['system', copy.system]])}
                        ${this.appearanceSelect('appearance-accent', copy.accent, copy.accentHint, appearance.accent, [['blue', copy.blue], ['teal', copy.teal], ['green', copy.green], ['amber', copy.amber], ['rose', copy.rose]])}
                        ${this.appearanceSelect('appearance-density', copy.density, copy.densityHint, appearance.density, [['normal', copy.normal], ['compact', copy.compact]])}
                        ${this.appearanceSelect('appearance-radius', copy.radius, copy.radiusHint, appearance.radius, [['rounded', copy.rounded], ['soft', copy.soft]])}
                    </div>

                    ${this.assetUploadCards()}

                    <div class="appearance-actions">
                        <span class="appearance-actions-hint">${document.documentElement.lang === 'fa' ? 'تغییرات فقط برای همین دستگاه ذخیره می‌شود.' : 'Changes are saved for this browser.'}</span>
                        <button type="submit" class="btn btn-primary">${copy.save}</button>
                    </div>
                </form>
            </div>

            <div class="settings-grid">
                <div class="card">
                    <div class="card-header">
                        <div>
                            <h3 class="card-title">Account Information</h3>
                            <p class="card-subtitle">Your signed-in identity</p>
                        </div>
                    </div>
                    <div class="detail-list" id="settings-account-body">
                        <div class="text-center text-muted py-4">
                            <span class="spinner spinner-sm me-2" role="status" aria-hidden="true"></span>Loading account...
                        </div>
                    </div>
                </div>

                <div class="card">
                    <div class="card-header">
                        <div>
                            <h3 class="card-title">Change Password</h3>
                            <p class="card-subtitle">Use at least 6 characters with uppercase, lowercase, a number, and a special character</p>
                        </div>
                    </div>
                    <form id="change-password-form" class="card-body" novalidate>
                        <div class="form-group">
                            <label for="current-password">Current Password <span class="required-star">*</span></label>
                            <input type="password" id="current-password" class="form-control" autocomplete="current-password" placeholder="Enter your current password">
                            <div class="invalid-feedback" id="current-password-error"></div>
                        </div>

                        <div class="form-group">
                            <label for="new-password">New Password <span class="required-star">*</span></label>
                            <input type="password" id="new-password" class="form-control" autocomplete="new-password" placeholder="Enter your new password">
                            <div class="invalid-feedback" id="new-password-error"></div>
                        </div>

                        <div class="form-group">
                            <label for="confirm-password">Confirm New Password <span class="required-star">*</span></label>
                            <input type="password" id="confirm-password" class="form-control" autocomplete="new-password" placeholder="Re-enter your new password">
                            <div class="invalid-feedback" id="confirm-password-error"></div>
                        </div>

                        <div class="d-flex justify-content-end gap-2 mt-3">
                            <button type="reset" class="btn btn-secondary" id="btn-reset-password">Clear</button>
                            <button type="submit" class="btn btn-primary" id="btn-save-password">
                                ${SHIELD_LOCK_ICON} Update Password
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `;
        this.removeGlobalDoctorPhotoCard();
        this.normalizePersianAppearanceLabels();
    },

    removeGlobalDoctorPhotoCard() {
        const grid = this.container.querySelector('.appearance-assets-grid');
        const doctorCard = grid?.querySelector('.appearance-asset-card:nth-child(2)');
        if (doctorCard) doctorCard.remove();
        if (grid) grid.style.gridTemplateColumns = 'minmax(0, 1fr)';

        const subtitle = this.container.querySelector('.appearance-section-heading-assets p');
        if (subtitle) {
            subtitle.textContent = document.documentElement.lang === 'fa'
                ? '\u0644\u0648\u06af\u0648\u06cc \u06a9\u0644\u06cc\u0646\u06cc\u06a9 \u062f\u0631 \u0627\u06cc\u0646 \u0628\u062e\u0634 \u0645\u062f\u06cc\u0631\u06cc\u062a \u0645\u06cc\u200c\u0634\u0648\u062f\u061b \u0639\u06a9\u0633 \u0647\u0631 \u067e\u0632\u0634\u06a9 \u0627\u0632 \u067e\u0631\u0648\u0641\u0627\u06cc\u0644 \u062e\u0648\u062f\u0634 \u062a\u0646\u0638\u06cc\u0645 \u0645\u06cc\u200c\u0634\u0648\u062f.'
                : 'Manage the clinic logo here; each doctor manages their own photo from their profile.';
        }
    },

    normalizePersianAppearanceLabels() {
        if (localStorage.getItem('caprs-language') !== 'fa') return;
        const text = {
            '.page-subtitle': 'اطلاعات حساب و اعتبار ورود خود را مدیریت کنید.',
            '.settings-eyebrow': 'شخصی‌سازی پنل',
            '.appearance-status': 'ذخیره خودکار در این مرورگر',
            '.appearance-section-heading h4': 'ظاهر و چیدمان',
            '.appearance-section-heading p': 'سبک، رنگ و تراکم مناسب کار روزانه را انتخاب کنید.',
            '.appearance-actions-hint': 'تغییرات فقط برای همین دستگاه ذخیره می‌شود.',
            '.settings-grid .card:nth-child(1) .card-title': 'اطلاعات حساب',
            '.settings-grid .card:nth-child(1) .card-subtitle': 'هویت حساب واردشده شما',
            '.settings-grid .card:nth-child(2) .card-title': 'تغییر رمز عبور',
            '.settings-grid .card:nth-child(2) .card-subtitle': 'حداقل ۶ کاراکتر شامل حروف بزرگ، حروف کوچک، عدد و نویسه ویژه وارد کنید.'
        };
        Object.entries(text).forEach(([selector, value]) => {
            const element = this.container.querySelector(selector);
            if (!element) return;
            if (selector === '.appearance-status') {
                element.innerHTML = '<span class="appearance-status-dot"></span>' + value;
            } else {
                element.textContent = value;
            }
        });
        const assetText = [
            ['.appearance-section-heading-assets h4', 'هویت بصری کلینیک'],
            ['.appearance-section-heading-assets p', 'لوگو و تصویر پزشک را برای استفاده در پنل آماده کنید.'],
            ['.appearance-asset-card:nth-child(1) h5', 'لوگوی کلینیک'],
            ['.appearance-asset-card:nth-child(1) p', 'فرمت PNG با پس‌زمینه سفید، حداکثر ۲ مگابایت'],
            ['.appearance-asset-card:nth-child(1) label', 'انتخاب لوگو'],
            ['.appearance-asset-card:nth-child(2) h5', 'تصویر پزشک'],
            ['.appearance-asset-card:nth-child(2) p', 'JPG یا PNG، تصویر مربعی پیشنهاد می‌شود'],
            ['.appearance-asset-card:nth-child(2) label', 'انتخاب تصویر'],
            ['#doctor-photo-placeholder', 'تصویر پزشک']
        ];
        assetText.forEach(([selector, value]) => {
            const element = this.container.querySelector(selector);
            if (element) element.textContent = value;
        });
        const fields = [
            ['#current-password', 'رمز عبور فعلی را وارد کنید'],
            ['#new-password', 'رمز عبور جدید را وارد کنید'],
            ['#confirm-password', 'رمز عبور جدید را دوباره وارد کنید']
        ];
        fields.forEach(([selector, placeholder]) => {
            const element = this.container.querySelector(selector);
            if (element) element.placeholder = placeholder;
        });
        const confirmLabel = this.container.querySelector('label[for="confirm-password"]');
        if (confirmLabel) confirmLabel.innerHTML = 'تأیید رمز عبور جدید <span class="required-star">*</span>';
        const clearButton = this.container.querySelector('#btn-reset-password');
        if (clearButton) clearButton.textContent = 'پاک کردن';
        const savePasswordButton = this.container.querySelector('#btn-save-password');
        if (savePasswordButton) savePasswordButton.innerHTML = SHIELD_LOCK_ICON + ' به‌روزرسانی رمز عبور';
    },

    appearanceSelect(id, label, hint, value, options) {
        return `
            <div class="appearance-field">
                <div><label for="${id}">${label}</label><small>${hint}</small></div>
                <select id="${id}" class="form-control">${options.map(([option, text]) => `<option value="${option}" ${option === value ? 'selected' : ''}>${text}</option>`).join('')}</select>
            </div>
        `;
    },

    assetUploadCards() {
        const assets = readAssets();
        const fa = document.documentElement.lang === 'fa';
        return `
            <div class="appearance-section-heading appearance-section-heading-assets">
                <span class="appearance-section-icon">⌁</span>
                <div><h4>${fa ? 'هویت بصری کلینیک' : 'Clinic identity'}</h4><p>${fa ? 'لوگو و تصویر دکتر را برای استفاده در پنل آماده کنید.' : 'Prepare the clinic logo and doctor image for the workspace.'}</p></div>
            </div>
            <div class="appearance-assets-grid">
                <div class="appearance-asset-card">
                    <div class="appearance-asset-preview appearance-logo-preview"><img id="clinic-logo-preview" src="${assets.clinicLogo}" alt="${fa ? 'پیش‌نمایش لوگوی کلینیک' : 'Clinic logo preview'}"></div>
                    <div class="appearance-asset-copy"><h5>${fa ? 'لوگوی کلینیک' : 'Clinic logo'}</h5><p>${fa ? 'فرمت PNG با پس‌زمینه سفید، حداکثر ۲ مگابایت' : 'PNG with white background, up to 2 MB'}</p><label class="btn btn-secondary btn-sm" for="clinic-logo-input">${fa ? 'انتخاب لوگو' : 'Choose logo'}</label><input id="clinic-logo-input" class="visually-hidden" type="file" accept="image/png"></div>
                </div>
                <div class="appearance-asset-card">
                    <div class="appearance-asset-preview appearance-doctor-preview"><img id="doctor-photo-preview" src="${assets.doctorPhoto || ''}" alt="${fa ? 'پیش‌نمایش تصویر دکتر' : 'Doctor photo preview'}" ${assets.doctorPhoto ? '' : 'hidden'}><span id="doctor-photo-placeholder">${fa ? 'تصویر دکتر' : 'Doctor photo'}</span></div>
                    <div class="appearance-asset-copy"><h5>${fa ? 'تصویر دکتر' : 'Doctor photo'}</h5><p>${fa ? 'JPG یا PNG، تصویر مربعی پیشنهادی' : 'JPG or PNG, square image recommended'}</p><label class="btn btn-secondary btn-sm" for="doctor-photo-input">${fa ? 'انتخاب تصویر' : 'Choose photo'}</label><input id="doctor-photo-input" class="visually-hidden" type="file" accept="image/png,image/jpeg,image/webp"></div>
                </div>
            </div>
        `;
    },

    attachEventListeners() {
        const appearanceForm = this.container.querySelector('#appearance-form');
        appearanceForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            const appearance = {
                theme: this.container.querySelector('#appearance-theme').value,
                mode: this.container.querySelector('#appearance-mode').value,
                accent: this.container.querySelector('#appearance-accent').value,
                density: this.container.querySelector('#appearance-density').value,
                radius: this.container.querySelector('#appearance-radius').value
            };
            localStorage.setItem(APPEARANCE_KEY, JSON.stringify(appearance));
            localStorage.setItem('caprs-mode', appearance.mode);
            applyAppearance(appearance);
            showToast(cleanAppearanceCopy().saved, 'success');
        });

        this.bindAssetInput('clinic-logo-input', 'clinicLogo', 'clinic-logo-preview');

        const form = this.container.querySelector('#change-password-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.savePassword();
        });
        const resetBtn = this.container.querySelector('#btn-reset-password');
        if (resetBtn) {
            resetBtn.addEventListener('click', (e) => {
                const hasInput = Array.from(form.querySelectorAll('input')).some(inp => inp.value.length > 0);
                if (hasInput) {
                    e.preventDefault();
                    confirmAction({
                        title: 'Discard Unsaved Changes?',
                        message: 'Are you sure you want to clear the password fields?',
                        btnText: 'Clear Form',
                        btnClass: 'btn btn-danger',
                        cancelBtnText: 'Keep Editing',
                        onConfirm: () => {
                            form.reset();
                            this.clearErrors();
                        }
                    });
                } else {
                    this.clearErrors();
                }
            });
        }
    },

    bindAssetInput(inputId, assetKey, previewId) {
        const input = this.container.querySelector(`#${inputId}`);
        const preview = this.container.querySelector(`#${previewId}`);
        if (!input || !preview) return;
        input.addEventListener('change', () => {
            const file = input.files?.[0];
            if (!file) return;
            const isLogo = assetKey === 'clinicLogo';
            const maxBytes = 2 * 1024 * 1024;
            if (file.size > maxBytes) {
                showToast(document.documentElement.lang === 'fa' ? 'حجم تصویر باید کمتر از ۲ مگابایت باشد.' : 'Image must be smaller than 2 MB.', 'danger');
                input.value = '';
                return;
            }
            if (isLogo && file.type !== 'image/png') {
                showToast(document.documentElement.lang === 'fa' ? 'لوگوی کلینیک باید با فرمت PNG باشد.' : 'The clinic logo must be a PNG file.', 'danger');
                input.value = '';
                return;
            }
            const reader = new FileReader();
            reader.onload = () => {
                const dataUrl = String(reader.result);
                persistAsset(assetKey, dataUrl);
                preview.src = dataUrl;
                preview.hidden = false;
                const placeholder = this.container.querySelector('#doctor-photo-placeholder');
                if (assetKey === 'doctorPhoto' && placeholder) placeholder.hidden = true;
                if (assetKey === 'clinicLogo') document.querySelectorAll('.sidebar-logo').forEach(img => { img.src = dataUrl; });
                showToast(document.documentElement.lang === 'fa' ? 'تصویر با موفقیت ذخیره شد.' : 'Image saved successfully.', 'success');
            };
            reader.readAsDataURL(file);
        });
    },

    async loadAccount() {
        const body = this.container.querySelector('#settings-account-body');
        try {
            const res = await api.get('api/auth_controller.php', { action: 'me' });
            if (!res.success) throw new Error(res.message);
            this.user = res.data.user;
            body.innerHTML = this.accountRows(this.user);
        } catch (err) {
            body.innerHTML = `
                <div class="alert alert-danger mb-0">
                    Unable to load your account information right now.
                </div>
            `;
        }
    },

    accountRows(user) {
        const rows = [
            ['Full Name', user.full_name || '\u2014'],
            ['Username', user.username || '\u2014'],
            ['Role', user.role_name || '\u2014'],
            ['Account ID', `#${user.user_id ?? '\u2014'}`]
        ];

        return rows.map(([label, value]) => `
            <div class="detail-row">
                <span class="detail-label">${escapeHtml(label)}</span>
                <span class="detail-value">${escapeHtml(String(value))}</span>
            </div>
        `).join('');
    },

    clearErrors() {
        this.container.querySelectorAll('.form-control').forEach(el => el.classList.remove('is-invalid'));
        this.container.querySelectorAll('.invalid-feedback').forEach(el => el.textContent = '');
    },

    showFieldError(fieldId, message) {
        const input = this.container.querySelector(`#${fieldId}`);
        const feedback = this.container.querySelector(`#${fieldId}-error`);
        if (input) input.classList.add('is-invalid');
        if (feedback) feedback.textContent = message;
    },

    async savePassword() {
        this.clearErrors();

        const currentPassword = this.container.querySelector('#current-password').value;
        const newPassword = this.container.querySelector('#new-password').value;
        const confirmPassword = this.container.querySelector('#confirm-password').value;

        let valid = true;

        if (!currentPassword) {
            this.showFieldError('current-password', 'Your current password is required.');
            valid = false;
        }

        if (!newPassword) {
            this.showFieldError('new-password', 'A new password is required.');
            valid = false;
        } else if (!PASSWORD_RULE.test(newPassword)) {
            this.showFieldError('new-password', 'Must be 6+ characters with uppercase, lowercase, number, and special character.');
            valid = false;
        } else if (newPassword === currentPassword) {
            this.showFieldError('new-password', 'The new password must be different from the current password.');
            valid = false;
        }

        if (!confirmPassword) {
            this.showFieldError('confirm-password', 'Please confirm your new password.');
            valid = false;
        } else if (newPassword !== confirmPassword) {
            this.showFieldError('confirm-password', 'Passwords do not match.');
            valid = false;
        }

        if (!valid) return;

        confirmAction({
            title: 'Confirm Password Update',
            message: 'Are you sure you want to update your account password?',
            btnText: 'Update Password',
            btnClass: 'btn btn-primary',
            cancelBtnText: 'Keep Editing',
            onConfirm: async () => {
                const saveBtn = this.container.querySelector('#btn-save-password');
                saveBtn.disabled = true;

                try {
                    const res = await api.post('api/auth_controller.php?action=change_password', {
                        current_password: currentPassword,
                        new_password: newPassword,
                        confirm_password: confirmPassword
                    });

                    if (!res.success) throw new Error(res.message);

                    showToast(res.message || 'Password updated successfully.', 'success');
                    this.container.querySelector('#change-password-form').reset();
                    this.clearErrors();
                } catch (err) {
                    const data = err.response?.data;
                    if (data?.errors) {
                        for (const [field, message] of Object.entries(data.errors)) {
                            this.showFieldError(field.replace(/_/g, '-'), message);
                        }
                    }
                    showToast(data?.message || err.message, 'danger');
                } finally {
                    saveBtn.disabled = false;
                }
            }
        });
    }
};
