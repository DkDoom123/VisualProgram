export function createUser(id, name, email, isActive = true) {
    return { id, name, email, isActive };
}
export function createBook(book) {
    return book;
}
export function calculateArea(shape, value) {
    if (shape === 'circle') {
        return Math.PI * value * value;
    }
    else {
        return value * value;
    }
}
export function getStatusColor(status) {
    switch (status) {
        case 'active': return 'green';
        case 'inactive': return 'red';
        case 'new': return 'blue';
    }
}
export const capitalizeFirst = (str, uppercase = false) => {
    let result = str.charAt(0).toUpperCase() + str.slice(1);
    return uppercase ? result.toUpperCase() : result;
};
export const trimAndFormat = (str, uppercase = false) => {
    let result = str.trim();
    return uppercase ? result.toUpperCase() : result;
};
// 6
export function getFirstElement(arr) {
    return arr[0];
}
export function findById(items, id) {
    for (let i = 0; i < items.length; i++) {
        if (items[i].id === id) {
            return items[i];
        }
    }
    return undefined;
}
console.log(".....1.....");
const user = createUser(1, "Владимир", "volodimir1445test.com");
console.log(user);
console.log(".....2.....");
const book1 = createBook({ title: "Капитанская дочка", author: "Пушкин", year: 1949, genre: "fiction" });
const book2 = createBook({ title: "Книга", author: "Автор", genre: "non-fiction" });
console.log("С годом:", book1);
console.log("Без года:", book2);
console.log(".....3.....");
console.log("Площадь круга (радиус 5):", calculateArea('circle', 5));
console.log("Площадь квадрата (сторона 4):", calculateArea('square', 4));
console.log(".....4.....");
console.log("active ->", getStatusColor('active'));
console.log("inactive ->", getStatusColor('inactive'));
console.log("new ->", getStatusColor('new'));
console.log(".....5.....");
console.log("capitalizeFirst:", capitalizeFirst("hello world"));
console.log("trimAndFormat:", trimAndFormat("  test string  ", true));
console.log(".....6.....");
console.log("Числа:", getFirstElement([1, 10, 100]));
console.log("Строки:", getFirstElement(["a", "b", "c"]));
console.log("Пустой массив:", getFirstElement([]));
console.log(".....7.....");
const items = [
    { id: 1, name: "Андрей" },
    { id: 2, name: "Никита" },
    { id: 3, name: "Ванч" }
];
console.log("Найден id=2:", findById(items, 2));
console.log("Не найден id=99:", findById(items, 99));
