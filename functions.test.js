import expect from "expect";
import {
  reverseString,
  capitalizeFirstCharacter,
  calculator,
  caesarCipher,
  analyzeArray,
} from "./functions";

test("capitalize first character", () => {
  expect(capitalizeFirstCharacter("string")).toBe("String");
});

test("reverse string", () => {
  expect(reverseString("reverse string")).toBe("gnirts esrever");
  expect(reverseString("string")).toBe("gnirts");
});

test("calculator functions", () => {
  expect(calculator.add(6, 7)).toBe(13);
  expect(calculator.subtract(7, 6)).toBe(1);
  expect(calculator.divide(100, 25)).toBe(4);
  expect(calculator.multiply(7, 6)).toBe(42);
});

test("ceasar cipher", () => {
  expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
  expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});

test("analyze array", () => {
  const expected = {
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  };
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual(expected);
});
