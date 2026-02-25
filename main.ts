// main.ts
import { readFile, writeFile } from 'node:fs/promises';

/**
 * Преобразует CSV данные в массив объектов JSON
 * @param input - массив строк CSV (первая строка - заголовки)
 * @param delimiter - разделитель столбцов
 * @returns массив объектов с данными
 * @throws Error при некорректном формате
 */
export function csvToJSON(input: string[], delimiter: string): Record<string, string | number>[] {
    if (!input || input.length === 0) {
        throw new Error('Input array is empty');
    }

    if (!delimiter || typeof delimiter !== 'string') {
        throw new Error('Invalid delimiter');
    }

    // Получаем заголовки из первой строки
    const headers = input[0].split(delimiter);
    
    if (headers.length === 0) {
        throw new Error('No headers found');
    }

    const result: Record<string, string | number>[] = [];

    // Обрабатываем строки данных
    for (let i = 1; i < input.length; i++) {
        const values = input[i].split(delimiter);
        
        // Проверяем соответствие количества столбцов
        if (values.length !== headers.length) {
            throw new Error(`Row ${i + 1}: column count mismatch. Expected ${headers.length}, got ${values.length}`);
        }

        const obj: Record<string, string | number> = {};
        
        for (let j = 0; j < headers.length; j++) {
            const value = values[j];
            // Пытаемся преобразовать в число, если это возможно
            const numValue = Number(value);
            obj[headers[j]] = isNaN(numValue) || value === '' ? value : numValue;
        }
        
        result.push(obj);
    }

    return result;
}

/**
 * Читает CSV файл, преобразует в JSON и записывает в выходной файл
 * @param input - путь к входному CSV файлу
 * @param output - путь к выходному JSON файлу
 * @param delimiter - разделитель столбцов
 * @returns Promise, который завершается при успешной записи
 */
export async function formatCSVFileToJSONFile(
    input: string, 
    output: string, 
    delimiter: string
): Promise<void> {
    try {
        // Читаем входной файл
        const data = await readFile(input, 'utf-8');
        
        // Разбиваем содержимое на строки (удаляем пустые строки)
        const lines = data.split('\n').filter(line => line.trim() !== '');
        
        if (lines.length === 0) {
            throw new Error('Input file is empty');
        }

        // Преобразуем в JSON
        const jsonData = csvToJSON(lines, delimiter);
        
        // Записываем результат с форматированием (2 пробела для читаемости)
        await writeFile(output, JSON.stringify(jsonData, null, 2), 'utf-8');
    } catch (error) {
        // Пробрасываем ошибку с понятным сообщением
        if (error instanceof Error) {
            throw new Error(`Failed to process file: ${error.message}`);
        }
        throw new Error('Unknown error occurred');
    }
}