"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readline = require("readline");
function handle(event) {
    if (typeof event.value === 'string') {
        console.log("Key pressed: ".concat(event.key)); // Выводим нажатую клавишу
        return;
    }
    console.log("Mouse coordinates: ".concat(event.value)); // Выводим координаты мыши
}
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
readline.emitKeypressEvents(process.stdin);
if (process.stdin.isTTY) {
    process.stdin.setRawMode(true);
}
process.stdin.on('keypress', function (str, key) {
    if (key.sequence === '\u0003') { // Ctrl+C
        process.exit();
    }
    else if (key.name === 'return') {
        console.log('Enter key pressed');
    }
    else if (key.name === 'shift') {
        console.log('Shift key pressed');
    }
    else {
        var textEvent = { value: str, key: key.name || str };
        handle(textEvent);
    }
});
console.log('Press any key (Ctrl+C to exit)...');
