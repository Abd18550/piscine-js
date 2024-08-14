function multiply(a, b) {
    if ((a===0) || (b===0)) return 0;
    let res = 0
    if ( b > 0) {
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
    while(a!==0) {
        a = a - b
        res = res +1
    }
    return res;
}

function modulo(a, b) {
   while(a >= b) {
    a = a - b
   }
   return a;
}
