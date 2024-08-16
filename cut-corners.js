function round(num) {
    let isnegative = false
    let res = 0
    if (num < 0)  {
        isnegative = true
        num = -num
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
    if (isnegative) {
        return (-res);
    }
    return res
}

function ceil(num) {
    let isnegative = false
    let res = 0
    if (num < 0)  {
        isnegative = true
        num = -num
    }
    for (let i = 0; i <= (num+1); i++) {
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
    if (num < 0)  {
        isnegative = true
        num = -num
    }
    for (let i = 0; i <= (num+1); i++) {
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
function ceil(num) {
    let isnegative = false
    let res = 0
    if (num < 0)  {
        isnegative = true
        num = -num
    }
    for (let i = 0; i <= (num+1); i++) {
        if (i > num) {
            res = i - 1
            break
        }
    }
    if (isnegative) {
        return -(res-1);
    }
    return res
}
