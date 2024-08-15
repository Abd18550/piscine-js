function slice(arr, fromindex, toindex = (arr.length-1)) {
    let res;
    if (fromindex < 0) {
        fromindex = (arr.length - fromindex)
    }
    if ((typeof arr) === "string"){
         res = ""
    for (let i = fromindex; i <= toindex; i++) {
        res = res + String(arr[i])
    }
} if (Array.isArray(arr)) {
    res = []
    for (let i = fromindex; i <= toindex; i++) {
        res.push(arr[i])
    }
}
return res
}
// console.log(slice([4,2,4,1,2],2,3));
