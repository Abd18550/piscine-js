function round(num) {
    let isnegative = false
    let res = 0
    let start = 0
    let HugeNUm = 0xfffffffff
    if (num == 0) return 0;
    if (num < 0)  {
        isnegative = true
        num = -num
    }
    if (num >= HugeNUm) {
        start = HugeNUm
    }
    for (let i = start; i <= (num+1); i++) {
        if (i > num) {
            if ((i - num) < 0.5) {
                res = i
            }else{
                res = i - 1
            }
            break
        }
    }
    if (isnegative) {
        return (-res);
    }
    return res
}

function ceil(num) {
    let isnegative = false
    let res = 0
    let start = 0
    let HugeNUm = 0xfffffffff
    if (num == 0) return 0;
    if (num < 0)  {
        isnegative = true
        num = -num
    }
    if (num >= HugeNUm) {
        start = HugeNUm
    }
    for (let i = start; i <= (num+1); i++) {
        if (i > num) {
            res = i
            break
        }
    }
    if (isnegative) {
        return -(res-1);
    }
    return res
}

function floor(num) {
    let isnegative = false
    let res = 0
    let start = 0
    let HugeNUm = 0xfffffffff
    if (num == 0) return 0;
    if (num < 0)  {
        isnegative = true
        num = -num
    }
    if (num >= HugeNUm) {
        start = HugeNUm
    }
    for (let i = start; i <= (num+1); i++) {
        if (i > num) {
            res = i - 1 
            break
        }
    }
    if (isnegative) {
        return -(res+1);
    }
    return res
}
function trunc(num) {
    let isnegative = false
    let res = 0
    let start = 0
    let HugeNUm = 0xfffffffff
    if (num == 0) return 0;
    if (num < 0)  {
        isnegative = true
        num = -num
    }
    if (num >= HugeNUm) {
        start = HugeNUm
    }
    for (let i = start; i <= (num+1); i++) {
        if (i > num) {
            res = i - 1
            break
        }
    }
    if (isnegative) {
        return -(res);
    }
    return res
}
// const nums = [4, -3, 3, -2, 0]
// console.log(nums.map(round))
// console.log(nums.map(floor))
// console.log(nums.map(trunc))
// console.log(nums.map(ceil))