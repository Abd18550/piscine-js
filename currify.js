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
  
 //abd