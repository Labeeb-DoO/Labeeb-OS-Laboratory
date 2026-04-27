// تعريف عناصر الـ DOM
const amountInput = document.getElementById('amount');
const fromCurrency = document.getElementById('from-currency');
const toCurrency = document.getElementById('to-currency');
const convertBtn = document.getElementById('convert-btn');
const swapBtn = document.getElementById('swap-btn');
const resultText = document.getElementById('result-text');

// إعدادات الـ API (استخدمنا FastForex)
// ملحوظة: ده مفتاح تجريبي، تقدر تغيره بمفتاحك من موقع fastforex.io
const API_KEY = 'demo'; 
const BASE_URL = 'https://api.fastforex.io';

// 1. الدالة الأساسية لجلب البيانات (استخدام async/await)
async function convertCurrency() {
    const amount = amountInput.value;
    const from = fromCurrency.value;
    const to = toCurrency.value;

    // التحقق من إن المستخدم كاتب رقم صحيح
    if (amount === '' || amount <= 0) {
        resultText.innerText = "يرجى إدخال مبلغ صحيح!";
        return;
    }

    // إظهار حالة التحميل للمستخدم (UX)
    resultText.innerText = "جاري الحساب...";
    convertBtn.innerText = "⏳...";
    convertBtn.disabled = true;

    try {
        // الاتصال بالسيرفر الخارجي لجلب سعر الصرف
        const response = await fetch(`${BASE_URL}/fetch-one?from=${from}&to=${to}&api_key=${API_KEY}`);
        
        // لو حصلت مشكلة في الاتصال
        if (!response.ok) throw new Error("مشكلة في الاتصال بالـ API");

        // تحويل الرد إلى صيغة JSON
        const data = await response.json();
        
        // استخراج سعر الصرف من البيانات اللي رجعت
        const exchangeRate = data.result[to];
        
        // العملية الحسابية
        const total = (amount * exchangeRate).toFixed(2); // toFixed(2) عشان نقرب لرقمين عشريين بس

        // عرض النتيجة
        resultText.innerText = `${amount} ${from} = ${total} ${to}`;

    } catch (error) {
        // اصطياد الأخطاء (لو النت فصل أو الـ API وقع)
        console.error("Error fetching data:", error);
        resultText.innerText = "حدث خطأ، حاول مرة أخرى.";
    } finally {
        // إرجاع الزرار لحالته الطبيعية سواء العملية نجحت أو فشلت
        convertBtn.innerText = "تحويل الآن";
        convertBtn.disabled = false;
    }
}

// 2. دالة تبديل العملات (الزرار اللي في النص)
function swapCurrencies() {
    const temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
    
    // تشغيل التحويل تلقائياً بعد التبديل
    convertCurrency();
}

// 3. ربط الأحداث (Event Listeners)
convertBtn.addEventListener('click', convertCurrency);
swapBtn.addEventListener('click', swapCurrencies);

// إضافة ميزة التحويل عند الضغط على Enter
amountInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') convertCurrency();
});