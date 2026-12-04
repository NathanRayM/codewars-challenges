/*
Description:
ASC Week 1 Challenge 5 (Medium #2)
Create a function that takes a 2D array as an input, and outputs another array that contains the average values for the numbers in the nested arrays at the corresponding indexes.

Note: the function should also work with negative numbers and floats.
*/

function avgArray(arr) {
  let sum = arr[0].map((_, col) =>
    arr.reduce((sum, row) => sum + row[col] / arr.length, 0)
  );

  return sum;
}

console.log(
  avgArray([
    [1, 2, 3, 4],
    [5, 6, 7, 8],
  ])
); // Output: [ 3, 4, 5, 6 ]

console.log(
  avgArray([
    [2, 3, 9, 10, 7],
    [12, 6, 89, 45, 3],
    [9, 12, 56, 10, 34],
    [67, 23, 1, 88, 34],
  ])
); // Output: [ 22.5, 11, 38.75, 38.25, 19.5 ]
