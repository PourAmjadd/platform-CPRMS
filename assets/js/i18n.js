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
Object.assign(translations, {
    'Add New Doctor': '\u0627\u0641\u0632\u0648\u062f\u0646 \u067e\u0632\u0634\u06a9 \u062c\u062f\u06cc\u062f',
    'Edit Doctor': '\u0648\u06cc\u0631\u0627\u06cc\u0634 \u067e\u0632\u0634\u06a9',
    'Doctor Details': '\u062c\u0632\u0626\u06cc\u0627\u062a \u067e\u0632\u0634\u06a9',
    'Doctor Profile Photo': '\u062a\u0635\u0648\u06cc\u0631 \u067e\u0631\u0648\u0641\u0627\u06cc\u0644 \u067e\u0632\u0634\u06a9',
    'Choose a PNG, JPG, or WebP image up to 2 MB.': '\u0644\u0637\u0641\u0627\u064b \u062a\u0635\u0648\u06cc\u0631 PNG\u060c JPG \u06cc\u0627 WebP \u062a\u0627 \u062d\u062f\u0627\u06a9\u062b\u0631 ۲ \u0645\u06af\u0627\u0628\u0627\u06cc\u062a \u0627\u0646\u062a\u062e\u0627\u0628 \u06a9\u0646\u06cc\u062f.',
    'Loading doctors...': '\u062f\u0631 \u062d\u0627\u0644 \u0628\u0627\u0631\u06af\u0630\u0627\u0631\u06cc \u067e\u0632\u0634\u06a9\u0627\u0646...',
    'No doctors found': '\u067e\u0632\u0634\u06a9\u06cc \u067e\u06cc\u062f\u0627 \u0646\u0634\u062f',
    'Save Doctor': '\u0630\u062e\u06cc\u0631\u0647 \u067e\u0632\u0634\u06a9',
    'Manage doctor profiles and clinical specialties.': '\u0645\u062f\u06cc\u0631\u06cc\u062a \u067e\u0631\u0648\u0641\u0627\u06cc\u0644 \u067e\u0632\u0634\u06a9\u0627\u0646 \u0648 \u062a\u062e\u0635\u0635\u200c\u0647\u0627\u06cc \u0628\u0627\u0644\u06cc\u0646\u06cc.',
    'Search doctor by name, specialty...': '\u062c\u0633\u062a\u200c\u0648\u062c\u0648\u06cc \u067e\u0632\u0634\u06a9 \u0628\u0631 \u0627\u0633\u0627\u0633 \u0646\u0627\u0645 \u0648 \u062a\u062e\u0635\u0635...',
    'Loading patients...': '\u062f\u0631 \u062d\u0627\u0644 \u0628\u0627\u0631\u06af\u0630\u0627\u0631\u06cc \u0628\u06cc\u0645\u0627\u0631\u0627\u0646...',
    'No patients found': '\u0628\u06cc\u0645\u0627\u0631\u06cc \u067e\u06cc\u062f\u0627 \u0646\u0634\u062f',
    'Save Changes': '\u0630\u062e\u06cc\u0631\u0647 \u062a\u063a\u06cc\u06cc\u0631\u0627\u062a',
    'Saving...': '\u062f\u0631 \u062d\u0627\u0644 \u0630\u062e\u06cc\u0631\u0647...',
    'Failed to load data.': '\u0628\u0627\u0631\u06af\u0630\u0627\u0631\u06cc \u0627\u0637\u0644\u0627\u0639\u0627\u062a \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062f.',
    'Failed to load doctors:': '\u0628\u0627\u0631\u06af\u0630\u0627\u0631\u06cc \u067e\u0632\u0634\u06a9\u0627\u0646 \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062f:',
    'Active Duty': '\u0634\u06cc\u0641\u062a \u0641\u0639\u0627\u0644',
    'Off Duty': '\u063a\u06cc\u0631\u0641\u0639\u0627\u0644',
    'Save Schedule': '\u0630\u062e\u06cc\u0631\u0647 \u0628\u0631\u0646\u0627\u0645\u0647',
    'Saving schedule...': '\u062f\u0631 \u062d\u0627\u0644 \u0630\u062e\u06cc\u0631\u0647 \u0628\u0631\u0646\u0627\u0645\u0647...',
    'Cancel': '\u0644\u063a\u0648',
    'Keep Editing': '\u0627\u062f\u0627\u0645\u0647 \u0648\u06cc\u0631\u0627\u06cc\u0634',
    'Confirm': '\u062a\u0623\u06cc\u06cc\u062f',
    'Close': '\u0628\u0633\u062a\u0646'
    , 'Add New Patient': '\u0627\u0641\u0632\u0648\u062f\u0646 \u0628\u06cc\u0645\u0627\u0631 \u062c\u062f\u06cc\u062f'
    , 'Edit Patient': '\u0648\u06cc\u0631\u0627\u06cc\u0634 \u0628\u06cc\u0645\u0627\u0631'
    , 'Save Patient': '\u0630\u062e\u06cc\u0631\u0647 \u0628\u06cc\u0645\u0627\u0631'
    , 'Search by name, contact, address...': '\u062c\u0633\u062a\u200c\u0648\u062c\u0648 \u0628\u0631 \u0627\u0633\u0627\u0633 \u0646\u0627\u0645\u060c \u062a\u0645\u0627\u0633 \u0648 \u0646\u0634\u0627\u0646\u06cc...'
    , 'Try modifying your search or filter settings.': '\u062c\u0633\u062a\u200c\u0648\u062c\u0648 \u06cc\u0627 \u0641\u06cc\u0644\u062a\u0631 \u0631\u0627 \u062a\u063a\u06cc\u06cc\u0631 \u062f\u0647\u06cc\u062f.'
    , 'Loading patient record...': '\u062f\u0631 \u062d\u0627\u0644 \u0628\u0627\u0631\u06af\u0630\u0627\u0631\u06cc \u067e\u0631\u0648\u0646\u062f\u0647 \u0628\u06cc\u0645\u0627\u0631...'
    , 'Failed to load patient record.': 'بارگذاری پرونده بیمار ناموفق بود.'
    , 'Appointments': '\u0646\u0648\u0628\u062a\u200c\u0647\u0627'
    , 'Schedule Appointment': '\u062b\u0628\u062a \u0646\u0648\u0628\u062a'
    , 'Search patient, doctor, complaint...': 'جست‌وجوی بیمار، پزشک، شکایت...'
    , 'Select Patient': 'انتخاب بیمار'
    , 'Select Doctor': '\u0627\u0646\u062a\u062e\u0627\u0628 \u067e\u0632\u0634\u06a9'
    , 'Reason for the visit': 'دلیل مراجعه'
    , 'Upcoming': '\u0622\u06cc\u0646\u062f\u0647'
    , 'No appointments scheduled.': 'هیچ نوبتی ثبت نشده است.'
    , 'Register & Select': 'ثبت و انتخاب'
    , 'Back to Appointment': 'بازگشت به نوبت'
    , 'No matching patients.': 'بیمار مطابقی پیدا نشد.'
    , 'No doctors available': '\u067e\u0632\u0634\u06a9\u06cc \u062f\u0631 \u062f\u0633\u062a\u0631\u0633 \u0646\u06cc\u0633\u062a'
    , 'Duty Schedule': '\u0628\u0631\0646\u0627\u0645\u0647 \u0634\06cc\u0641\u062a'
    , 'General Medicine': '\u067e\u0632\u0634\u06a9\u06cc \u0639\u0645\u0648\u0645\u06cc'
    , 'Upcoming': '\u0622\u06cc\u0646\u062f\0647'
});
Object.assign(translations, {
    'Loading appointments...': 'در حال بارگذاری نوبت‌ها...',
    'Failed to load appointments.': 'بارگذاری نوبت‌ها ناموفق بود.',
    'Schedule Appointment': 'ثبت نوبت',
    'Select Doctor': 'انتخاب پزشک',
    'Upcoming': 'آینده',
    'No doctors available': 'پزشکی در دسترس نیست',
    'Duty Schedule': 'برنامه شیفت',
    'Register & Select': 'ثبت و انتخاب',
    'Back to Appointment': 'بازگشت به نوبت',
    'No matching patients.': 'بیمار مطابقی پیدا نشد.',
    'Save Patient': 'ذخیره بیمار',
    'Add New Patient': 'افزودن بیمار جدید',
    'Edit Patient': 'ویرایش بیمار',
    'Search by name, contact, address...': 'جست‌وجو بر اساس نام، تماس یا نشانی...'
});
Object.assign(translations, {
    'Search patient, doctor, complaint...': 'جستجوی بیمار، پزشک، علت مراجعه...',
    'Search patient or chief complaint...': 'جستجوی بیمار یا شکایت اصلی...',
    'Refresh Appointments': 'تازه‌سازی نوبت‌ها',
    'Open Calendar': 'باز کردن تقویم',
    'Open Time Picker': 'باز کردن انتخابگر زمان',
    'Reason for the visit (e.g. persistent cough and fever)': 'علت مراجعه (مثلاً سرفه و تب مداوم)',
    'e.g. Penicillin (anaphylaxis), Sulfa drugs, Peanuts, or leave blank': 'مثلاً پنی‌سیلین (آنافیلاکسی)، داروهای سولفا، بادام‌زمینی؛ یا خالی بگذارید',
    'e.g. Penicillin, Sulfa drugs, Peanuts, or leave blank': 'مثلاً پنی‌سیلین، داروهای سولفا، بادام‌زمینی؛ یا خالی بگذارید',
    'Patient-reported intake note. Flags as unconfirmed until verified by physician.': 'یادداشت اولیه بر اساس اظهارات بیمار؛ تا زمان تأیید پزشک قطعی نیست.',
    'New Patient Appointment': 'نوبت جدید بیمار',
    'Edit Patient Appointment': 'ویرایش نوبت بیمار',
    'Appointment Scheduled': 'نوبت ثبت شد',
    'Register Walk-in Patient': 'ثبت بیمار مراجعه حضوری',
    'Edit Patient Details': 'ویرایش اطلاعات بیمار',
    '+ Register Walk-in': '+ ثبت بیمار مراجعه حضوری',
    'Registering...': 'در حال ثبت...',
    'Retry Request': 'تلاش دوباره',
    'Update Appointment': 'به‌روزرسانی نوبت',
    'Confirm Appointment Update': 'تأیید به‌روزرسانی نوبت',
    'Confirm Appointment Scheduling': 'تأیید ثبت نوبت',
    'Discard Changes?': 'تغییرات کنار گذاشته شود؟',
    'You have unsaved changes. Are you sure you want to discard them?': 'تغییرات ذخیره‌نشده دارید. آیا از کنار گذاشتن آن‌ها مطمئن هستید؟',
    'Discard Patient Data?': 'اطلاعات بیمار کنار گذاشته شود؟',
    'You have unsaved patient information. Are you sure you want to discard it?': 'اطلاعات ذخیره‌نشده بیمار وجود دارد. آیا از کنار گذاشتن آن مطمئن هستید؟',
    'Type a patient name or contact no...': 'نام یا شماره تماس بیمار را وارد کنید...',
    'No matching patients. Use "Register Patient" if they are new.': 'بیمار مطابقی پیدا نشد. اگر بیمار جدید است از «ثبت بیمار» استفاده کنید.',
    'Type a doctor name or specialty...': 'نام پزشک یا تخصص را وارد کنید...',
    'No matching doctors found.': 'پزشک مطابقی پیدا نشد.',
    'No records': 'رکوردی وجود ندارد',
    'Loading patient record...': 'در حال بارگذاری پرونده بیمار...',
    'Failed to load patient record.': 'بارگذاری پرونده بیمار ناموفق بود.',
    'Showing': 'نمایش',
    'to': 'تا',
    'of': 'از',
    'patients': 'بیمار',
    'appointments': 'نوبت',
    'Start Patient Consultation': 'شروع ویزیت بیمار',
    'View Completed Encounter': 'مشاهده ویزیت تکمیل‌شده',
    'Mark as No Show': 'ثبت عدم مراجعه',
    'Cancel Requested': 'درخواست لغو',
    'Overdue': 'گذشته از زمان مقرر',
    'Past scheduled appointment time': 'زمان تعیین‌شده نوبت گذشته است',
    'More': 'بیشتر',
    'Less': 'کمتر',
    'Request Appointment Cancellation': 'درخواست لغو نوبت',
    'e.g. Physician emergency call, Patient referred to specialist, etc.': 'مثلاً تماس اضطراری پزشک، ارجاع بیمار به متخصص و موارد مشابه',
    'Confirm Cancellation Request': 'تأیید درخواست لغو',
    'Are you sure you want to submit this appointment cancellation request to Reception?': 'آیا از ارسال این درخواست لغو نوبت برای پذیرش مطمئن هستید؟',
    'Submit Request': 'ارسال درخواست',
    'Submitting...': 'در حال ارسال...',
    'Confirm Status Change': 'تأیید تغییر وضعیت',
    'Are you sure you want to update this appointment status?': 'آیا از به‌روزرسانی وضعیت این نوبت مطمئن هستید؟',
    'Cancel Appointment': 'لغو نوبت',
    'Confirm Appointment Arrival': 'تأیید حضور بیمار',
    'Mark Appointment as No Show': 'ثبت عدم مراجعه بیمار',
    'this patient': 'این بیمار',
    'Loading patient details...': 'در حال بارگذاری اطلاعات بیمار...',
    'Save Changes': 'ذخیره تغییرات',
    'Failed to load patients:': 'بارگذاری بیماران ناموفق بود:',
    'Failed to load doctors:': 'بارگذاری پزشکان ناموفق بود:',
    'Error loading data.': 'خطا در بارگذاری اطلاعات.',
    'Cancellation requested': 'درخواست لغو ثبت شده است'
});
const storageKey = 'caprs-language';
const languageMeta = {
    en: { dir: 'ltr', label: 'English' },
    fa: { dir: 'rtl', label: '\u0641\u0627\u0631\u0633\u06cc' }
};
const catalogs = { en: {}, fa: translations };
const language = () => localStorage.getItem(storageKey) || 'en';
const catalogFor = (locale = language()) => catalogs[locale] || catalogs.en;
const translateValue = (value, locale = language()) => catalogFor(locale)[value] || value;
const translatePhrase = (value, locale = language()) => {
    const catalog = catalogFor(locale);
    return Object.keys(catalog)
        .filter(key => key && key.length > 2 && value.includes(key))
        .sort((a, b) => b.length - a.length)
        .reduce((result, key) => result.split(key).join(catalog[key]), value);
};
const text = (value) => value.replace(/\s+/g, ' ').trim();
const textOriginals = new WeakMap();
const valueOriginals = new WeakMap();

