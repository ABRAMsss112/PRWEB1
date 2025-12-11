// ====================================================================
// --- ДАНІ ДЛЯ ПРАКТИЧНОЇ РОБОТИ ---
// ====================================================================

// Дані для Завдання 1
const products = [
    { name: "Laptop", category: "Electronics", price: 1200, inStock: 5 },
    { name: "T-Shirt", category: "Apparel", price: 25, inStock: 150 },
    { name: "Coffee Maker", category: "Home Appliances", price: 80, inStock: 0 },
    { name: "Smartphone", category: "Electronics", price: 800, inStock: 12 },
    { name: "Book", category: "Media", price: 15, inStock: 75 }
];

// Дані для Завдання 2
const students = [
    { name: "Anna", age: 20, grade: 95, group: "A" },
    { name: "Bohdan", age: 22, grade: 88, group: "B" },
    { name: "Victoria", age: 21, grade: 95, group: "A" },
    { name: "Dmytro", age: 19, grade: 76, group: "C" },
    { name: "Oleh", age: 20, grade: 91, group: "B" },
    { name: "Marta", age: 22, grade: 76, group: "A" }
];

// Дані для Завдання 3
const employees = [
    { name: "Ivan", position: "Developer", salary: 60000, years: 5 },
    { name: "Olena", position: "Manager", salary: 85000, years: 10 },
    { name: "Petro", position: "Analyst", salary: 55000, years: 2 },
    { name: "Iryna", position: "Developer", salary: 70000, years: 7 }
];

// Дані для Завдання 4
const books = [
    { title: "The Martian", author: "Andy Weir", year: 2011, rating: 4.8, isRead: true },
    { title: "Project Hail Mary", author: "Andy Weir", year: 2021, rating: 4.9, isRead: false },
    { title: "Dune", author: "Frank Herbert", year: 1965, rating: 4.5, isRead: true },
    { title: "1984", author: "George Orwell", year: 1949, rating: 4.2, isRead: false },
    { title: "Foundation", author: "Isaac Asimov", year: 1951, rating: 3.9, isRead: true }
];

// Дані для Завдання 5
const orders = [
    { orderId: 101, customer: { name: "Taras", email: "t@example.com" }, items: ["A", "B"], total: 150.50 },
    { orderId: 102, customer: { name: "Oksana", email: "o@example.com" }, items: ["C"], total: 80.00 },
    { orderId: 103, customer: { name: "Taras", email: "t@example.com" }, items: ["D", "E"], total: 200.00 },
    { orderId: 104, customer: { name: "Vasyl", email: "v@example.com" }, items: ["F"], total: 50.50 }
];

// Дані для Завдання 6
const products_sales = [
    { productId: 1, name: "Pen", price: 1.50 },
    { productId: 2, name: "Notebook", price: 4.00 },
    { productId: 3, name: "Eraser", price: 0.50 }
];

const purchases = [
    { purchaseId: 501, productId: 1, quantity: 100 },
    { purchaseId: 502, productId: 2, quantity: 50 },
    { purchaseId: 503, productId: 1, quantity: 200 },
    { purchaseId: 504, productId: 3, quantity: 500 }
];


// ====================================================================
// --- ЗАВДАННЯ 1: ФІЛЬТРАЦІЯ ТА ПОШУК (filter(), find()) ---
// ====================================================================
console.log("--- ЗАВДАННЯ 1: ФІЛЬТРАЦІЯ ТА ПОШУК ---");

function getAvailableProducts(products) {
    return products.filter(product => product.inStock > 0);
}

function findProductByName(products, name) {
    const foundProduct = products.find(product => product.name.toLowerCase() === name.toLowerCase());
    return foundProduct || "Товар не знайдено";
}

console.log("Доступні товари:", getAvailableProducts(products));
console.log("Пошук 'Smartphone':", findProductByName(products, "Smartphone"));


// ====================================================================
// --- ЗАВДАННЯ 2: ГРУПУВАННЯ ТА СОРТУВАННЯ (reduce(), push(), sort()) ---
// ====================================================================
console.log("\n--- ЗАВДАННЯ 2: ГРУПУВАННЯ ТА СОРТУВАННЯ ---");

function groupBy(students, key) {
    return students.reduce((acc, student) => {
        const groupKey = student[key];
        if (!acc[groupKey]) {
            acc[groupKey] = [];
        }
        acc[groupKey].push(student);
        return acc;
    }, {});
}

