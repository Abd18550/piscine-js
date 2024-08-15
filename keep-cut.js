function cutFirst(str) {
    if (str.length <= 2) {
        return "";
    }
    if (str.length === 2) {
        return "";
    }
    let res = ""
    for (let i = 2; i < str.length; i++) {
        res = res + str[i]
    }
    return res;
}

function cutLast(str) {
    if (str.length < 2) {
        return res;
    }
    if (str.length === 2) {
        return "";
    }
    let res = ""
    for (let i = 0; i < str.length-2; i++) {
        res = res + str[i]
    }
    return res;
}

function cutFirstLast(str) {
    if (str.length < 4) {
        return str;
    }
    if (str.length === 4) {
        return "";
    }
    let res = ""
    for (let i = 2; i < str.length-2; i++) {
        res = res + str[i]
    }
    return res;
}

function keepFirst(str) {
    let res = str[0] + str[1]
    return res;
}

function keepLast(str) {
    let res = str[str.length-2] + str[str.length-1]
    return res;
}

function keepFirstLast(str) {
    if (str.length === 2) {
    let res = str[0] + str[1]
    return res;
    }
    if (str.length === 3) {
        let res = str[0] + str[1] + str[2]
        return res;
    }
    let res = str[0] + str[1] + str[str.length-2] + str[str.length-1]
    return res;
}