import { describe, it, expect, vi, beforeEach } from 'vitest';
import * as main from './main';

vi.mock('node:fs/promises', () => ({
    readFile: vi.fn(),
    writeFile: vi.fn()
}));

import { readFile, writeFile } from 'node:fs/promises';

describe('csvToJSON', () => {
    it('должен правильно преобразовывать CSV в JSON', () => {
        const input = ["p1;p2;p3:p4", "1;A;b;c", "2;B;v;d"];
        const result = main.csvToJSON(input, ';');
        
        expect(result).toEqual([
            { p1: 1, p2: 'A', p3: 'b', 'p3:p4': 'c' },
            { p1: 2, p2: 'B', p3: 'v', 'p3:p4': 'd' }
        ]);
    });

    it('должен выбрасывать ошибку при несоответствии столбцов', () => {
        const input = ['p1;p2;p3', '1;A'];
        expect(() => main.csvToJSON(input, ';')).toThrow();
    });

    it('должен выбрасывать ошибку при пустом входном массиве', () => {
        expect(() => main.csvToJSON([], ';')).toThrow();
    });
});

describe('formatCSVFileToJSONFile', () => {
    const mockReadFile = readFile as unknown as ReturnType<typeof vi.fn>;
    const mockWriteFile = writeFile as unknown as ReturnType<typeof vi.fn>;

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('должен читать CSV и записывать JSON с правильными параметрами', async () => {
        const mockCSVContent = 'p1;p2;p3\n1;A;b\n2;B;v';
        mockReadFile.mockResolvedValue(mockCSVContent);

        await main.formatCSVFileToJSONFile('input.csv', 'output.json', ';');

        expect(mockReadFile).toHaveBeenCalledWith('input.csv', 'utf-8');
        
        expect(mockWriteFile).toHaveBeenCalledWith(
            'output.json',
            JSON.stringify([
                { p1: 1, p2: 'A', p3: 'b' },
                { p1: 2, p2: 'B', p3: 'v' }
            ], null, 2),
            'utf-8'
        );
    });

    it('должен выбрасывать ошибку при проблемах с чтением файла', async () => {
        mockReadFile.mockRejectedValue(new Error('Файл не найден'));

        await expect(
            main.formatCSVFileToJSONFile('input.csv', 'output.json', ';')
        ).rejects.toThrow();
    });
});