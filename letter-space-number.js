function letterSpaceNumber(str) {
    const regex = /[a-zA-Z] \d\b(?!\d|[a-zA-Z])/g;
    const matches = str.match(regex);
    return matches || [];
  }