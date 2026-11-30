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
    'Manage Specialties': 'مدیریت تخصص‌ها', 'Manage clinic departments and medical specialties': 'مدیریت بخش‌ها و تخصص‌های پزشکی درمانگاه',
    'Add New Specialty': 'افزودن تخصص جدید', 'Search specialty by name...': 'جست‌وجوی تخصص بر اساس نام...', 'Active': 'فعال',
    'Archived': 'بایگانی‌شده', 'All Statuses': 'همه وضعیت‌ها', 'Rows:': 'تعداد ردیف:', 'Specialty Name': 'نام تخصص',
    'Actions': 'عملیات', 'Loading specialties...': 'در حال بارگذاری تخصص‌ها...', 'No specialties found': 'تخصصی پیدا نشد',
    'Try modifying your search or filter settings.': 'عبارت جست‌وجو یا فیلترها را تغییر دهید.', 'Archive Specialty': 'بایگانی تخصص',
    'View Details': 'مشاهده جزئیات', 'Edit Record': 'ویرایش رکورد', 'Specialty Details': 'جزئیات تخصص', 'Close': 'بستن',
    'Save Specialty': 'ذخیره تخصص', 'e.g. Cardiology': 'مثلاً قلب و عروق', 'Manage Users': 'مدیریت کاربران',
    'Manage clinic user accounts (Doctors and Receptionists).': 'مدیریت حساب کاربران درمانگاه (پزشکان و پذیرش).',
    'Add New User': 'افزودن کاربر جدید', 'Search by name or username...': 'جست‌وجو بر اساس نام یا نام کاربری...',
    'All Roles': 'همه نقش‌ها', 'Doctor': 'پزشک', 'Receptionist': 'پذیرش', 'Full Name': 'نام کامل', 'Role': 'نقش',
    'Loading users...': 'در حال بارگذاری کاربران...', 'Manage Patients': 'مدیریت بیماران',
    'Patient directory and account governance': 'فهرست بیماران و مدیریت حساب‌ها', 'Search by name, contact, address...': 'جست‌وجو بر اساس نام، تماس یا نشانی...',
    'All Genders': 'همه جنسیت‌ها', 'Male': 'مرد', 'Female': 'زن', 'Other': 'سایر', 'Unknown': 'نامشخص',
    'Patient Name': 'نام بیمار', 'Date of Birth': 'تاریخ تولد', 'Contact No': 'شماره تماس', 'Loading patients...': 'در حال بارگذاری بیماران...',
    'Manage Doctors': 'مدیریت پزشکان', 'Manage Services': 'مدیریت خدمات', 'Manage Medications': 'مدیریت داروها',
    'Loading...': 'در حال بارگذاری...', 'Save': 'ذخیره', 'Update': 'به‌روزرسانی', 'Delete': 'حذف', 'Archive': 'بایگانی',
    'Restore': 'بازیابی', 'Search...': 'جست‌وجو...', 'Select Gender': 'انتخاب جنسیت', 'Select Role': 'انتخاب نقش',
    'First Name': 'نام', 'Last Name': 'نام خانوادگی', 'Middle Initial': 'حرف اول نام میانی', '(Optional)': '(اختیاری)',
    'Specify Gender': 'تعیین جنسیت', 'Please specify your gender': 'لطفاً جنسیت را مشخص کنید', 'Clinical Specialties': 'تخصص‌های بالینی',
    'Hold Ctrl (Windows) or Cmd (Mac) to select more than one specialty.': 'برای انتخاب چند تخصص، Ctrl در ویندوز یا Cmd در مک را نگه دارید.',
    'No users found': 'کاربری پیدا نشد', 'No patients found': 'بیماری پیدا نشد', 'No doctors found': 'پزشکی پیدا نشد',
    'Failed to load specialties:': 'بارگذاری تخصص‌ها ناموفق بود:', 'Failed to load patients:': 'بارگذاری بیماران ناموفق بود:',
    'Failed to load users:': 'بارگذاری کاربران ناموفق بود:', 'Are you sure?': 'آیا مطمئن هستید؟',
    'Discard Changes?': 'تغییرات کنار گذاشته شود؟', 'Unsaved changes will be lost.': 'تغییرات ذخیره‌نشده از بین می‌روند.',
    'Yes, discard changes': 'بله، تغییرات را کنار بگذار', 'No, keep editing': 'خیر، به ویرایش ادامه بده',
    'Status': 'وضعیت', 'Showing': 'نمایش', 'to': 'تا', 'of': 'از', 'specialties': 'تخصص', 'patients': 'بیمار', 'users': 'کاربر', 'doctors': 'پزشک',
    'Previous': 'قبلی', 'Next': 'بعدی', 'Page': 'صفحه', 'No records': 'بدون رکورد', 'No records found': 'رکوردی پیدا نشد',
    'Book / Manage Appointments': 'ثبت / مدیریت نوبت‌ها', 'Book a new appointment or adjust your search and filters.': 'نوبت جدید ثبت کنید یا جست‌وجو و فیلترها را تغییر دهید.',
    'Book patient visits and record triage vital signs at the front desk.': 'ثبت ویزیت بیماران و علائم حیاتی در پذیرش.', 'Appointment Date': 'تاریخ نوبت', 'Appointment Time': 'ساعت نوبت',
    'Appointment No.': 'شماره نوبت', 'Appointment Details': 'جزئیات نوبت', 'Appointment Scheduled': 'نوبت ثبت شد', 'Scheduled': 'زمان‌بندی‌شده',
    'Confirmed': 'تأییدشده', 'Completed': 'تکمیل‌شده', 'Cancelled': 'لغوشده', 'No Show': 'عدم مراجعه', 'Awaiting Confirmation': 'در انتظار تأیید',
    'Start Consult': 'شروع ویزیت', 'View Encounter': 'مشاهده ویزیت', 'Cancel Appointment': 'لغو نوبت', 'Reschedule': 'تغییر زمان',
    'Doctor Dashboard': 'داشبورد پزشک', 'Receptionist Dashboard': 'داشبورد پذیرش', 'View Patient Record': 'مشاهده پرونده بیمار',
    'Medical History': 'سوابق پزشکی', 'Consultation': 'ویزیت', 'Consultations': 'ویزیت‌ها', 'Diagnosis': 'تشخیص', 'Diagnoses': 'تشخیص‌ها',
    'Prescription': 'نسخه', 'Prescriptions': 'نسخه‌ها', 'Medication': 'دارو', 'Medications': 'داروها', 'Add Medication': 'افزودن دارو',
    'Add Diagnosis': 'افزودن تشخیص', 'Add Lab Request': 'افزودن درخواست آزمایش', 'Lab Requests': 'درخواست‌های آزمایش',
    'Blood Pressure': 'فشار خون', 'Temperature': 'دمای بدن', 'Heart Rate': 'ضربان قلب', 'Oxygen Saturation': 'اشباع اکسیژن', 'Weight': 'وزن',
    'Chief Complaint': 'شکایت اصلی', 'Assessment': 'ارزیابی', 'Plan': 'برنامه درمان', 'Clinical Notes': 'یادداشت‌های بالینی',
    'Add New Service': 'افزودن خدمت جدید', 'Service Name': 'نام خدمت', 'Add New Medication': 'افزودن داروی جدید', 'Medication Name': 'نام دارو', 'Dosage': 'دوز',
    'Archived Records': 'رکوردهای بایگانی‌شده', 'Restore Record': 'بازیابی رکورد', 'Permanent Delete': 'حذف دائمی', 'Audit Trail': 'ردیابی رویدادها',
    'All Actions': 'همه عملیات', 'All Dates': 'همه تاریخ‌ها', 'Account Settings': 'تنظیمات حساب', 'Account Details': 'جزئیات حساب',
    'Account Information': 'اطلاعات حساب', 'Change Password': 'تغییر رمز عبور', 'Current Password': 'رمز عبور فعلی', 'New Password': 'رمز عبور جدید',
    'Confirm Password': 'تأیید رمز عبور', 'Profile': 'پروفایل', 'Save Changes': 'ذخیره تغییرات', 'Discard Changes': 'لغو تغییرات',
    'Success': 'موفق', 'Error': 'خطا', 'Notice': 'توجه', 'Warning': 'هشدار', 'An unexpected error occurred.': 'خطای غیرمنتظره‌ای رخ داد.',
    'An error occurred while saving.': 'هنگام ذخیره‌سازی خطایی رخ داد.', 'Loading data...': 'در حال بارگذاری اطلاعات...', 'Saved successfully.': 'با موفقیت ذخیره شد.',
    'Created successfully.': 'با موفقیت ایجاد شد.', 'Updated successfully.': 'با موفقیت به‌روزرسانی شد.', 'Deleted successfully.': 'با موفقیت حذف شد.',
    /* Seeded clinical lookup values */
    'Cardiology': 'قلب و عروق', 'Pediatrics': 'کودکان', 'General Surgery': 'جراحی عمومی',
    'Dermatology': 'پوست و مو', 'Orthopedics': 'ارتوپدی', 'Neurology': 'مغز و اعصاب',
    'Internal Medicine': 'طب داخلی',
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
const valueOriginals = new WeakMap();

