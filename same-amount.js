function sameAmount(str, regex1, regex2) {
    const reg1 = new RegExp(regex1.source, 'g');
    const reg2 = new RegExp(regex2.source, 'g');
    const matches1 = str.match(reg1) || [];
    const matches2 = str.match(reg2) || [];
    return matches1.length === matches2.length;
  }