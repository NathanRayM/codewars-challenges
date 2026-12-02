/*
Description:
Your task is to take a given range and return an array of the prime numbers in that range.

You will write a function with the following parameters:

start is the integer from which your range starts. (inclusive)

end is the integer at which your range ends. (inclusive)

If the range does not contain any prime numbers return an empty value in your language (for example null / None / nil).
*/

function primes(start, end) {
  let nums = [];

  for (let i = start; i <= end; i++) {
    nums.push(i);
  }

  const primes = nums.filter((num) => {
    if (num < 2) return false;

    for (let j = 2; j <= Math.sqrt(num); j++) {
      if (num % j === 0) {
        return false;
      }
    }
    return true;
  });
  return primes.length === 0 ? null : primes;
}

console.log(primes(1, 10)); // Output: [ 2, 3, 5, 7 ]
console.log(primes(8, 10)); // Output: null
