// *************************************************************
// البيانات الأساسية (تم تجميعها بناءً على مدخلاتك)
// *************************************************************

// 1. بيانات التنبيهات (الإعلانات) - جدول الامتحانات مرتب تصاعدياً
const announcementsData = [
    { date: "2025-11-13", text: "**📢 إعلان: موعد امتحانات الشهر الثاني**" }, 
    
    // جدول الامتحانات مرتب تصاعدياً
    { date: "2025-11-16", text: "الأحد (11/16): امتحان **طرائق التدريس العامة**" },
    { date: "2025-11-20", text: "الخميس (11/20): امتحان **فلسفة التاريخ**" },
    { date: "2025-11-24", text: "الاثنين (11/24): امتحان **تاريخ العالم المعاصر**" },
    { date: "2025-11-27", text: "الخميس (11/27): امتحان **تاريخ المغرب الإسلامي**" },
    { date: "2025-11-30", text: "الأحد (11/30): امتحان **تاريخ إيران**" },
    { date: "2025-12-04", text: "الخميس (12/4): امتحان **تاريخ الخلافة العباسية**" },
    { date: "2025-12-07", text: "الأحد (12/7): امتحان **منهج البحث التربوي**" }
];

// 2. جدول المحاضرات الأسبوعي (القاعات: ٦)
const scheduleData = [
    // --- اليوم الأول (الأحد) ---
    { day: "الأحد", time: "08:30 - 09:15", course: "تاريخ إيران", professor: "د. وداد", location: "قاعة ٦" },
    { day: "09:15 - 10:00", course: "تاريخ إيران", professor: "د. وداد", location: "قاعة ٦" },
    { day: "10:30 - 11:15", course: "طرائق عامة", professor: "م.م. باسم", location: "قاعة ٦" },
    { day: "11:15 - 12:00", course: "منهج بحث تربوي", professor: "م.م. زينب كريم", location: "قاعة ٦" },

    // --- اليوم الثاني (الاثنين) ---
    { day: "الاثنين", time: "08:30 - 09:15", course: "مغرب إسلامي", professor: "م.م. باسمة", location: "قاعة ٦" },
    { day: "09:15 - 10:00", course: "عالم معاصر", professor: "د. انتصار", location: "قاعة ٦" },
    { day: "10:30 - 11:15", course: "طرائق عامة", professor: "م.م. باسم", location: "قاعة ٦" },
    { day: "11:15 - 12:00", course: "فلسفة", professor: "م.م. محمود حسين", location: "قاعة ٦" },

    // --- اليوم الثالث (الأربعاء) ---
    { day: "الأربعاء", time: "08:30 - 09:15", course: "منهج بحث تربوي", professor: "م.م. زينب كريم", location: "قاعة ٦" },
    { day: "09:15 - 10:00", course: "عباسي", professor: "د. حنان", location: "قاعة ٦" },
    { day: "10:30 - 11:15", course: "عالم معاصر", professor: "د. انتصار", location: "قاعة ٦" },
    { day: "11:15 - 12:00", course: "تاريخ إيران", professor: "د. وداد", location: "قاعة ٦" },

    // --- اليوم الرابع (الخميس) ---
    { day: "الخميس", time: "08:30 - 09:15", course: "مغرب إسلامي", professor: "م.م. باسمة", location: "قاعة ٦" },
    { day: "09:15 - 10:00", course: "عباسي", professor: "د. حنان", location: "قاعة ٦" },
    { day: "10:30 - 11:15", course: "فلسفة", professor: "م.م. محمود حسين", location: "قاعة ٦" }
];

// 3. بيانات أسماء الطلبة (تم إضافة: مصطفى هادي عبيد)
const studentsData = [
    { name: "علي عباس مطلب حسون" },
    { name: "علي عبد الرزاق عبيد محمد" },
    { name: "عمران هاشم خلف" },
    { name: "علي ياسين محمود احمد" },
    { name: "غدير وليد حمود جري" },
    { name: "فاطمة اركان خلاف ظاهر" },
    { name: "فاطمة جواد كاظم حسن" },
    { name: "فاطمة شاكر تركي حمود" },
    { name: "فاطمة كريم عبد الله السعدون" },
    { name: "كرار لؤي كامل حسين" },
    { name: "محمد حسن عياده مزعل" },
    { name: "محمد كاظم ازهير عيدان" },
    { name: "محمد محسن علي حذان" },
    { name: "مرتضى باسم عباس سلمان" },
    { name: "مرتضى مراد صييار جاسم" },
    { name: "مريم علي عبد الحسين وساف" },
    { name: "مسره مصلاح مهدي كاظم" },
    { name: "مصطفى جاير شبيب ربيه" },
    { name: "مصطفى محمد نصيف جاسم" },
    { name: "مصطفى هادي عبيد" }, 
    { name: "منار حيدر مزهر عبود" },
    { name: "منار وليد شاكر لفته" },
    { name: "نور الدين احمد ابراهيم سلوم" },
    { name: "نور حسين خضير سعود" },
    { name: "نور سامر حنين غافل" },
    { name: "نور كمال علي فيصل" },
    { name: "يا كامل عبد الواحد حمد" },
    { name: "هبه شاكر محمود جاسم" },
    { name: "هدير عيسى شجيل دريبي" },
    { name: "هديل اياد ناجي حبيب" },
    { name: "قين علي عبد الرضا علوان" },
    { name: "يغين حسين علي" },
    { name: "ابو الطيب محمد جخيور" },
    { name: "سيف ثامر خضير" }
];

