function capitalizeFirstCharacter(string) {
  const list = string.split("");
  list[0] = list[0].toUpperCase();
  return list.join("");
}

function reverseString(string) {
  const list = string.split("");
  const reversed = list.reverse();
  return reversed.join("");
}

const calculator = {
  add(a, b) {
    return a + b;
  },
  subtract(a, b) {
    return a - b;
  },
  divide(a, b) {
    return a / b;
  },
  multiply(a, b) {
    return a * b;
  },
};

function isAlpha(ch) {
  return /^[A-Z]$/i.test(ch);
}

function caesarCipher(string, num) {
  if (!string) return "";
  let encryptedCodes = [];
  for (let i = 0; i < string.length; i++) {
    let charCode = string.charCodeAt(i);
    if (isAlpha(string[i])) charCode += num;
    encryptedCodes.push(charCode);
  }
  return String.fromCharCode(...encryptedCodes);
}

function getArrayAverageNum(array) {
  let sum = 0;
  array.forEach((num) => (sum += num));
  return sum / array.length;
}

function analyzeArray(array) {
  const result = {
    average: getArrayAverageNum(array),
    min: Math.min(...array),
    max: Math.max(...array),
    length: array.length,
  };
  return result;
}

export {
  capitalizeFirstCharacter,
  reverseString,
  calculator,
  caesarCipher,
  analyzeArray,
};
