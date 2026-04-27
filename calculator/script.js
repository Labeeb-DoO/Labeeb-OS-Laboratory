class Calculator {
    constructor(previousOperandTextElement, currentOperandTextElement) {
        this.previousOperandTextElement = previousOperandTextElement;
        this.currentOperandTextElement = currentOperandTextElement;
        this.clear(); // تصفير الآلة بمجرد تشغيلها
    }

    // 1. دالة تصفير الشاشة (AC)
    clear() {
        this.currentOperand = '';
        this.previousOperand = '';
        this.operation = undefined;
    }

    // 2. دالة مسح آخر رقم (DEL)
    delete() {
        // بنقص آخر حرف من النص
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
    }

    // 3. دالة إضافة الأرقام للشاشة
    appendNumber(number) {
        // منع كتابة النقطة العشرية أكتر من مرة
        if (number === '.' && this.currentOperand.includes('.')) return;
        
        // تحويل الرقم لنص عشان نلزق الأرقام جنب بعض (مش نجمعها رياضياً لسه)
        this.currentOperand = this.currentOperand.toString() + number.toString();
    }

    // 4. دالة اختيار العملية الحسابية (+, -, ×, ÷)
    chooseOperation(operation) {
        if (this.currentOperand === '') return; // لو مفيش رقم متعملش حاجة
        
        // لو في رقم قديم ورقم جديد، احسبهم الأول قبل ما تاخد العملية الجديدة
        if (this.previousOperand !== '') {
            this.compute();
        }
        
        // ترحيل الرقم الحالي للرقم السابق، وتجهيز الشاشة للرقم الجديد
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }

    // 5. دالة الحساب الفائقة (الخوارزمية)
    compute() {
        let computation;
        // تحويل النصوص لأرقام حقيقية (Floats عشان تقبل كسور)
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);

        // لو المستخدم داس يساوي ومفيش أرقام، وقف الدالة
        if (isNaN(prev) || isNaN(current)) return;

        // تنفيذ العملية بناءً على العلامة
        switch (this.operation) {
            case '+': computation = prev + current; break;
            case '-': computation = prev - current; break;
            case '×': computation = prev * current; break;
            case '÷': 
                // حماية من القسمة على صفر
                if (current === 0) {
                    alert("لا يمكن القسمة على صفر يا هندسة!");
                    this.clear();
                    return;
                }
                computation = prev / current; 
                break;
            default: return;
        }

        // حفظ الناتج وتصفير العمليات القديمة
        this.currentOperand = computation;
        this.operation = undefined;
        this.previousOperand = '';
    }

    // 6. دالة تنسيق الأرقام (عشان تحط فواصل الآلاف زي 1,000,000)
    getDisplayNumber(number) {
        const stringNumber = number.toString();
        // فصل الرقم الصحيح عن الكسر
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        
        let integerDisplay;
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            // إضافة الفواصل (Commas) للأرقام الصحيحة
            integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
        }

        // دمج الرقم الصحيح مع الكسر لو موجود
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    // 7. دالة تحديث الشاشة
    updateDisplay() {
        // عرض الرقم الحالي
        this.currentOperandTextElement.innerText = this.getDisplayNumber(this.currentOperand);
        
        // عرض الرقم السابق مع علامة العملية
        if (this.operation != null) {
            this.previousOperandTextElement.innerText = 
                `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
        } else {
            this.previousOperandTextElement.innerText = '';
        }
    }
}

// ==========================================
// ربط الكلاس بالـ HTML (DOM Manipulation)
// ==========================================

const numberButtons = document.querySelectorAll('[data-number]');
const operationButtons = document.querySelectorAll('[data-operation]');
const equalsButton = document.querySelector('[data-equals]');
const deleteButton = document.querySelector('[data-delete]');
const allClearButton = document.querySelector('[data-all-clear]');
const previousOperandTextElement = document.querySelector('[data-previous-operand]');
const currentOperandTextElement = document.querySelector('[data-current-operand]');

// إنشاء نسخة جديدة من الحاسبة
const calculator = new Calculator(previousOperandTextElement, currentOperandTextElement);

// تشغيل أزرار الأرقام
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.innerText);
        calculator.updateDisplay();
    });
});

// تشغيل أزرار العمليات
operationButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.chooseOperation(button.innerText);
        calculator.updateDisplay();
    });
});

// زر اليساوي
equalsButton.addEventListener('click', () => {
    calculator.compute();
    calculator.updateDisplay();
});

// زر مسح الكل
allClearButton.addEventListener('click', () => {
    calculator.clear();
    calculator.updateDisplay();
});

// زر مسح رقم واحد
deleteButton.addEventListener('click', () => {
    calculator.delete();
    calculator.updateDisplay();
});