function nasa(num) {
    let res = ""
    for (let i = 1; i <= num; i++) {
        if ((i%3 == 0) && (i%5 == 0)) {
            res = res + "NASA"
        }else if (i%3 == 0) {
            res = res + "NA"
        }else if (i%5 == 0) {
            res = res + "SA"
        }else{
            res = res + String(i)
        }
        if (i !== num) {
            res = res + " "
        }
    }
    return res;
}