// 4. بيانات الملخصات (المحاضرات والملفات)
const lecturesData = [
    { 
        title: "محاضرة: دويلات المغرب العربي (PDF)", 
        url: "https://drive.google.com/file/d/1cGdrA7CRmNCl7jdZpe-0oWzraTkGUyBX/view?usp=drivesdk" 
    },
    { 
        title: "وثيقة: ملخص حول التاريخ العباسي (Google Doc)", 
        url: "https://docs.google.com/document/d/1eDUa8EOdTqJ8tg_Co_OaPqw1CBFqgY3Sf4-ufi0g_-I/edit?usp=drivesdk" 
    },
    { title: "ملخص: مؤتمر فيينا وتأثيره (Word)", url: "#" },
];


// *************************************************************
// وظائف المساعدة لإدارة المحتوى
// *************************************************************

function generateAnnouncementCode() {
    const dateInput = document.getElementById('announcement-date').value;
    const textInput = document.getElementById('announcement-text').value.trim();

    if (!dateInput || !textInput) {
        alert("الرجاء إدخال التاريخ ونص التنبيه.");
        return;
    }

    // تنسيق الكود ليكون جاهزاً للإضافة إلى مصفوفة JS
    const code = `{ date: "${dateInput}", text: "${textInput.replace(/"/g, '\\"')}" },`;
    
    document.getElementById('generated-code').textContent = code;
    document.getElementById('output-code-container').style.display = 'block';
}

function copyCode() {
    const codeElement = document.getElementById('generated-code');
    const textToCopy = codeElement.textContent;
    
    // استخدام Clipboard API لنسخ النص
    navigator.clipboard.writeText(textToCopy).then(() => {
        alert("✅ تم نسخ الكود بنجاح! الصقه في بداية مصفوفة announcementsData في ملف script.js ثم احفظ الملف.");
    }).catch(err => {
        console.error('Could not copy text: ', err);
        alert("فشل النسخ التلقائي. يرجى نسخ الكود يدوياً.");
    });
}

// *************************************************************
// وظائف العرض (Display Functions)
// *************************************************************

// 1. عرض التنبيهات
function displayAnnouncements() {
    const container = document.getElementById('announcements-list');
    container.innerHTML = ''; 
    announcementsData.forEach(announcement => {
        const item = document.createElement('div');
        item.className = 'announcement-item';
        item.innerHTML = `<span class="announcement-date">(${announcement.date})</span> - ${announcement.text}`;
        container.appendChild(item);
    });
}

// 2. عرض جدول المحاضرات
function displaySchedule() {
    const tbody = document.querySelector('#schedule-table tbody');
    tbody.innerHTML = '';
    scheduleData.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.day}</td>
            <td>${item.time}</td>
            <td>${item.course}</td>
            <td>${item.professor}</td>
            <td>${item.location}</td>
        `;
        tbody.appendChild(row);
    });
}

// 3. عرض أسماء الطلبة
function displayStudents() {
    const list = document.getElementById('students-list');
    list.innerHTML = '';
    studentsData.forEach(student => {
        const item = document.createElement('li');
        item.className = 'announcement-item'; 
        item.textContent = student.name;
        list.appendChild(item);
    });
}

// 4. عرض الملخصات
function displayLectures() {
    const list = document.getElementById('lectures-list');
    list.innerHTML = '';
    lecturesData.forEach(lecture => {
        const item = document.createElement('li');
        item.innerHTML = `<a href="${lecture.url}" target="_blank" class="lecture-link">${lecture.title}</a>`;
        list.appendChild(item);
    });
}

// *************************************************************
// PWA Service Worker Registration
// *************************************************************
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function() {
    navigator.serviceWorker.register('/service-worker.js').then(function(registration) {
      // تم التسجيل بنجاح
      console.log('ServiceWorker registration successful with scope: ', registration.scope);
    }, function(err) {
      // فشل التسجيل
      console.log('ServiceWorker registration failed: ', err);
    });
  });
}


// تشغيل الوظائف عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    displayAnnouncements();
    displaySchedule();
    displayStudents(); 
    displayLectures();
});
