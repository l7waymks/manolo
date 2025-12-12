// التحكم في الوضع الداكن/الفاتح
const themeToggle = document.getElementById('themeToggle');
const loginThemeToggle = document.getElementById('loginThemeToggle');
const goalThemeToggle = document.getElementById('goalThemeToggle');
const accountThemeToggle = document.getElementById('accountThemeToggle');
const dashboardThemeToggle = document.getElementById('dashboardThemeToggle');
const body = document.body;

// تحقق من التفضيل المحفوظ
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.replace('light-mode', 'dark-mode');
}

function toggleTheme() {
    if (body.classList.contains('light-mode')) {
        body.classList.replace('light-mode', 'dark-mode');
        localStorage.setItem('theme', 'dark');
    } else {
        body.classList.replace('dark-mode', 'light-mode');
        localStorage.setItem('theme', 'light');
    }
}

// إضافة event listeners
if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
if (loginThemeToggle) loginThemeToggle.addEventListener('click', toggleTheme);
if (goalThemeToggle) goalThemeToggle.addEventListener('click', toggleTheme);
if (accountThemeToggle) accountThemeToggle.addEventListener('click', toggleTheme);
if (dashboardThemeToggle) dashboardThemeToggle.addEventListener('click', toggleTheme);

// إدارة الصفحات
const welcomePage = document.getElementById('welcomePage');
const loginPage = document.getElementById('loginPage');
const goalPage = document.getElementById('goalPage');
const createAccountPage = document.getElementById('createAccountPage');
const dashboardPage = document.getElementById('dashboardPage');

// عناصر التحكم
const startFreeBtn = document.getElementById('startFreeBtn');
const loginBtn = document.getElementById('loginBtn');
const backFromLoginBtn = document.getElementById('backFromLoginBtn');
const backBtn = document.getElementById('backBtn');
const continueBtn = document.getElementById('continueBtn');
const backToGoalBtn = document.getElementById('backToGoalBtn');
const logoutBtn = document.getElementById('logoutBtn');
const editGoalBtn = document.getElementById('editGoalBtn');

// النماذج
const goalForm = document.getElementById('goalForm');
const accountForm = document.getElementById('accountForm');
const loginForm = document.getElementById('loginForm');

// متغيرات المستخدم
let selectedGoal = null;
let currentUser = null;
let userGoal = null;

// التحقق من حالة تسجيل الدخول عند تحميل الصفحة
function checkLoginStatus() {
    const savedUser = localStorage.getItem('espiano_user');
    const isLoggedIn = localStorage.getItem('espiano_logged_in');
    
    // إذا كان المستخدم مسجل دخول، عرض لوحة التحكم مباشرة
    if (savedUser && isLoggedIn === 'true') {
        currentUser = JSON.parse(savedUser);
        showDashboard();
    } else {
        // إذا لم يكن مسجل دخول، عرض الصفحة الرئيسية
        showWelcomePage();
    }
}

// عرض الصفحة الرئيسية
function showWelcomePage() {
    // إخفاء جميع الصفحات
    const pages = [loginPage, goalPage, createAccountPage, dashboardPage];
    pages.forEach(page => {
        if (page) page.classList.remove('active');
    });
    
    // عرض الصفحة الرئيسية
    if (welcomePage) {
        welcomePage.classList.add('active');
        welcomePage.style.animation = 'fadeInUp 0.5s ease-out';
    }
    
    // إظهار مؤشر التقدم
    showProgressIndicator(1);
}

// دالة للتبديل بين الصفحات
function switchPage(fromPage, toPage) {
    if (!fromPage || !toPage) return;
    
    fromPage.classList.remove('active');
    toPage.classList.add('active');
    
    // إضافة تأثير ظهور
    toPage.style.animation = 'fadeInUp 0.5s ease-out';
    
    // تحديث مؤشر التقدم (يخفي نفسه تلقائياً في صفحات معينة بفضل CSS)
    updateProgressIndicator(toPage);
    
    // إضافة تأثيرات للعناصر داخل الصفحة
    const formContent = toPage.querySelector('.form-content') || 
                       toPage.querySelector('.login-form-content') ||
                       toPage.querySelector('.goal-form-content') || 
                       toPage.querySelector('.account-form-content') ||
                       toPage.querySelector('.dashboard-main');
    
    if (formContent) {
        formContent.style.opacity = '0';
        formContent.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
            formContent.style.transition = 'opacity 0.5s, transform 0.5s';
            formContent.style.opacity = '1';
            formContent.style.transform = 'translateY(0)';
        }, 100);
    }
}

