function triangle(char, num) {
    let result = '';
    let spaces = num - 1;

    for (let i = 1; i <= num; i++) {
        let strspaces = " ".repeat(spaces);
        let chars = char.repeat(2 * i - 1);
        let line = strspaces + chars + strspaces;
        result += line + '\n';
        spaces -= 1;
    }
    return result.trim();
}

console.log(triangle('a', 5));
