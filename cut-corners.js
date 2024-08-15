function round(num) {
    const floorValue = num >= 0 ? Math.floor(num) : Math.ceil(num);
    return (num - floorValue) >= 0.5 ? floorValue + 1 : floorValue;
}

function ceil(num) {
    const intPart = Math.floor(num);
    return num > intPart ? intPart + 1 : intPart;
}

function floor(num) {
    const intPart = Math.ceil(num);
    return num < intPart ? intPart - 1 : intPart;
}

function trunc(num) {
    return num < 0 ? Math.ceil(num) : Math.floor(num);
}

Math.round = round;
Math.ceil = ceil;
Math.floor = floor;
Math.trunc = trunc;
