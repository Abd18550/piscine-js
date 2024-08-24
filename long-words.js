function longWords(arr){
    return arr.every(item =>typeof item==='string'&& item.length>=5);
  }
  function oneLongWord(arr){
    return arr.some( item => typeof item==='string'&& item.length >=10);
  }
  function noLongWords(arr){
    console.log("Array being checked:", arr); 
    return arr.every(item => {
        const result = typeof item !== 'string' || item.length < 7;
        console.log(`Checking item: ${item}, result: ${result}`); 
        return result;
    });
  }