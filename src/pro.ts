// Create a namespace to ensure module context
export {};

function tuple<T, U>(a: T, b: U): [T, U] {
  return [a, b];
}

// Adding the zip method to Array prototype
Array.prototype.zip = function <T, U>(
  this: T[],
  list: U[]
): [T, U][] {
  return this.map((v, k) => [v, list[k]]);
};

declare global {
  interface Array<T> {
    zip<U>(list: U[]): [T, U][];
  }
}