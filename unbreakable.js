function split(str, separator) {
    let resarr = []
    let start = 0 
    let end = str.length
    if (typeof(separator) === 'undefined') {
        return str;
    }
    if (separator === '') {
        for (let i = 0; i < str.length; i++) {
            result = result + str[i]
        }
        return result;
    }
    for (let i = 0; i < str.length; i++) {
        if (str.slice(i, i + separator.length) === separator) {
            resarr.push(str.slice(start, i))
            i = i + separator.length - 1
            start = i + 1
        }
    }
    resarr.push(str.slice(start,end))
    return resarr;
    

}

function join(arr, separator) {
    let result = '';
    for (let i = 0; i < arr.length; i++) {
        result += arr[i];
        if (i < arr.length - 1) {
            result += separator;
        }
    }
    return result;
  }
//   let strs = "abd-  is the- best- "
//   console.log(split(strs, "- "))