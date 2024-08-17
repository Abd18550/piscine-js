function findIP(dataSet) {
    // Regular expression to match valid IP addresses with optional ports
    const ipRegex = /\b(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)){3}(?::(6553[0-5]|655[0-2]\d|65[0-4]\d|6[0-4]\d{3}|[1-5]?\d{1,4}))?\b/g;

    const results = [];
    let match;

    while ((match = ipRegex.exec(dataSet)) !== null) {
        results.push(match[0]);
    }

    return results;
}

// Example usage
console.log(findIP('233.123.12.234, 10.1.23.7, 0.0.0.0:22, 0.0.0.0:68768, 255.253.123.2:8000, 192.168.1.123, 0.0.0.0'));
// Expected: ['233.123.12.234', '10.1.23.7', '0.0.0.0:22', '255.253.123.2:8000', '192.168.1.123', '0.0.0.0']
