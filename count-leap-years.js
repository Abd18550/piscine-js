function countLeapYears(date) {
    let year = date.getFullYear();
    let leapYears = 0; 
    for (let i = 1; i < year; i++) { 
      
        if ((i % 4 === 0 && i % 100 !== 0) || (i % 400 === 0)) {
            leapYears++; 
        }
    }
    return leapYears;
  }