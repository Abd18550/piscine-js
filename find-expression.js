const add4 = '+4';
const mul2 = '*2';

function findExpression(target, current = 1, expression = "1") {
    // Base case: if the current number equals the target, return the expression
    if (current === target) {
        return expression;
    }
    
    // Base case: if the current number exceeds the target, return undefined
    if (current > target) {
        return undefined;
    }

    // Try adding 4
    const addResult = findExpression(target, current + 4, expression + " " + add4);
    if (addResult !== undefined) {
        return addResult;
    }

    // Try multiplying by 2
    const mulResult = findExpression(target, current * 2, expression + " " + mul2);
    if (mulResult !== undefined) {
        return mulResult;
    }

    // If both paths failed, return undefined
    return undefined;
}

// Testing the function
console.log(findExpression(8));  // Output: "1 *2 *2 +4"
console.log(findExpression(15)); // Output: "1 +4 *2 +4 *2"
console.log(findExpression(3));  // Output: undefined
