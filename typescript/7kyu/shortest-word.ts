/*
Description:
Simple, given a string of words, return the length of the shortest word(s).

String will never be empty and you do not need to account for different data types.


*/

export function findShort(s: string): number {
  let words = s.split(" ");
  let result = words.reduce((a, b) => (b.length < a.length ? b : a));
  return result.length;
}

console.log(findShort("bitcoin take over the world maybe who knows perhaps")); // Output: 3