function applyInputValues(locale) {
    const catalog = catalogFor(locale);
    document.querySelectorAll('input, textarea').forEach((el) => {
        if (el.type === 'hidden' || el.type === 'password') return;
        const explicitOriginal = el.getAttribute('data-i18n-value');
        const rememberedOriginal = valueOriginals.get(el);
        const current = el.value || '';
        const original = explicitOriginal || rememberedOriginal || current;
        if (!original) return;

        valueOriginals.set(el, original);
        el.setAttribute('data-i18n-value', original);
        const translated = translatePhrase(original, locale);
        if (current === original || current === translated || current === '') {
            el.value = translated || original;
        }
    });
}

window.caprsI18n = {
    translate(value, locale = language()) {
        return translateValue(value, locale);
    },
    t(value, locale = language()) {
        return translateValue(value, locale);
    },
    getLanguage: language,
    getLanguages() {
        return Object.keys(catalogs).map(code => ({ code, ...languageMeta[code] }));
    },
    registerLanguage(code, catalog, meta = {}) {
        if (!code || !catalog || typeof catalog !== 'object') return false;
        catalogs[code] = { ...catalog };
        languageMeta[code] = { dir: meta.dir || 'ltr', label: meta.label || code };
        return true;
    },
    setLanguage(code) {
        if (!catalogs[code]) return false;
        localStorage.setItem(storageKey, code);
        applyLanguage();
        return true;
    },
    originalValue(element) {
        const original = element?.getAttribute('data-i18n-value');
        const translated = original ? Object.values(catalogs).some(catalog => catalog[original] === element.value.trim()) : false;
        return original && translated ? original : element.value;
    },
    refresh: () => applyLanguage()
};

