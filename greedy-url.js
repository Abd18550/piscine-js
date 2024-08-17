function getURL(dataSet) {
    const urlRegex = /https?:\/\/[^\s]+/g;
    return dataSet.match(urlRegex) || [];
}

function greedyQuery(dataSet) {
    const urlRegex = /https?:\/\/[^\s?]+\?[^?\s]*(?:&[^?\s]*){2,}/g;
    return dataSet.match(urlRegex) || [];
}

function notSoGreedy(dataSet) {
    const urlRegex = /https?:\/\/[^\s?]+\?([^=&\s]+=[^&\s]*&){1,2}([^=&\s]+=[^&\s]*)/g;
    return dataSet.match(urlRegex) || [];
}

