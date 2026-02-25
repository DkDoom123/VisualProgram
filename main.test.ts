// main.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { csvToJSON, formatCSVFileToJSONFile } from './main';
import { readFile, writeFile } from 'node:fs/promises';

vi.mock('node:fs/promises', () => ({
    readFile: vi.fn(),
    writeFile: vi.fn()
}));

describe('csvToJSON', () => {
    // 1. ТЕСТ НА КОРРЕКТНЫЕ ДАННЫЕ (пример из задания)
    it('should convert CSV to JSON correctly', () => {
        const input = ["p1;p2;p3:p4", "1;A;b;c", "2;B;v;d"];
        const result = csvToJSON(input, ';');
        
        expect(result).toEqual([
            { p1: 1, p2: 'A', p3: 'b', 'p3:p4': 'c' },
            { p1: 2, p2: 'B', p3: 'v', 'p3:p4': 'd' }
        ]);
    });

    // 2. ТЕСТ НА НЕСООТВЕТСТВИЕ КОЛИЧЕСТВА СТОЛБЦОВ
    it('should throw error when column count mismatch', () => {
        const input = ['p1;p2;p3', '1;A'];
        expect(() => csvToJSON(input, ';')).toThrow();
    });

    // 3. ТЕСТ НА ПУСТОЙ ВХОДНОЙ МАССИВ
    it('should throw error on empty input', () => {
        expect(() => csvToJSON([], ';')).toThrow();
    });
});

describe('formatCSVFileToJSONFile', () => {
    const mockReadFile = readFile as unknown as ReturnType<typeof vi.fn>;
    const mockWriteFile = writeFile as unknown as ReturnType<typeof vi.fn>;

    beforeEach(() => {
        vi.clearAllMocks();
    });

    // 4. ТЕСТ НА УСПЕШНОЕ ПРЕОБРАЗОВАНИЕ (с моками readFile/writeFile)
    it('should read CSV and write JSON with correct parameters', async () => {
        const mockCSVContent = 'p1;p2;p3\n1;A;b\n2;B;v';
        mockReadFile.mockResolvedValue(mockCSVContent);

        await formatCSVFileToJSONFile('input.csv', 'output.json', ';');

        // Проверяем, что readFile вызван правильно
        expect(mockReadFile).toHaveBeenCalledWith('input.csv', 'utf-8');
        
        // Проверяем, что writeFile вызван с правильными параметрами
        expect(mockWriteFile).toHaveBeenCalledWith(
            'output.json',
            JSON.stringify([
                { p1: 1, p2: 'A', p3: 'b' },
                { p1: 2, p2: 'B', p3: 'v' }
            ], null, 2),
            'utf-8'
        );
    });

    // 5. ТЕСТ НА ОШИБКУ (файл не найден)
    it('should throw error when file reading fails', async () => {
        mockReadFile.mockRejectedValue(new Error('File not found'));

        await expect(
            formatCSVFileToJSONFile('input.csv', 'output.json', ';')
        ).rejects.toThrow();
    });
});