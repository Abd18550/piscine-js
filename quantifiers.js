function every(array, callback,) {
    if (!Array.isArray(array) || typeof callback !== 'function') {
      throw new TypeError('Invalid arguments');
    }
    for (let i = 0; i < array.length; i++) {
      if (!callback(array[i],i,array)){
        return false;
      }
  }
  return true;
  }
  function some(array, callback,) {
    if (!Array.isArray(array) || typeof callback !== 'function') {
      throw new TypeError('Invalid arguments');
    }
    for (let i = 0; i < array.length; i++) {
      if (callback(array[i],i,array)){
        return true;
      }
    }
    return false;
  }
  function none(array, callback,) {
    if (!Array.isArray(array) || typeof callback !== 'function') {
      throw new TypeError('Invalid arguments');
    }
    for (let i = 0; i < array.length; i++) {
      if (callback(array[i],i,array)){
        return false;
      }
    }
    return true;
  }