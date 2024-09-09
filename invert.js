function invert(obj) {
    let result = {};
    for (let o of Object.keys(obj)) {
        let v = obj[o]
        result[v] = o
    }
    return result;
}