// الانتقال إلى صفحة الهدف
if (startFreeBtn) {
    startFreeBtn.addEventListener('click', () => {
        switchPage(welcomePage, goalPage);
    });
}

// الانتقال إلى صفحة تسجيل الدخول
if (loginBtn) {
    loginBtn.addEventListener('click', () => {
        switchPage(welcomePage, loginPage);
    });
}

// العودة من صفحة تسجيل الدخول
if (backFromLoginBtn) {
    backFromLoginBtn.addEventListener('click', () => {
        switchPage(loginPage, welcomePage);
        if (loginForm) loginForm.reset();
    });
}

// العودة من صفحة الهدف إلى الصفحة الرئيسية
if (backBtn) {
    backBtn.addEventListener('click', () => {
        switchPage(goalPage, welcomePage);
        if (goalForm) goalForm.reset();
        selectedGoal = null;
        resetGoalOptions();
    });
}

// العودة من صفحة الحساب إلى صفحة الهدف
if (backToGoalBtn) {
    backToGoalBtn.addEventListener('click', () => {
        switchPage(createAccountPage, goalPage);
    });
}

// متابعة بعد اختيار الهدف
if (continueBtn) {
    continueBtn.addEventListener('click', () => {
        const goalRadio = document.querySelector('input[name="goal"]:checked');
        
        if (!goalRadio) {
            alert('يرجى اختيار هدف التعلم اليومي');
            return;
        }
        
        selectedGoal = goalRadio.value;
        userGoal = selectedGoal;
        
        // قيم الهدف
        const goalValues = {
            'easy': { minutes: 5, xp: 50 },
            'normal': { minutes: 10, xp: 100 },
            'serious': { minutes: 20, xp: 200 },
            'insane': { minutes: 30, xp: 300 }
        };
        
        const goalText = {
            'easy': 'سهل',
            'normal': 'عادي',
            'serious': 'جدي',
            'insane': 'جنوني'
        };
        
        console.log(`تم اختيار الهدف: ${goalText[selectedGoal]} (${goalValues[selectedGoal].minutes} دقائق)`);
        
        // الانتقال إلى صفحة إنشاء الحساب
        switchPage(goalPage, createAccountPage);
    });
}

// معالجة إنشاء الحساب
if (accountForm) {
    accountForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        // التحقق من صحة البيانات
        if (!name || !email || !password) {
            alert('يرجى ملء جميع الحقول');
            return;
        }
        
        if (!validateEmail(email)) {
            alert('يرجى إدخال بريد إلكتروني صحيح');
            return;
        }
        
        if (password.length < 6) {
            alert('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
            return;
        }
        
        // إنشاء كائن المستخدم
        currentUser = {
            name: name,
            email: email,
            goal: selectedGoal,
            goalText: selectedGoal ? {
                'easy': 'سهل (5 دقائق)',
                'normal': 'عادي (10 دقائق)',
                'serious': 'جدي (20 دقيقة)',
                'insane': 'جنوني (30+ دقيقة)'
            }[selectedGoal] : 'لم يتم الاختيار',
            xp: 0,
            goalXP: selectedGoal ? {
                'easy': 50,
                'normal': 100,
                'serious': 200,
                'insane': 300
            }[selectedGoal] : 50,
            streak: 1,
            energy: 100,
            hearts: 5,
            createdAt: new Date().toISOString()
        };
        
        // حفظ بيانات المستخدم
        localStorage.setItem('espiano_user', JSON.stringify(currentUser));
        // وضع علامة تسجيل دخول
        localStorage.setItem('espiano_logged_in', 'true');
        
        // عرض لوحة التحكم
        showDashboard();
        
        // إعادة تعيين النموذج
        accountForm.reset();
        selectedGoal = null;
    });
}

