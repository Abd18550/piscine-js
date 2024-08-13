function words(str){
    return str.split(' ');
}

function sentence(arr) {
    return arr.join(' ');
}
function yell(str) {
    return str.toUppercase();
}
function whisper(str) {
    return `*${str.toLowerCase()}*`;
}
function capitalize(str) {
    if (str.length === 0) return str;
    return str.toCapitalize();
}