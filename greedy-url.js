
function getURL(dataSet) {
    const urlRegex = /https?:\/\/[^\s]+/g;
    return dataSet.match(urlRegex) || [];
}
function greedyQuery(dataSet) {
    const urls = getURL(dataSet);
    return urls.filter(url => {
        const queryParams = url.split('?')[1];
        if (!queryParams) return false;
        const paramCount = queryParams.split('&').length;
        return paramCount >= 3;
    });
}
function notSoGreedy(dataSet) {
    const urls = getURL(dataSet);
    return urls.filter(url => {
        const queryParams = url.split('?')[1];
        if (!queryParams) return false;
        const paramCount = queryParams.split('&').length;
        return paramCount >= 2 && paramCount <= 3;
    });
}
