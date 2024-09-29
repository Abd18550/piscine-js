const debounce = (fn, wait) => {
    let timeout;
    return function (...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => fn.apply(this, args), wait);
    };
  };
  const opDebounce = (func, delay, options = {}) => {
    let timeout = null;
    let lastCall = null;
    return function (...args) {
      const now = Date.now();
      const invokeImmediately = options.leading && !timeout;
      const later = () => {
        timeout = null;
        if (!options.leading || (options.leading && lastCall !== now)) {
          func.apply(this, args);
        }
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, delay);
      if (invokeImmediately) {
        func.apply(this, args);
      }
      lastCall = now;
    };
  };