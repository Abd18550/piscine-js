function indexOf(arr, str, fromindex = 0) {
    for (let i = fromindex; i < arr.length; i++) {
        if (arr[i]===str) {
            return i;
        }
    }
    return -1
}

function lastIndexOf(arr, str) {
    let idx = arr.lastIndexOf(str)
    return str[idx];
}

function includes(arr, str) {
    let idx = arr.indexOf(str)
    if (idx >= 0) {
        return true;
    }else{
        return false;
    }
}