function sortStudentsByGrade(students) {
    // Створення нового масиву slice() і сортування за оцінками (спадання)
    return students.slice().sort((a, b) => b.grade - a.grade);
}

const studentsByGroup = groupBy(students, 'group');
console.log("Студенти, згруповані за групою:", studentsByGroup);
console.log("Студенти, відсортовані за оцінками (спадання):", sortStudentsByGrade(students).map(s => `${s.name}: ${s.grade}`));


// ====================================================================
// --- ЗАВДАННЯ 3: СТАТИСТИЧНИЙ АНАЛІЗ (reduce()) ---
// ====================================================================
console.log("\n--- ЗАВДАННЯ 3: СТАТИСТИЧНИЙ АНАЛІЗ ---");

function getAverageSalary(employees) {
    if (employees.length === 0) return 0;
    
    const totalSalary = employees.reduce((sum, employee) => sum + employee.salary, 0);
    return totalSalary / employees.length;
}

function findMostExperiencedEmployee(employees) {
    if (employees.length === 0) return null;
    
    // Знаходження працівника з найбільшим досвідом (years)
    return employees.reduce((mostExperienced, currentEmployee) => {
        return (currentEmployee.years > mostExperienced.years) ? currentEmployee : mostExperienced;
    }, employees[0]);
}

console.log("Середня зарплата:", getAverageSalary(employees).toFixed(2));
console.log("Найдосвідченіший працівник:", findMostExperiencedEmployee(employees));


// ====================================================================
// --- ЗАВДАННЯ 4: ОБРОБКА ДАНИХ ПРО КНИГИ (reduce(), sort()) ---
// ====================================================================
console.log("\n--- ЗАВДАННЯ 4: ОБРОБКА ДАНИХ ПРО КНИГИ ---");

function getUnreadBooks(books) {
    // Повертає масив назв книг, які ще не прочитані
    return books
        .filter(book => !book.isRead)
        .map(book => book.title);
}

function getBooksByAuthor(books, authorName) {
    // 1. Фільтрація за автором
    const authorBooks = books.filter(book => book.author.toLowerCase() === authorName.toLowerCase());
    
    // 2. Сортування за роком видання (зростання)
    return authorBooks.sort((a, b) => a.year - b.year);
}

function getTopRatedBooks(books) {
    return books
        .filter(book => book.rating > 4) // Рейтинг вище 4
        .sort((a, b) => b.rating - a.rating); // Сортування за рейтингом (спадання)
}

console.log("Непрочитані книги:", getUnreadBooks(books));
console.log("Книги Енді Вейра (за роком):", getBooksByAuthor(books, "Andy Weir"));
console.log("Топ-рейтингові книги (>4.0):", getTopRatedBooks(books).map(b => `${b.title}: ${b.rating}`));


// ====================================================================
// --- ЗАВДАННЯ 5: ФІЛЬТРАЦІЯ ВКЛАДЕНИХ ОБ'ЄКТІВ (reduce(), filter()) ---
// ====================================================================
console.log("\n--- ЗАВДАННЯ 5: ФІЛЬТРАЦІЯ ВКЛАДЕНИХ ОБ'ЄКТІВ ---");

function getTotalSpentByCustomer(orders, customerName) {
    // 1. Фільтрація замовлень за ім'ям клієнта (вкладений об'єкт)
    const customerOrders = orders.filter(order => order.customer.name.toLowerCase() === customerName.toLowerCase());
    
    // 2. Обчислення загальної суми
    return customerOrders.reduce((total, order) => total + order.total, 0);
}

console.log("Загальна сума, витрачена Тарасом:", getTotalSpentByCustomer(orders, "Taras"));


// ====================================================================
// --- ЗАВДАННЯ 6: ОБ'ЄДНАННЯ ТА ОПТИМІЗАЦІЯ ДАНИХ (reduce(), find()) ---
// ====================================================================
console.log("\n--- ЗАВДАННЯ 6: ОБ'ЄДНАННЯ ТА ОПТИМІЗАЦІЯ ---");

function getTotalSales(products, purchases) {
    
    return purchases.reduce((sales, purchase) => {
        // 1. Знайти відповідний товар за productId
        const product = products.find(p => p.productId === purchase.productId);
        
        if (product) {
            // 2. Обчислити дохід
            const revenue = purchase.quantity * product.price;
            const productName = product.name;
            
            // 3. Додати до загальної суми
            sales[productName] = (sales[productName] || 0) + revenue;
        }
        
        return sales;
    }, {});
}

console.log("Загальний дохід від продажів:", getTotalSales(products_sales, purchases));