class TodoApp {
    // الـ constructor هو أول حاجة بتشتغل لما نشغل الكلاس
    constructor() {
        // 1. تحديد عناصر الـ HTML اللي هنتعامل معاها
        this.input = document.getElementById('task-input');
        this.addBtn = document.getElementById('add-btn');
        this.taskList = document.getElementById('task-list');
        this.stats = document.getElementById('task-stats');
        this.clearBtn = document.getElementById('clear-completed');
        this.filterBtns = document.querySelectorAll('.filter-btn');

        // 2. تحميل البيانات من الذاكرة أو عمل مصفوفة فارغة
        this.tasks = JSON.parse(localStorage.getItem('labeebTasks')) || [];
        this.currentFilter = 'all'; // الفلتر الافتراضي

        // 3. تشغيل الأحداث (Events)
        this.initEvents();
        
        // 4. رسم المهام على الشاشة لأول مرة
        this.render();
    }

    // دالة لتجميع كل مستمعات الأحداث (Event Listeners)
    initEvents() {
        // إضافة مهمة عند الضغط على الزر أو زر Enter
        this.addBtn.addEventListener('click', () => this.addTask());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });

        // استخدام الـ Event Delegation للتعامل مع أزرار الحذف والتحديد جوه القائمة
        // دي تقنية احترافية بدل ما نعمل مستمع لكل زرار لوحده (بتوفر رامات جداً)
        this.taskList.addEventListener('click', (e) => {
            const index = e.target.closest('li')?.dataset.index;
            if (!index) return;

            if (e.target.tagName === 'SPAN') this.toggleTask(index);
            if (e.target.classList.contains('delete-btn')) this.deleteTask(index);
        });

        // أزرار الفلترة
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // إزالة كلاس active من الكل وإضافته للزر المضغوط
                document.querySelector('.filter-btn.active').classList.remove('active');
                e.target.classList.add('active');
                
                this.currentFilter = e.target.dataset.filter;
                this.render();
            });
        });

        // مسح المهام المكتملة
        this.clearBtn.addEventListener('click', () => {
            this.tasks = this.tasks.filter(task => !task.completed);
            this.saveAndRender();
        });
    }

    // دالة إضافة مهمة
    addTask() {
        const text = this.input.value.trim();
        if (text === '') return; // لو الحقل فاضي متعملش حاجة

        // الداتا ستراكشر بتاع المهمة (كائن بيحتوي على النص وحالة الاكتمال)
        const newTask = {
            text: text,
            completed: false
        };

        this.tasks.push(newTask);
        this.input.value = ''; // تفريغ الحقل
        this.saveAndRender();
    }

    // عكس حالة المهمة (مكتملة / غير مكتملة)
    toggleTask(index) {
        this.tasks[index].completed = !this.tasks[index].completed;
        this.saveAndRender();
    }

    // حذف مهمة
    deleteTask(index) {
        this.tasks.splice(index, 1);
        this.saveAndRender();
    }

    // حفظ في المتصفح وإعادة الرسم (عشان منكررش الكود مرتين)
    saveAndRender() {
        localStorage.setItem('labeebTasks', JSON.stringify(this.tasks));
        this.render();
    }

    // رسم المهام بناءً على الفلتر الحالي
    render() {
        // فلترة المصفوفة قبل الرسم
        let filteredTasks = this.tasks;
        if (this.currentFilter === 'active') {
            filteredTasks = this.tasks.filter(task => !task.completed);
        } else if (this.currentFilter === 'completed') {
            filteredTasks = this.tasks.filter(task => task.completed);
        }

        // تفريغ القائمة قبل رسمها من جديد
        this.taskList.innerHTML = '';

        // رسم كل مهمة
        filteredTasks.forEach((task, index) => {
            // بنحتفظ بالـ index الأصلي عشان الحذف يشتغل صح حتى مع الفلترة
            const originalIndex = this.tasks.indexOf(task); 
            
            const li = document.createElement('li');
            li.className = `task-item ${task.completed ? 'completed' : ''}`;
            li.dataset.index = originalIndex; // حفظ مكانها الأصلي في الـ DOM

            li.innerHTML = `
                <span style="cursor:pointer; flex:1;">${task.text}</span>
                <button class="delete-btn">حذف ✖</button>
            `;
            this.taskList.appendChild(li);
        });

        // تحديث العداد
        const activeCount = this.tasks.filter(task => !task.completed).length;
        this.stats.innerText = `${activeCount} مهام متبقية`;
    }
}

// تشغيل التطبيق لما الصفحة تحمل
document.addEventListener('DOMContentLoaded', () => {
    new TodoApp(); 
});