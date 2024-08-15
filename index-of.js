function indexOf(arr, str) {
    return arr.indexOf(str);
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

