function repeat(str, num) {
    const count = 0
    while (count < num) {
        str = String(str) + String(str)
        count = count + 1
    }
    return str
}