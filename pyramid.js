function pyramid(char, num) {
    let result = '';
    for (let i = 0; i < num; i++) {
        let spaces = ' '.repeat(num - i - 1);
        let chars = char.repeat(2 * i + 1);
        result += spaces + chars + spaces + '\n';
    }
    return result.trimEnd();
}
