//npx tsx find-numbers-divisible-by-number.ts

export function divisibleBy(numbers: number[], divisor: number): number[] {
  return numbers.filter((nums) => nums % divisor === 0);
}

console.log(divisibleBy([1, 2, 3, 4, 5, 6], 2)); //Output [2, 4, 6]