function applyLanguage() {
    const locale = language();
    const fa = locale === 'fa';
    const meta = languageMeta[locale] || languageMeta.en;
    const catalog = catalogFor(locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = meta.dir;
    document.body.classList.toggle('is-persian', fa);
    document.body.dataset.language = locale;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (!key) return;
        if (el.matches('input, textarea, select')) el.value = catalog[key] || key;
        else el.textContent = catalog[key] || key;
    });
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
        const node = walker.currentNode;
        const current = text(node.nodeValue || '');
        if (!current || node.parentElement?.closest('[data-i18n-skip]')) continue;
        const original = textOriginals.get(node) || current;
        textOriginals.set(node, original);
        const translated = translatePhrase(original, locale);
        if (translated && (current === original || current === translated || current === text(translateValue(original, 'fa')))) {
            node.nodeValue = node.nodeValue.replace(current, translated);
        }
    }
    document.querySelectorAll('[placeholder], [title], [aria-label]').forEach((el) => {
        for (const attr of ['placeholder', 'title', 'aria-label']) {
            const value = el.getAttribute(attr); if (!value) continue;
            const key = `data-i18n-${attr}`;
            const original = el.getAttribute(key) || value;
            el.setAttribute(key, original);
            el.setAttribute(attr, translatePhrase(original, locale) || original);
        }
    });
    applyInputValues(locale);
    const date = document.querySelector('.topbar-date');
    if (date?.firstChild) date.firstChild.nodeValue = fa ? 'امروز ' : 'Today is ';
    const button = document.getElementById('language-toggle');
    if (button) {
        const label = locale === 'fa' ? 'English' : languageMeta.fa.label;
        if (button.textContent !== label) button.textContent = label;
        button.title = locale === 'fa' ? 'تغییر زبان به انگلیسی' : 'Switch language to Persian';
        button.setAttribute('aria-label', button.title);
    }
    window.dispatchEvent(new CustomEvent('caprs:language-changed', { detail: { language: locale } }));
}

function boot() {
    if (!document.getElementById('language-toggle')) {
        const button = document.createElement('button');
        button.id = 'language-toggle'; button.type = 'button'; button.className = 'language-toggle';
        button.addEventListener('click', () => {
            const next = language() === 'fa' ? 'en' : 'fa';
            window.caprsI18n?.setLanguage(next);
        });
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
