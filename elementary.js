function multiply(a, b) {
    if (a === 0 || b === 0) return 0;

    let res = 0;
    const positive = b > 0;

    // Make b positive for calculation
    b = Math.abs(b);

    while (b > 0) {
        res += a;
        b--;
    }

    // If b was originally negative, negate the result
    return positive ? res : -res;
}

function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }

    let res = 0;
    const negativeResult = (a < 0) !== (b < 0);

    a = Math.abs(a);
    b = Math.abs(b);

    while (a >= b) {
        a -= b;
        res++;
    }

    return negativeResult ? -res : res;
}

function modulo(a, b) {
    if (b === 0) {
        throw new Error("Cannot perform modulo operation with zero");
    }

    const negativeResult = a < 0;

    a = Math.abs(a);
    b = Math.abs(b);

    while (a >= b) {
        a -= b;
    }

    return negativeResult ? -a : a;
}
