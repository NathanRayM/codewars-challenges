function highAndLow(numbers: string): string {
  let numsArr = numbers.split(" ").map(Number);
  let max = Math.max(...numsArr);
  console.log(max);
  let min = Math.min(...numsArr);

  return `${max} ${min}`;
}

console.log(highAndLow("1 2 3 4 5"));
