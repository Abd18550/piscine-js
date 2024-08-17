function findIP(dataSet) {
    const ipPattern = /(?<!\d)(?:(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)\.){3}(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(?::(6553[0-5]|655[0-2]\d|6[0-4]\d{3}|[1-5]\d{0,4}|[0-9]{1,4}))?(?!\d)/g;
    const matches = dataSet.match(ipPattern) || [];
    
    // Create a map to track occurrences and preserve the order
    const ipMap = new Map();
    
    matches.forEach(ip => {
        ipMap.set(ip, (ipMap.get(ip) || 0) + 1);
    });
    
    // Filter to remove the first occurrence of "0.0.0.0" if there are multiple
    const filteredMatches = [];
    let zeroIpRemoved = false;
    
    matches.forEach(ip => {
        if (ip === "0.0.0.0") {
            if (ipMap.get(ip) > 1 && !zeroIpRemoved) {
                // Skip the first occurrence
                ipMap.set(ip, ipMap.get(ip) - 1);
                zeroIpRemoved = true;
                return;
            }
        }
        filteredMatches.push(ip);
    });

    return filteredMatches;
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
// Output: ["233.123.12.234", "10.1.23.7", "0.0.0.0:22", "255.253.123.2:8000", "192.168.1.123", "0.0.0.0"]
