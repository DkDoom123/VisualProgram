import { readFile, writeFile } from 'node:fs/promises';

export function csvToJSON(input: string[], delimiter: string): Record<string, string | number>[] {
    if (!input || input.length === 0) {
        throw new Error('Входной массив пуст');
    }

    if (!delimiter || typeof delimiter !== 'string') {
        throw new Error('Некорректный разделитель');
    }

    const headers = input[0].split(delimiter);
    
    if (headers.length === 0) {
        throw new Error('Заголовки не найдены');
    }

    const result: Record<string, string | number>[] = [];

    for (let i = 1; i < input.length; i++) {
        const values = input[i].split(delimiter);
        
        if (values.length !== headers.length) {
            throw new Error(`Строка ${i + 1}: несоответствие количества столбцов. Ожидалось ${headers.length}, получено ${values.length}`);
        }

        const obj: Record<string, string | number> = {};
        
        for (let j = 0; j < headers.length; j++) {
            const value = values[j];
            const numValue = Number(value);
            obj[headers[j]] = isNaN(numValue) || value === '' ? value : numValue;
        }
        
        result.push(obj);
    }

    return result;
}

export async function formatCSVFileToJSONFile(
    input: string, 
    output: string, 
    delimiter: string
): Promise<void> {
    try {
        const data = await readFile(input, 'utf-8');
        
        const lines = data.split('\n').filter(line => line.trim() !== '');
        
        if (lines.length === 0) {
            throw new Error('Входной файл пуст');
        }

        const jsonData = csvToJSON(lines, delimiter);
        
        await writeFile(output, JSON.stringify(jsonData, null, 2), 'utf-8');
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(`Ошибка обработки файла: ${error.message}`);
        }
        throw new Error('Произошла неизвестная ошибка');
    }
}