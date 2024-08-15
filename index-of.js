function indexOf(arr, str) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]===str) {
            return i;
        }
    }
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

