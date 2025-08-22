"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getNextDay(w) {
    switch (w) {
        case 'Mon': return 'Tue';
        case 'Wed': return 'Thu';
    }
}
console.log(getNextDay('Wed'));
