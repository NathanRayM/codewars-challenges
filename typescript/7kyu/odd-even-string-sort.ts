/*
Description:
Given a string s, your task is to return another string such that even-indexed and odd-indexed characters of s are grouped and the groups are space-separated. Even-indexed group comes as first, followed by a space, and then by the odd-indexed part.
*/

export function sortMyString(s: string): string {
  const letters = s.split("");
  let even = letters.filter((_, index) => index % 2 === 0).join("");
  let odd = letters.filter((_, index) => index % 2 !== 0).join("");

  return `${even} ${odd}`;
}

console.log(sortMyString("CodeWars")); //Output: "CdWr oeas"
