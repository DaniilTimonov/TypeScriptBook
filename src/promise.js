"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var fs_1 = require("fs");
function readFilePromise(path) {
    return new Promise(function (resolve, reject) {
        (0, fs_1.readFile)(path, function (error, result) {
            if (error) {
                reject(error);
            }
            else {
                resolve(result.toString());
            }
        });
    });
}
// Укажите путь к файлу, который необходимо прочитать
readFilePromise('C:/Users/Timonov.D/Documents/text.txt')
    .then(function (content) {
    console.log(content); // Здесь вы можете обработать содержимое файла
})
    .catch(function (error) {
    console.error('Error reading file:', error);
});
