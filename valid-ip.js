function findIP(dataSet) {
    const ipPattern = /(?<!\d)(?:(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)\.){3}(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(?::(65[0-5]{2}|65[0-4]\d{2}|6[0-4]\d{3}|[1-5]\d{0,4}|[0-9]{1,4}))?(?!\d)/g;

    // Extract matches
    const matches = dataSet.match(ipPattern) || [];

    // Ensure unique IPs
    const uniqueMatches = [...new Set(matches)];

    return uniqueMatches;
}

// Example usage:
const text = `
    233.123.12.234,
    10.1.23.7,
    0.0.0.0:22,
    0.0.0.0,
    255.253.123.2:8000,
    192.168.1.123,
    0.0.0.0
`;
console.log(findIP(text)); 
// Output: ["233.123.12.234", "10.1.23.7", "0.0.0.0:22", "0.0.0.0", "255.253.123.2:8000", "192.168.1.123"]
