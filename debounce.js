// Regular debounce implementation
const debounce = (fn, time) => {
    let timeOut;
    return function () {
      const func = () => {
        fn.apply(this, arguments);
      };
      clearTimeout(timeOut);
      timeOut = setTimeout(func, time);
    };
  };
  
  // Enhanced debounce with options for leading and trailing execution
  const opDebounce = (func, delay, options) => {
    if (options == undefined) return debounce(func, delay);
    
    const leading = options.leading ? true : false;
  
    return (...args) => {
      let timeout = null;
      let cooldown = false;
  
      const debouncedFunction = () => {
        if (leading) {
          // Handle the leading edge
          if (!cooldown) {
            // If not in cooldown, execute the function immediately
            func(...args);
            cooldown = true;
            // Set the cooldown period for `delay` milliseconds
            timeout = setTimeout(() => {
              cooldown = false;
            }, delay);
          }
        } else {
          // Handle the trailing edge (default debounce behavior)
          if (timeout !== null) clearTimeout(timeout);
          timeout = setTimeout(() => {
            func(...args);
          }, delay);
        }
      };
  
      debouncedFunction();
    };
  };
  
  // Example usage
  const add = (x) => console.log('Called with:', x);
  
  const run = async (debouncedFunc, { delay, count }) => {
    for (let i = 0; i < count; i++) {
      debouncedFunc(i);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  };
 