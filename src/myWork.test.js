import {
  capitalize,
  reverseString,
  calculator,
  caesarCipher,
  analyzeArray,
} from "./myWork";

test("Capitalize first letter of word", () => {
  expect(capitalize("mufaka")).toBe("Mufaka");
});

test("Reverse a word", () => {
  expect(reverseString("mufaka")).toBe("akafum");
});

test("should return correct operation with input numbers", () => {
  expect(calculator("multiply", 5, 1)).toBe(5);
});

test("should return same string but shifted by input number", () => {
  expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});

test("takes an array of num and returns avg min max length", () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
    avg: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});
