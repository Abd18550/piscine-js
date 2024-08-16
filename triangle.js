function triangle(char, num) {
    let result = '';
    for (let i = 1; i <= num; i++) {
        result += char.repeat(i) + '\n';
    }
    return result.trim(); 
  }

  