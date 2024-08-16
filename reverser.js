function reverse (input) {
    if (typeof(input) === String) {
        let res = ""
        for (let i = (input.length-1); i >= 0; i--) {
            res = res + input[i]
        }
        return res;
    }
    if (typeof(input) === Array) {
        let res = []
        for (let i = (input.length-1); i >= 0; i--) {
            res.push(input[i])
        }
        return res;
    }
    return input;
}