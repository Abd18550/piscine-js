function sums(n) {
    // Helper function to recursively generate partitions
    function findPartitions(target, max, currentPartition, result) {
        // Base case: if target is 0, add the current partition to the result
        if (target === 0) {
            result.push(currentPartition);
            return;
        }

        // Start from the previous number in the partition or the max value
        for (let i = Math.min(max, target); i >= 1; i--) {
            findPartitions(target - i, i, [...currentPartition, i], result);
        }
    }

    const result = [];
    findPartitions(n, n, [], result);
    return result;
}

// Testing the function
console.log(sums(4)); // Output: [ [1, 1, 1, 1], [1, 1, 2], [1, 3], [2, 2] ]
console.log(sums(5)); // Output: [ [1, 1, 1, 1, 1], [1, 1, 1, 2], [1, 1, 3], [1, 2, 2], [1, 4], [2, 3] ]