function applyInputValues(fa) {
    document.querySelectorAll('input, textarea').forEach((el) => {
        if (el.type === 'hidden' || el.type === 'password') return;
        const explicitOriginal = el.getAttribute('data-i18n-value');
        const rememberedOriginal = valueOriginals.get(el);
        const current = el.value || '';
        const original = explicitOriginal || rememberedOriginal || current;
        if (!original) return;

        valueOriginals.set(el, original);
        el.setAttribute('data-i18n-value', original);
        const translated = translations[original];
        if (current === original || current === translated || current === '') {
            el.value = fa && translated ? translated : original;
        }
    });
}

window.caprsI18n = {
    translate(value) {
        return translations[value] || value;
    },
    originalValue(element) {
        const original = element?.getAttribute('data-i18n-value');
        const translated = original ? translations[original] : undefined;
        return original && element.value.trim() === translated ? original : element.value;
    },
    refresh: () => applyLanguage()
};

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
        if (translations[original] && (current === original || current === translations[original])) {
            node.nodeValue = node.nodeValue.replace(current, fa ? translations[original] : original);
        }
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
    applyInputValues(fa);
    const date = document.querySelector('.topbar-date');
    if (date?.firstChild) date.firstChild.nodeValue = fa ? 'امروز ' : 'Today is ';
    const button = document.getElementById('language-toggle');
    if (button) {
        const label = fa ? 'English' : 'فارسی';
        if (button.textContent !== label) button.textContent = label;
        button.title = fa ? 'تغییر زبان به انگلیسی' : 'Switch language to Persian';
        button.setAttribute('aria-label', button.title);
    }
}

function boot() {
    if (!document.getElementById('language-toggle')) {
        const button = document.createElement('button');
        button.id = 'language-toggle'; button.type = 'button'; button.className = 'language-toggle';
        button.addEventListener('click', () => { localStorage.setItem(storageKey, language() === 'fa' ? 'en' : 'fa'); applyLanguage(); });
        const languageHost = document.querySelector('.topbar-meta') || document.body;
        languageHost.appendChild(button);
    }
    applyLanguage();
    let pending = false;
    const observer = new MutationObserver(() => {
        if (pending) return;
        pending = true;
        queueMicrotask(() => { pending = false; applyLanguage(); });
    });
    observer.observe(document.body, { childList: true, subtree: true });
}
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', boot) : boot();
