function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
function reverseString(str) {
  return str.split("").reverse().join("");
}

function calculator(operation, num1, num2) {
  switch (operation) {
    case "add":
      return num1 + num2;
    case "subtract":
      return num1 - num2;
    case "multiply":
      return num1 * num2;
    case "divide":
      return num1 / num2;
    default:
      throw new Error("Invalid operation");
  }
}

function caesarCipher(text, shift) {
  let result = "";
  const rawAlphabet = "abcdefghijklmnopqrstuvwxyz";

  for (let char of text) {
    const alphabet =
      char === char.toUpperCase() ? rawAlphabet.toUpperCase() : rawAlphabet;
    if (alphabet.includes(char)) {
      let index = alphabet.indexOf(char);
      let newIndex = index + shift;
      newIndex = newIndex % 26;
      result += alphabet[newIndex];
    } else {
      result += char;
    }
  }
  return result;
}

function analyzeArray(arr) {
  let avg = arr.reduce((acc, val) => acc + val, 0) / arr.length;
  let min = Math.min(...arr);
  let max = Math.max(...arr);
  let length = arr.length;
  return { avg, min, max, length };
}

export { capitalize, reverseString, calculator, caesarCipher, analyzeArray };
