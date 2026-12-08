/*
Complete the function that accepts a string parameter, and reverses each word in the string. All spaces in the string should be retained.
*/

export function reverseWords(str: string): string {
  let words = str.split(" ");
  let revWords = words.map((word) => word.split("").reverse().join(""));
  return revWords.join(" ");
}

console.log(reverseWords("This is an example!")); // Output: "sihT si na !elpmaxe"
