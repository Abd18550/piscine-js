function filter(array, callback) {
    if (!Array.isArray(array) || typeof callback !== 'function') {
      throw new TypeError('Invalid arguments');
    }
    const res = [];
    for (let i = 0; i < array.length; i++) {
      if (callback(array[i],i,array)){
         res.push(array[i]);
      }
    }
    return res;
  }
  function reject(array, callback) {
    if (!Array.isArray(array) || typeof callback !== 'function') {
      throw new TypeError('Invalid arguments');
    }
    const res = [];
    for (let i = 0; i < array.length; i++) {
      if (!callback(array[i],i,array)){
         res.push(array[i]);
      }
    }
    return res;
  }
  function partition(array, callback) {
    if (!Array.isArray(array) || typeof callback !== 'function') {
      throw new TypeError('Invalid arguments');
    }
    const pass =[];
    const  fail = [];
    for (let i = 0; i < array.length; i++) {
      if (callback(array[i],i,array)){
        pass.push(array[i]);
      }else{
        fail.push(array[i]);
      }
    }
    return [pass,fail];
  }