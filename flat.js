function flat(array, depth = 1) {
    if (depth < 1) {
        return array;
    }
    const flattenedArray = [];
    for (const element of array) {
        if (Array.isArray(element)) {
            flattenedArray.push(...flat(element, depth - 1));
        } else {
            flattenedArray.push(element);
        }
    }
    
    return flattenedArray;
}
