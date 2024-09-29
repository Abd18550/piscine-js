// 1. Implementing race function, similar to Promise.race
const race = (promises) => {
    return new Promise((resolve, reject) => {
      promises.forEach(promise => {
        Promise.resolve(promise)
          .then(resolve)  // Resolve when the first promise resolves
          .catch(reject); // Reject if any promise fails first
      });
    });
  };
  
  // 2. Implementing some function
  const some = (promises, count) => {
    if (!promises.length || count === 0) {
      return Promise.resolve([]); // Return an empty array for empty input or count 0
    }
  
    return new Promise((resolve) => {
      const resolvedValues = new Array(count).fill(undefined); // Initialize array to hold resolved values
      let resolvedCount = 0; // Track how many promises have resolved
  
      promises.forEach((promise, index) => {
        Promise.resolve(promise)
          .then((value) => {
            if (resolvedCount < count) {
              resolvedValues[resolvedCount] = value; // Preserve the order of resolved values
              resolvedCount++;
              if (resolvedCount === count) {
                resolve(resolvedValues); // Resolve once we have the required count
              }
            }
          })
          .catch(() => {
            if (resolvedCount < count) {
              resolvedValues[resolvedCount] = undefined; // Handle rejected promises as undefined
              resolvedCount++;
              if (resolvedCount === count) {
                resolve(resolvedValues); // Resolve once we have the required count
              }
            }
          });
      });
    });
  };
  
  // Example wait function for testing
  const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));
  
  // Example usage and tests for the race function
  (async () => {
    const raceResult = await race([wait(100), Promise.resolve(5)]);
    console.log("Race result:", raceResult); // Should log '5', as it resolves first
  
    // Test case for some function
    const start = Date.now();
    const result = await some([wait(1), wait(50), Promise.resolve(5)], 2);
    if (Date.now() - start > 5) {
      throw new Error("That's too long!");
    }
    console.log("Some result:", result); // Should log [undefined, 5]
  
    // Additional test cases
    console.log(await some([], 10)); // Should log []
    console.log(await some([Promise.resolve(1), Promise.reject(), Promise.resolve(3)], 2)); // Should log [1, undefined]
  })();
  