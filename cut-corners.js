function round(num) {
    let isnegative = false
    let res = 0
    let isHuge = false
    if (num == 0) return 0;
    if (num < 0)  {
        isnegative = true
        num = -num
    }
    if (num >= 4294967295) {
        isHuge = true
        num = num - 4294967295
    }
    for (let i = 0; i <= (num+1); i++) {
        if (i > num) {
            if ((i - num) < 0.5) {
                res = i
            }else{
                res = i - 1
            }
            break
        }
    }
    if (isHuge) {
        res = res + 4294967295
    }
    if (isnegative) {
        return (-res);
    }
    return res
}

function ceil(num) {
    let isnegative = false
    let res = 0
    let isHuge = false
    if (num == 0) return 0;
    if (num < 0)  {
        isnegative = true
        num = -num
    }
    if (num >= 4294967295) {
        isHuge = true
        num = num - 4294967295
    }
    for (let i = 0; i <= (num+1); i++) {
        if (i > num) {
            res = i
            break
        }
    }
    if (isHuge) {
        res = res + 4294967295
    }
    if (isnegative) {
        return -(res-1);
    }
    return res
}

function floor(num) {
    let isnegative = false
    let res = 0
    let isHuge = false
    if (num == 0) return 0;
    if (num < 0)  {
        isnegative = true
        num = -num
    }
    if (num >= 4294967295) {
        isHuge = true
        num = num - 4294967295
    }
    for (let i = 0; i <= (num+1); i++) {
        if (i > num) {
            res = i - 1 
            break
        }
    }
    if (isHuge) {
        res = res + 4294967295
    }
    if (isnegative) {
        return -(res+1);
    }
    return res
}
function trunc(num) {
    let isnegative = false
    let res = 0
    let isHuge = false
    if (num == 0) return 0;
    if (num < 0)  {
        isnegative = true
        num = -num
    }
    if (num >= 4294967295) {
        isHuge = true
        num = num - 4294967295
    }
    for (let i = 0; i <= (num+1); i++) {
        if (i > num) {
            res = i - 1
            break
        }
    }
    if (isHuge) {
        res = res + 4294967295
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