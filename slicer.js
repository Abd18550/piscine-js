function slice(arr, fromindex, toindex = (arr.length)) {
    let res;
    if (fromindex < 0) {
        fromindex = (arr.length + fromindex)
    }
    if (toindex < 0) {
        toindex = (arr.length + toindex)
    }
    if ((typeof arr) === "string"){
         res = ""
    for (let i = fromindex; i < toindex; i++) {
        res = res + String(arr[i])
    }
} if (Array.isArray(arr)) {
    res = []
    for (let i = fromindex; i < toindex; i++) {
        res.push(arr[i])
    }
}
return res
}
 console.log(slice('abcdef', 0, 2));
