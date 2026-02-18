import { describe, it, expect } from 'vitest';
import { createUser, createBook, calculateArea, getStatusColor, capitalizeFirst, trimAndFormat, getFirstElement, findById } from './main';

describe('createUser - создание пользователя', () => {
    it('должен создать пользователя со всеми параметрами', () => {
        const user = createUser(1, 'Вася', 'Vasya14@mail.com', true);
        expect(user).toEqual({ id: 1, name: 'Вася', email: 'Vasya14@mail.com', isActive: true });
    });

    it('должен создать пользователя без email', () => {
        const user = createUser(2, 'Никитка');
        expect(user).toEqual({ id: 2, name: 'Никитка', email: undefined, isActive: true });
    });

    it('должен создать неактивного пользователя', () => {
        const user = createUser(3, 'Андрей', 'Andrew@mail.com', false);
        expect(user).toEqual({ id: 3, name: 'Андрей', email: 'Andrew@mail.com', isActive: false });
    });
});

describe('createBook - создание книги', () => {
    it('должен создать книгу со всеми полями', () => {
        const book = createBook({ title: 'Тестовая книга', author: 'Автор', year: 2024, genre: 'fiction' });
        expect(book).toEqual({ title: 'Тестовая книга', author: 'Автор', year: 2024, genre: 'fiction' });
    });

    it('должен создать книгу без года', () => {
        const book = createBook({ title: 'Тестовая книга', author: 'Автор', genre: 'non-fiction' });
        expect(book).toEqual({ title: 'Тестовая книга', author: 'Автор', genre: 'non-fiction' });
    });
});

describe('calculateArea - вычисление площади', () => {
    it('должен правильно вычислять площадь круга', () => {
        expect(calculateArea('circle', 5)).toBeCloseTo(Math.PI * 25);
    });

    it('должен правильно вычислять площадь квадрата', () => {
        expect(calculateArea('square', 5)).toBe(25);
    });
});

describe('getStatusColor - получение цвета статуса', () => {
    it('должен возвращать зеленый для активного статуса', () => {
        expect(getStatusColor('active')).toBe('green');
    });

    it('должен возвращать красный для неактивного статуса', () => {
        expect(getStatusColor('inactive')).toBe('red');
    });

    it('должен возвращать синий для нового статуса', () => {
        expect(getStatusColor('new')).toBe('blue');
    });
});

describe('capitalizeFirst - первая буква заглавная', () => {
    it('должен делать первую букву заглавной', () => {
        expect(capitalizeFirst('привет')).toBe('Привет');
    });

    it('должен преобразовывать всю строку в верхний регистр если указано true', () => {
        expect(capitalizeFirst('привет', true)).toBe('ПРИВЕТ');
    });
});

describe('trimAndFormat - обрезка пробелов и форматирование', () => {
    it('должен обрезать пробелы в начале и конце', () => {
        expect(trimAndFormat('  привет мир  ')).toBe('привет мир');
    });

    it('должен обрезать пробелы и преобразовать в верхний регистр', () => {
        expect(trimAndFormat('  привет мир  ', true)).toBe('ПРИВЕТ МИР');
    });
});

describe('getFirstElement - получение первого элемента', () => {
    it('должен возвращать первый элемент массива', () => {
        expect(getFirstElement([1, 2, 3])).toBe(1);
        expect(getFirstElement(['а', 'б', 'в'])).toBe('а');
    });

    it('должен возвращать undefined для пустого массива', () => {
        expect(getFirstElement([])).toBeUndefined();
    });
});

describe('findById - поиск по идентификатору', () => {
    const элементы = [
        { id: 1, name: 'Элемент 1' },
        { id: 2, name: 'Элемент 2' },
        { id: 3, name: 'Элемент 3' }
    ];

    it('должен находить элемент по id', () => {
        expect(findById(элементы, 2)).toEqual({ id: 2, name: 'Элемент 2' });
    });

    it('должен возвращать undefined если элемент не найден', () => {
        expect(findById(элементы, 99)).toBeUndefined();
    });
});