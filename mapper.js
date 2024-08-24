function map(array, callback) {
    if (!Array.isArray(array) || typeof callback !== 'function') {
      throw new TypeError('Invalid arguments');
    }
    const res = [];
    for (let i = 0; i < array.length; i++) {
      res.push(callback(array[i], i, array));
    }
    return res;
  }
  function flatMap(array, callback) {
    if (!Array.isArray(array) || typeof callback !== 'function') {
      throw new TypeError('Invalid arguments');
    }
    const res = [];
    for (let i = 0; i < array.length; i++) {
      const mapped = callback(array[i], i, array);
      if (!Array.isArray(mapped)) {
        
        res.push(mapped);
      } else {
        res.push(...mapped);
      }
    }
    return res;
  }
  const incrementByOne = (n) => [n + 1];
  const ctx = {
    mixed: [100, -10, 20, -95, 85, 1000, 35890, 110]
  };
  console.log(flatMap(ctx.mixed, incrementByOne));