function repeat(str, num) {
    let count = 0;
    let res = '';
    while (count < num) {
        res += str;
        count = count + 1;
    }
    return res;
}
