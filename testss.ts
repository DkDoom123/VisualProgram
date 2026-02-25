import { csvToJSON, formatCSVFileToJSONFile } from './main';

const csvData = [
    "p1;p2;p3;p4",
    "1;A;b;c",
    "2;B;v;d"
];
const jsonResult = csvToJSON(csvData, ';');
console.log('CSV to JSON result:', JSON.stringify(jsonResult, null, 2));

async function example() {
    try {
        await formatCSVFileToJSONFile('data.csv', 'data.json', ';');
        console.log('File converted successfully!');
    } catch (error) {
        if (error instanceof Error) {
            console.error('Error:', error.message);
        }
    }
}

example();