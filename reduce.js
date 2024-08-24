function fold(array, callback,accumulator) {
    if (!Array.isArray(array) || typeof callback !== 'function') {
      throw new TypeError('Invalid arguments');
    }
    let acc =accumulator;
    for (let i = 0; i < array.length; i++){
      acc=callback(acc,array[i]);
    }
    return acc;
  }
  function foldRight(array, callback,accumulator) {
    if (!Array.isArray(array) || typeof callback !== 'function') {
      throw new TypeError('Invalid arguments');
    }
    let acc = accumulator;
    for (let i = array.length - 1; i >= 0; i--) {
      acc = callback(acc, array[i]);
    }
    return acc;
  }
  function reduce(array, callback ,accumulator) {
    if (!Array.isArray(array) || typeof callback !== 'function') {
      throw new TypeError('Invalid arguments');
    }
    if (array.length === 0) {
      throw new Error('Reduce of empty array with no initial value');
    }
    let acc = array[0];
    for (let i = 1; i < array.length; i++) {
      acc = callback(acc, array[i]);
    }
    return acc;
  }
  function reduceRight(array, callback,accumulator) {
    if (!Array.isArray(array) || typeof callback !== 'function') {
      throw new TypeError('Invalid arguments');
    }
    if (array.length === 0) {
      throw new Error('Reduce of empty array with no initial value');
    }
    let acc = array[array.length - 1];
    for (let i = array.length - 2; i >= 0; i--) {
      acc = callback(acc, array[i]);
    }
    return acc;
  }