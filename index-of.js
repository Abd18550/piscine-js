function indexOf(arr, str, fromindex = 0) {
    for (let i = fromindex; i < arr.length; i++) {
        if (arr[i]===str) {
            return i;
        }
    }
    return -1
}

function lastIndexOf(arr, str, fromindex = (arr.length-1)) {
    for (let i = fromindex; i >=0; i--) {
        if (arr[i]===str) {
            return i;
        }
    }
    return -1
}

function includes(arr, str, fromindex = 0) {
    let idx = -1
    for (let i = fromindex; i < arr.length; i++) {
        if (arr[i]===str) {
            idx = i;
        }
    }
    if (idx >= 0) {
        return true;
    }else{
        return false;
    }
}

