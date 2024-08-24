// Function to calculate the sum of an array of numbers with an optional initial value
function adder(array, initialValue = 0) {
    return array.reduce((sum, num) => sum + num, initialValue);
  }
  // Function to add or multiply elements based on whether they are odd or even
  function sumOrMul(array, initialValue = 0) {
    return array.reduce((acc, num) => {
      if (num % 2 === 0) {
        return acc * num;
      } else {
        return acc + num;
      }
    }, initialValue);
  }
  // Function to execute an array of functions using reduce
  function funcExec(array, initialValue) {
    return array.reduce((acc, func) => func(acc), initialValue);
  }
  // Example Usage
  // Adder Function
  console.log(adder([1, 2, 3, 4])); // -> 10
  console.log(adder([9, 24, 7, 11, 3], 10)); // -> 54
  // SumOrMul Function
  console.log(sumOrMul([1, 2, 3, 5, 8], 5)); // -> 160
  // FuncExec Function
  const addOne = x => x + 1;
  const multiplyByTwo = x => x * 2;
  const subtractThree = x => x - 3;
  console.log(funcExec([addOne, multiplyByTwo, subtractThree], 5)); // -> 9