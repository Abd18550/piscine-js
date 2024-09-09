function pick(obj, keys) {
    let result = {};
    if (Array.isArray(keys)) {
        for (let key of keys) {
            if (obj[key] != undefined) {
                result [key] = obj[key]
            }
        }
    }else{
        if (obj[keys] != undefined) {
            result[keys] = obj[keys]
        }
    }
    return result;
}

function omit(obj, keys) {
    let result = {};
    for (let o of Object.keys(obj)) {
    if (Array.isArray(keys)) {
        if (!keys.includes(o)) {
            result[o] = obj[o]
        }
    }else{
        if (keys != o) {
            result[o] = obj[o]
        }
    }
}
    return result;
}