function triangle(char, num) {
    let result = '';
    let spaces = num-1
    let strspaces = ""
    for (let i = 1; i <= num+spaces; i=i+2) {
        for (let j = 1; j <= spaces; j++) {
            strspaces = strspaces + " "
        }
        let line = strspaces + char.repeat(i) + strspaces
        result = result +  line + '\n';
        spaces = spaces - 1
    }
    return result.trim(); 
  }