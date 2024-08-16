function pyramid(char, num) {
    let result = '';
    for (let i = 0; i < num; i++) {
        let spaces = ' '.repeat(char.length*(num - i - 1));
        let chars = char.repeat(2 * i + 1);
        result += spaces + chars + '\n';
    }
    return result.trimEnd();
}

