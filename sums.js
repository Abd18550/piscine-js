function sums(n) {
    if ((n === 0) || (n === 1)) {
        return [];
    }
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

console.log(sums(1))
