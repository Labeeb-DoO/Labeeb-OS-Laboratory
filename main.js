// ننتظر لحد ما كل عناصر الـ HTML تحمل عشان مفيش حاجة تضرب
document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. ميزة التحية الديناميكية (Dynamic Greeting)
    // ==========================================
    const setDynamicGreeting = () => {
        const heroContent = document.querySelector('.hero-content h1');
        const currentHour = new Date().getHours();
        let greetingText = '';

        // منطق تحديد الوقت
        if (currentHour >= 5 && currentHour < 12) {
            greetingText = 'صباح الخير، أنا لبيب <span>_</span>';
        } else if (currentHour >= 12 && currentHour < 18) {
            greetingText = 'مساء الخير، أنا لبيب <span>_</span>';
        } else {
            greetingText = 'مرحباً بك في أي وقت، أنا لبيب <span>_</span>';
        }

        // تحديث النص في الصفحة
        heroContent.innerHTML = greetingText;
    };

    // تشغيل التحية
    setDynamicGreeting();

    // ==========================================
    // 2. ميزة البحث الفوري (Live Search Filter)
    // ==========================================
    const searchInput = document.getElementById('search-input');
    const projectCards = document.querySelectorAll('.project-card');

    // بنضيف مستمع للأحداث بيشتغل مع كل حرف بيتكتب في شريط البحث
    searchInput.addEventListener('input', (e) => {
        // بنجيب الكلمة اللي اتكتبت ونحولها لحروف صغيرة عشان البحث يكون دقيق
        const searchTerm = e.target.value.toLowerCase().trim();

        // بنعمل Loop (تكرار) على كل كروت المشاريع
        projectCards.forEach(card => {
            // بنجيب كل النص اللي جوه الكارت (العنوان + الوصف + التاجز)
            const cardText = card.innerText.toLowerCase();

            // لو النص بتاع الكارت بيحتوي على الكلمة اللي بنبحث عنها
            if (cardText.includes(searchTerm)) {
                card.style.display = 'flex'; // نظهر الكارت
            } else {
                card.style.display = 'none'; // نخفي الكارت
            }
        });
    });

});