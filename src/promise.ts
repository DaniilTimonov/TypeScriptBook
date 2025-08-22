import { readFile } from 'fs';

function readFilePromise(path: string): Promise<string> {
    return new Promise((resolve, reject) => {
        readFile(path, (error, result) => {
            if (error) {
                reject(error);
            } else {
                resolve(result.toString());
            }
        });
    });
}

// Укажите путь к файлу, который необходимо прочитать
readFilePromise('C:/Users/Timonov.D/Documents/text.txt')
    .then(content => {
        console.log(content); // Здесь вы можете обработать содержимое файла
    })
    .catch(error => {
        console.error('Error reading file:', error);
    });