const expenseTracker = {
    expenses: [],
    nextId: 1,

    addExpense(name, sum, rank) {
        if (!name || typeof name !== 'string') {
            console.error("Название должно быть строковым значением.");
            return;
        }
        if (isNaN(sum) || sum <= 0) {
            console.error("Сумма должна быть положительной.");
            return;
        }
        if (!rank) {
            console.error("Категория обязательна");
            return;
        }

        const newExpense = {
            id: this.nextId++,
            name: name,
            sum: sum,
            rank: rank
        };

        this.expenses.push(newExpense);
        console.log(` Расход "${name}" успешно добавлен.`);
    },

    printAllExpenses() {
        if (this.expenses.length === 0) {
            console.log("Список расходов пуст");
            return;
        }
        this.expenses.forEach(exp => {
            console.log(`ID: ${exp.id} Категория: ${exp.rank} ${exp.name} ${exp.sum} руб. `);
        });
    },

    getTotalAmount() {
        const total = this.expenses.reduce((sum, exp) => sum + exp.sum, 0);
        
        console.log(`Всего операций: ${this.expenses.length}`);
        console.log(`Всего потрачено: ${total} руб.`);
        
        return total;
    },

    getExpensesByCategory(rank) {
        const filtered = this.expenses.filter(exp => exp.rank.toLowerCase() === rank.toLowerCase());
        const categoryTotal = filtered.reduce((sum, exp) => sum + exp.sum, 0);

        console.log(` Расходы в категории "${rank}" `);
        if (filtered.length === 0) {
            console.log("В этой категории пока нет трат");
        } else {
            filtered.forEach(exp => console.log(`${exp.name}: ${exp.sum} руб.`));
            console.log(`Всего по категории: ${categoryTotal} руб.`);
        }
        
        return filtered;
    },

    findExpenseByTitle(searchString) {
        const found = this.expenses.find(exp => 
            exp.name.toLowerCase().includes(searchString.toLowerCase())
        );

        if (found) {
            console.log(`Найден расход: ${found.name} (${found.sum} руб.)`);
            found.note = "Дополнительная информация добавлена";
        } else {
            console.log(`Расход "${searchString}" не найден.`);
        }
        return found;
    },

    deleteExpenseById(id) {
        const initialLength = this.expenses.length;
        this.expenses = this.expenses.filter(exp => exp.id !== id);
        
        if (this.expenses.length < initialLength) {
            console.log(` Расход с ID ${id} удален`);
        } else {
            console.error(`Расход с ID ${id} не найден`);
        }
    },

    printCategoryStats() {
        const stats = {};
        this.expenses.forEach(exp => {
            stats[exp.rank] = (stats[exp.rank] || 0) + exp.sum;
        });

        for (let rank in stats) {
            console.log(`${rank}: ${stats[rank]} руб.`);
        }
    }
};

expenseTracker.addExpense("Завтрак", 350, "Еда");
expenseTracker.addExpense("Спортзал", 1500, "Здоровье");
expenseTracker.addExpense("Ужин", 1200, "Еда");
expenseTracker.addExpense("Метро", 400, "Транспорт");
expenseTracker.printAllExpenses();
expenseTracker.getTotalAmount();
expenseTracker.getExpensesByCategory("Еда");
expenseTracker.findExpenseByTitle("Спортзал");
expenseTracker.printCategoryStats();
expenseTracker.deleteExpenseById(1);
expenseTracker.printAllExpenses();