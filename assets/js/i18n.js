/* Lightweight bilingual UI support for CAPRS. */
const translations = {
    'Healing for Everyone': 'سلامتی برای همه', 'CPRMS Admin Panel': 'پنل مدیریت CPRMS',
    'CPRMS Doctor Portal': 'پرتال پزشک CPRMS', 'CPRMS Receptionist Portal': 'پرتال پذیرش CPRMS',
    'Overview': 'نمای کلی', 'Dashboard': 'داشبورد', 'Master Files': 'اطلاعات پایه',
    'Manage Users': 'مدیریت کاربران', 'Manage Patients': 'مدیریت بیماران', 'Manage Doctors': 'مدیریت پزشکان',
    'Manage Specialties': 'مدیریت تخصص‌ها', 'Manage Services': 'مدیریت خدمات', 'Manage Medications': 'مدیریت داروها',
    'System': 'سیستم', 'Manage Archive': 'مدیریت بایگانی', 'Audit Logs': 'گزارش رویدادها',
    'Clinical': 'بالینی', 'Front Desk': 'پذیرش', 'Appointments': 'نوبت‌ها', 'Patient Records': 'پرونده‌های بیماران',
    'System Online · Secure Session': 'سیستم آنلاین · نشست امن', 'System Online': 'سیستم آنلاین',
    'Administrator': 'مدیر', 'Account menu': 'منوی حساب', 'Refresh': 'به‌روزرسانی',
    'Clinic Overview': 'نمای کلی درمانگاه', 'A live snapshot of clinic master file records and recent patient registrations.': 'نمای زنده‌ای از اطلاعات پایه درمانگاه و ثبت‌نام‌های اخیر بیماران.',
    'Registered Patients': 'بیماران ثبت‌شده', 'Active Doctors': 'پزشکان فعال', 'Staff Accounts': 'حساب‌های کارکنان',
    'Medical Specialties': 'تخصص‌های پزشکی', 'Service Catalog': 'فهرست خدمات',
    'Recent Patient Registrations': 'ثبت‌نام‌های اخیر بیماران', 'Latest five patients added to the system': 'آخرین پنج بیمار اضافه‌شده به سیستم',
    'View All Patients': 'مشاهده همه بیماران', 'Patient': 'بیمار', 'Gender': 'جنسیت', 'Contact No.': 'شماره تماس', 'Registered': 'تاریخ ثبت',
    'No patient records yet': 'هنوز پرونده‌ای ثبت نشده است', 'Newly registered patients will appear here.': 'بیماران جدید ثبت‌شده اینجا نمایش داده می‌شوند.',
    'Quick Actions': 'عملیات سریع', 'Jump straight to common tasks': 'دسترسی سریع به کارهای رایج',
    'Register or manage patients': 'ثبت یا مدیریت بیماران', 'Create staff accounts': 'ایجاد حساب کارکنان',
    'Maintain doctor profiles': 'مدیریت پروفایل پزشکان', 'Manage service catalog': 'مدیریت فهرست خدمات', 'Review archived records': 'بررسی سوابق بایگانی‌شده',
    'Welcome back': 'خوش آمدید', 'Sign in with your username and password': 'با نام کاربری و رمز عبور وارد شوید',
    'Care for patients, not paperwork.': 'مراقبت از بیمار، نه کاغذبازی.',
    'One secure workspace for patient records, appointments, and consultations across every department.': 'یک فضای امن برای پرونده بیماران، نوبت‌ها و ویزیت‌های همه بخش‌ها.',
    'Role-based access for Admin, Doctors, and Front Desk': 'دسترسی نقش‌محور برای مدیر، پزشکان و پذیرش',
    'Appointment scheduling with triage vitals capture': 'زمان‌بندی نوبت همراه با ثبت علائم حیاتی',
    'Consultations, prescriptions, and lab requests in one place': 'ویزیت، نسخه و درخواست آزمایش در یک مکان',
    'You\'re already signed in': 'شما از قبل وارد شده‌اید', 'Continue to Dashboard': 'ادامه به داشبورد',
    'Sign out & use another account': 'خروج و ورود با حساب دیگر', 'Username': 'نام کاربری', 'Password': 'رمز عبور',
    'Enter your username': 'نام کاربری را وارد کنید', 'Enter your password': 'رمز عبور را وارد کنید',
    'Show password': 'نمایش رمز عبور', 'Hide password': 'پنهان کردن رمز عبور', 'Sign In': 'ورود',
    'Authenticating...': 'در حال احراز هویت...', 'Confirm Action': 'تأیید عملیات', 'Cancel': 'لغو',
    'Confirm': 'تأیید', 'My Profile': 'پروفایل من', 'Settings': 'تنظیمات', 'Sign Out': 'خروج',
    'Protected by session security and CSRF protection.': 'محافظت‌شده با امنیت نشست و CSRF.'
};
const storageKey = 'caprs-language';
const language = () => localStorage.getItem(storageKey) || 'en';
const text = (value) => value.replace(/\s+/g, ' ').trim();
const textOriginals = new WeakMap();

function applyLanguage() {
    const fa = language() === 'fa';
    document.documentElement.lang = fa ? 'fa' : 'en';
    document.documentElement.dir = fa ? 'rtl' : 'ltr';
    document.body.classList.toggle('is-persian', fa);
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
        const node = walker.currentNode;
        const current = text(node.nodeValue || '');
        if (!current || node.parentElement?.closest('[data-i18n-skip]')) continue;
        const original = textOriginals.get(node) || current;
        textOriginals.set(node, original);
        if (translations[original]) node.nodeValue = node.nodeValue.replace(current, fa ? translations[original] : original);
    }
    document.querySelectorAll('[placeholder], [title], [aria-label]').forEach((el) => {
        for (const attr of ['placeholder', 'title', 'aria-label']) {
            const value = el.getAttribute(attr); if (!value) continue;
            const key = `data-i18n-${attr}`;
            const original = el.getAttribute(key) || value;
            el.setAttribute(key, original);
            el.setAttribute(attr, fa ? (translations[original] || original) : original);
        }
    });
    const date = document.querySelector('.topbar-date');
    if (date?.firstChild) date.firstChild.nodeValue = fa ? 'امروز ' : 'Today is ';
    const button = document.getElementById('language-toggle');
    if (button) button.textContent = fa ? 'English' : 'فارسی';
}

function boot() {
    if (!document.getElementById('language-toggle')) {
        const button = document.createElement('button');
        button.id = 'language-toggle'; button.type = 'button'; button.className = 'language-toggle';
        button.addEventListener('click', () => { localStorage.setItem(storageKey, language() === 'fa' ? 'en' : 'fa'); applyLanguage(); });
        document.body.appendChild(button);
    }
    applyLanguage();
}
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', boot) : boot();