// معالجة تسجيل الدخول
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        // التحقق من صحة البيانات
        if (!email || !password) {
            alert('يرجى ملء جميع الحقول');
            return;
        }
        
        if (!validateEmail(email)) {
            alert('يرجى إدخال بريد إلكتروني صحيح');
            return;
        }
        
        // التحقق من بيانات المستخدم المخزنة
        const savedUser = localStorage.getItem('espiano_user');
        
        if (savedUser) {
            const userData = JSON.parse(savedUser);
            
            // هنا يجب إضافة التحقق الحقيقي من البريد الإلكتروني وكلمة المرور
            // هذا مثال فقط للعرض
            if (email === userData.email) {
                currentUser = userData;
                
                // وضع علامة تسجيل دخول
                localStorage.setItem('espiano_logged_in', 'true');
                
                // عرض رسالة ترحيب
                alert(`مرحباً بعودتك ${userData.name}!`);
                
                // عرض لوحة التحكم
                showDashboard();
            } else {
                alert('البريد الإلكتروني أو كلمة المرور غير صحيحة');
            }
        } else {
            // لا يوجد مستخدم مسجل
            alert('لا يوجد حساب بهذا البريد الإلكتروني. يرجى إنشاء حساب جديد.');
            switchPage(loginPage, welcomePage);
        }
        
        loginForm.reset();
    });
}

// عرض لوحة التحكم
function showDashboard() {
    // إخفاء جميع الصفحات
    const pages = [welcomePage, loginPage, goalPage, createAccountPage];
    pages.forEach(page => {
        if (page) page.classList.remove('active');
    });
    
    // عرض لوحة التحكم
    if (dashboardPage) {
        dashboardPage.classList.add('active');
        dashboardPage.style.animation = 'fadeInUp 0.5s ease-out';
        
        // تحديث واجهة لوحة التحكم
        updateDashboardUI();
        
        // إخفاء مؤشر التقدم في لوحة التحكم
        hideProgressIndicator();
    }
}

// تحديث واجهة لوحة التحكم
function updateDashboardUI() {
    if (!currentUser) {
        // إذا لم يكن هناك مستخدم، العودة للصفحة الرئيسية
        showWelcomePage();
        return;
    }
    
    // تحديث معلومات المستخدم
    const userName = document.getElementById('userName');
    const userEmail = document.getElementById('userEmail');
    const userInitial = document.getElementById('userInitial');
    
    if (userName && currentUser.name) {
        userName.textContent = currentUser.name;
    }
    
    if (userEmail && currentUser.email) {
        userEmail.textContent = currentUser.email;
    }
    
    if (userInitial && currentUser.name) {
        userInitial.textContent = currentUser.name.charAt(0).toUpperCase();
    }
    
    // تحديث الهدف اليومي
    const xpEarned = document.getElementById('xpEarned');
    const goalProgress = document.getElementById('goalProgress');
    
    if (xpEarned && goalProgress) {
        const xp = currentUser.xp || 0;
        const goalXP = currentUser.goalXP || 50;
        const progress = Math.min((xp / goalXP) * 100, 100);
        
        xpEarned.textContent = xp;
        goalProgress.style.width = `${progress}%`;
    }
    
    // تحديث الإحصائيات
    updateUserStats();
}

// تحديث إحصائيات المستخدم
function updateUserStats() {
    if (!currentUser) return;
    
    const streakCount = document.getElementById('streakCount');
    const energyCount = document.getElementById('energyCount');
    const heartCount = document.getElementById('heartCount');
    
    if (streakCount) {
        streakCount.textContent = currentUser.streak || 1;
    }
    
    if (energyCount) {
        energyCount.textContent = currentUser.energy || 100;
    }
    
    if (heartCount) {
        heartCount.textContent = currentUser.hearts || 5;
    }
}

// معالجة تسجيل الخروج
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        const confirmLogout = confirm('هل أنت متأكد من تسجيل الخروج؟');
        
        if (confirmLogout) {
            // إزالة علامة تسجيل الدخول
            localStorage.removeItem('espiano_logged_in');
            
            // إعادة تعيين المستخدم الحالي
            currentUser = null;
            
            // العودة إلى الصفحة الرئيسية
            showWelcomePage();
            
            // عرض رسالة
            alert('تم تسجيل الخروج بنجاح.');
        }
    });
}

