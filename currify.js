function currify(fn) {
    // Determine the number of arguments the function expects
    const arity = fn.length;
  
    return function curried(...args) {
      // If the number of provided arguments matches the arity, call the original function
      if (args.length >= arity) {
        return fn(...args);
      } else {
        // Otherwise, return a new function that accepts the remaining arguments
        return function (...nextArgs) {
          return curried(...args, ...nextArgs);
        };
      }
    };
  }
  
  // Example usage:
  
  const mult2 = (el1, el2) => el1 * el2;
  console.log(mult2(2, 2)); // result expected 4
  
  const mult2Curried = currify(mult2);
  
  console.log(mult2Curried(2)(2)); // result expected 4
  