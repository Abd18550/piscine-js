function forEach(array,callback){
    if (!Array.isArray(array)||typeof callback!=='function'){
    throw new TypeError('Invalid arguments')
    }
    for(let i=0;i<array.length;i++){
      callback(array[i],i,array);
    }
    }
    const arr = [1, 2, 3];
    const result = [];
    forEach(arr, value => result.push(value));
    console.log(result); 
    