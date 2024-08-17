function findIP(dataSet) {
    const ipPattern = /(?<!\d)(?:(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)\.){3}(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(?::(65[0-5]{2}|65[0-4]\d{2}|6[0-4]\d{3}|[1-5]\d{0,4}|[0-9]{1,4}))?(?!\d)/g;
    
    const matches = dataSet.match(ipPattern);
    return matches ? matches : [];
}

// Example usage:
const text = "Valid IPs: 192.168.0.1, 172.16.254.1:8080, 10.0.0.256, 256.256.256.256, 192.168.0.01:8080";
console.log(findIP(text)); 
// Output: ["192.168.0.1", "172.16.254.1:8080"]
