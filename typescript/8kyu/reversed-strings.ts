/*
Description:
Complete the solution so that it reverses the string passed into it.
*/

function solution(str: string): string {
  let result = "";

  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }
  return result;
}

console.log(solution("world")); //Output: dlrow
