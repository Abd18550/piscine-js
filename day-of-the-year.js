function dayOfTheYear(date) {
    const year = date.getFullYear();
    const startOfYear = new Date(year, 0, 1); 
    let count = 0;
    while (startOfYear.getTime() < date.getTime()) {
        startOfYear.setDate(startOfYear.getDate() + 1); 
        count++;
    }
    return count + 1; 
  }