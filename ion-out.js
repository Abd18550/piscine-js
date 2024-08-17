function ionOut(str) {
    const reg = /\b\w*t(ion)\b/g;
    return str.replace(reg, '');
}