// معالجة تعديل الهدف اليومي
if (editGoalBtn) {
    editGoalBtn.addEventListener('click', () => {
        // حفظ حالة المستخدم الحالي
        const tempUser = currentUser;
        
        // الانتقال إلى صفحة تعيين الهدف
        switchPage(dashboardPage, goalPage);
        
        // تعيين الهدف الحالي إذا كان موجوداً
        if (tempUser && tempUser.goal) {
            const goalRadio = document.querySelector(`input[name="goal"][value="${tempUser.goal}"]`);
            if (goalRadio) {
                goalRadio.checked = true;
                goalRadio.parentElement.click();
            }
            selectedGoal = tempUser.goal;
        }
    });
}

// دالة للتحقق من صحة البريد الإلكتروني
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// معالجة النقر على خيارات الهدف
const goalOptions = document.querySelectorAll('.goal-option');
goalOptions.forEach(option => {
    option.addEventListener('click', function() {
        // إزالة التحديد السابق
        resetGoalOptions();
        
        // إضافة تأثير التحديد
        this.style.borderColor = 'var(--goal-primary)';
        this.style.boxShadow = '0 0 0 2px rgba(35, 83, 144, 0.1)';
        
        if (body.classList.contains('dark-mode')) {
            this.style.borderColor = '#60a5fa';
            this.style.boxShadow = '0 0 0 2px rgba(96, 165, 250, 0.1)';
        }
    });
});

// دالة لإعادة تعيين تنسيق خيارات الهدف
function resetGoalOptions() {
    goalOptions.forEach(option => {
        option.style.borderColor = '';
        option.style.boxShadow = '';
    });
}

// دالة لتحديث مؤشر التقدم
function updateProgressIndicator(page) {
    let currentStep = 1;
    
    if (page === welcomePage) {
        currentStep = 1;
    } else if (page === goalPage) {
        currentStep = 2;
    } else if (page === createAccountPage) {
        currentStep = 3;
    }
    
    // مؤشر التقدم سيخفي نفسه تلقائياً في صفحات معينة بفضل CSS
    showProgressIndicator(currentStep);
}
    
    const existingProgress = document.querySelector('.progress-indicator');
    if (existingProgress) {
        existingProgress.innerHTML = progressHTML;
        existingProgress.style.display = 'flex';
    } else {
        const progress = document.createElement('div');
        progress.className = 'progress-indicator';
        progress.innerHTML = progressHTML;
        document.body.appendChild(progress);
    }


// دالة لإخفاء مؤشر التقدم
function hideProgressIndicator() {
    const existingProgress = document.querySelector('.progress-indicator');
    if (existingProgress) {
        existingProgress.style.display = 'none';
    }
}

// معالجة النقر على الدرس النشط
const activeLesson = document.querySelector('.active-lesson');
if (activeLesson) {
    activeLesson.addEventListener('click', () => {
        if (currentUser) {
            // زيادة XP
            currentUser.xp = (currentUser.xp || 0) + 10;
            
            // زيادة الطاقة
            currentUser.energy = Math.min((currentUser.energy || 100) - 5, 100);
            
            // حفظ التحديثات
            localStorage.setItem('espiano_user', JSON.stringify(currentUser));
            
            // تحديث الواجهة
            updateDashboardUI();
            
            // عرض رسالة
            alert('مبروك! لقد أكملت الدرس وربحت 10 XP!');
        } else {
            alert('يرجى تسجيل الدخول أولاً.');
        }
    });
}

// معالجة الأزرار الأخرى
const googleBtn = document.querySelector('.google-btn');
const facebookBtn = document.querySelector('.facebook-btn');

if (googleBtn) {
    googleBtn.addEventListener('click', () => {
        alert('سيتم توجيهك لتسجيل الدخول باستخدام Google.');
        // إضافة منطق المصادقة بـ Google هنا
    });
}

if (facebookBtn) {
    facebookBtn.addEventListener('click', () => {
        alert('سيتم توجيهك لتسجيل الدخول باستخدام Facebook.');
        // إضافة منطق المصادقة بـ Facebook هنا
    });
}

