// Define custom rounding functions

function round(num) {
    // Separate the number into integer and decimal parts
    const integerPart = num < 0 ? -floor(-num) : floor(num);
    const decimalPart = num - integerPart;

    // Apply rounding logic based on decimal part
    if (decimalPart >= 0.5) {
        return integerPart + 1;
    } else if (decimalPart <= -0.5) {
        return integerPart - 1;
    } else {
        return integerPart;
    }
}

function ceil(num) {
    // If num is already an integer, return num itself
    if (num === (num | 0)) {
        return num;
    }

    // Separate into integer part and decimal part
    const integerPart = num < 0 ? -floor(-num) : floor(num);
    
    // Return the integer part incremented by 1 for positive numbers
    // Return the integer part itself for negative numbers or zero
    return num > integerPart ? integerPart + 1 : integerPart;
}

function floor(num) {
    // If num is already an integer, return num itself
    if (num === (num | 0)) {
        return num;
    }

    // Separate into integer part and decimal part
    const integerPart = num < 0 ? -ceil(-num) : ceil(num);
    
    // Return the integer part decremented by 1 for negative numbers
    // Return the integer part itself for positive numbers or zero
    return num < integerPart ? integerPart - 1 : integerPart;
}

function trunc(num) {
    // Separate into integer part and decimal part
    const integerPart = num < 0 ? -floor(-num) : floor(num);
    
    // Simply return the integer part
    return integerPart;
}

// Overwrite Math functions with custom implementations

Math.round = round;
Math.ceil = ceil;
Math.floor = floor;
Math.trunc = trunc;

// Test the functions with the given array

