function multiply(a, b) {
    if ((a===0) || (b===0)) return 0;
    let res = 0
    if (b > 0) {
    while(b>0) {
        res = res + a
        b = b - 1
    }
    return res;
    }else{
        while(b<0) {
            res = res - a
            b = b + 1
        }
        return res;
    }
}

function divide(a, b) {
    let res = 0
    let found = false
    if ((a<0) && (b>0))  {
        found = true
        a = -a
    }
    if ((b<0) && (a>0)) {
        found = true
        b = -b
    }
    if ((a<0) && (b<0)) {
        found = false
        a = -a
        b = -b
    }
    while(a!==0) {
        a = a - b
        res = res +1
    }
    if (found===true){
        res = 0 - res
    }
    return res;
}

function modulo(a, b) {
   while(a >= b) {
    a = a - b
   }
   return a;
}
// console.log(multiply(122, 14))
// console.log(multiply(122, -14))
// console.log(divide(12, 3))
// console.log(divide(12, -3))
// console.log(divide(-12, 3))
// console.log(divide(-12, -3))
