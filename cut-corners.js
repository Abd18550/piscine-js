function customRound(num) {
    if (num >= 0) {
        return (num - customFloor(num)) >= 0.5 ? customFloor(num) + 1 : customFloor(num);
    } else {
        return (customCeil(num) - num) > 0.5 ? customCeil(num) - 1 : customCeil(num);
    }
}

function customCeil(num) {
    const intPart = num | 0;
    return num > intPart ? intPart + 1 : intPart;
}

function customFloor(num) {
    const intPart = num | 0;
    return num < intPart ? intPart - 1 : intPart;
}

function customTrunc(num) {
    return num < 0 ? customCeil(num) : customFloor(num);
}


Math.round = customRound;
Math.ceil = customCeil;
Math.floor = customFloor;
Math.trunc = customTrunc;
