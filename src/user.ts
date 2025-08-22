import * as readline from 'readline';

type UserTextEvent = { value: string; key: string }
type UserMouseEvent = { value: [number, number] }
type UserEvent = UserTextEvent | UserMouseEvent

function handle(event: UserEvent) {
  if (typeof event.value === 'string') {
    console.log(`Key pressed: ${(event as UserTextEvent).key}`); // Выводим нажатую клавишу
    return;
  }
  console.log(`Mouse coordinates: ${event.value}`); // Выводим координаты мыши
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.emitKeypressEvents(process.stdin);
if (process.stdin.isTTY) {
  process.stdin.setRawMode(true);
}

process.stdin.on('keypress', (str, key) => {
  if (key.sequence === '\u0003') { // Ctrl+C
    process.exit();
  } else if (key.name === 'return') {
    console.log('Enter key pressed');
  } else if (key.name === 'shift') {
    console.log('Shift key pressed');
  } else {
    const textEvent: UserTextEvent = { value: str, key: key.name || str };
    handle(textEvent);
  }
});

console.log('Press any key (Ctrl+C to exit)...');