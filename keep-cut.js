function cutFirst(str) {
    let res = ""
    for (let i = 2; i < str.length; i++) {
        res = res + str[i]
    }
    return res;
}

function cutLast(str) {
    let res = ""
    for (let i = 0; i < str.length-2; i++) {
        res = res + str[i]
    }
    return res;
}

function cutFirstLast(str) {
    let res = ""
    for (let i = 2; i < str.length-2; i++) {
        res = res + str[i]
    }
    return res;
}

function keepFirst(str) {
    if (str.length == 1) {
        return str[0]
    }
    let res = str[0] + str[1]
    return res;
}

function keepLast(str) {
    if (str.length == 1) {
        return str[0]
    }
    let res = str[str.length-2] + str[str.length-1]
    return res;
}

function keepFirstLast(str) {
    if (str.length == 1) {
        let res = str[0] 
        return res;
        }
    if (str.length == 2) {
    let res = str[0] + str[1]
    return res;
    }
    if (str.length == 3) {
        let res = str[0] + str[1] + str[2]
        return res;
    }
    let res = str[0] + str[1] + str[str.length-2] + str[str.length-1]
    return res;
}