// تأثيرات إضافية عند تحميل الصفحة
window.addEventListener('DOMContentLoaded', () => {
    // التحقق من حالة تسجيل الدخول
    checkLoginStatus();
    
    // إضافة تأثير ظهور تدريجي للصفحة الحالية
    const currentPage = document.querySelector('.page.active');
    if (currentPage) {
        const formContent = currentPage.querySelector('.form-content') || 
                           currentPage.querySelector('.login-form-content') ||
                           currentPage.querySelector('.goal-form-content') || 
                           currentPage.querySelector('.account-form-content') ||
                           currentPage.querySelector('.dashboard-main');
        
        if (formContent) {
            formContent.style.opacity = '0';
            formContent.style.transform = 'translateY(10px)';
            
            setTimeout(() => {
                formContent.style.transition = 'opacity 0.5s, transform 0.5s';
                formContent.style.opacity = '1';
                formContent.style.transform = 'translateY(0)';
            }, 100);
        }
    }
});

// تحسين تجربة المستخدم للوحة المفاتيح
document.addEventListener('keydown', (e) => {
    // زر Escape للرجوع
    if (e.key === 'Escape') {
        if (loginPage.classList.contains('active')) {
            if (backFromLoginBtn) backFromLoginBtn.click();
        } else if (goalPage.classList.contains('active')) {
            if (backBtn) backBtn.click();
        } else if (createAccountPage.classList.contains('active')) {
            if (backToGoalBtn) backToGoalBtn.click();
        } else if (dashboardPage.classList.contains('active')) {
            // لا شيء في لوحة التحكم
        }
    }
    
    // التنقل بين الخيارات بالسهمين لأعلى وأسفل في صفحة الهدف
    if (goalPage.classList.contains('active') && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
        e.preventDefault();
        const options = Array.from(document.querySelectorAll('input[name="goal"]'));
        const currentIndex = options.findIndex(option => option.checked);
        let nextIndex;
        
        if (e.key === 'ArrowDown') {
            nextIndex = currentIndex < options.length - 1 ? currentIndex + 1 : 0;
        } else {
            nextIndex = currentIndex > 0 ? currentIndex - 1 : options.length - 1;
        }
        
        options[nextIndex].checked = true;
        options[nextIndex].parentElement.click();
    }
});

// تحسين تجربة اللمس
document.addEventListener('touchstart', function() {}, {passive: true});

// إضافة تأثيرات للحقول عند التركيز
const inputs = document.querySelectorAll('input');
inputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'translateY(-2px)';
        this.parentElement.style.transition = 'transform 0.2s';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'translateY(0)';
    });
});

// حفظ بيانات النماذج مؤقتاً
function saveFormData() {
    const formData = {
        loginEmail: document.getElementById('loginEmail')?.value || '',
        name: document.getElementById('name')?.value || '',
        email: document.getElementById('email')?.value || '',
        goal: selectedGoal || ''
    };
    localStorage.setItem('espiano_form_data', JSON.stringify(formData));
}

// استعادة بيانات النماذج
function loadFormData() {
    const savedData = localStorage.getItem('espiano_form_data');
    if (savedData) {
        const formData = JSON.parse(savedData);
        
        if (formData.loginEmail && document.getElementById('loginEmail')) {
            document.getElementById('loginEmail').value = formData.loginEmail;
        }
        
        if (formData.name && document.getElementById('name')) {
            document.getElementById('name').value = formData.name;
        }
        
        if (formData.email && document.getElementById('email')) {
            document.getElementById('email').value = formData.email;
        }
        
        if (formData.goal && document.querySelector(`input[name="goal"][value="${formData.goal}"]`)) {
            document.querySelector(`input[name="goal"][value="${formData.goal}"]`).checked = true;
            selectedGoal = formData.goal;
        }
    }
}

// استعادة البيانات عند تحميل الصفحة
window.addEventListener('load', loadFormData);

// حفظ البيانات عند تغييرها
inputs.forEach(input => {
    input.addEventListener('input', saveFormData);
});

goalOptions.forEach(option => {
    const radio = option.querySelector('input[type="radio"]');
    if (radio) {
        radio.addEventListener('change', saveFormData);
    }
});

// تحسين الأداء: إضافة debounce لحفظ البيانات
let saveTimeout;
function debounceSaveFormData() {
    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(saveFormData, 500);
}

// تحديث event listeners باستخدام debounce
inputs.forEach(input => {
    input.removeEventListener('input', saveFormData);
    input.addEventListener('input', debounceSaveFormData);
});