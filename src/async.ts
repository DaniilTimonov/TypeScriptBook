setTimeout(() => console.info('A'), 1)
setTimeout(() => console.info('B'), 2)
console.info('C')

function readFile(
 path: string,
 options: {encoding: string, flag?: string},
 callback: (err: Error | null, data: string | null) => void
): void