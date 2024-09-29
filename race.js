// Implementing race function, similar to Promise.race
const race = (promises) => {
    return new Promise((resolve, reject) => {
      if (promises.length === 0) {
        // If there are no promises, do nothing and let it hang
        return;
      }
  
      promises.forEach(promise => {
        Promise.resolve(promise)
          .then(resolve)  // Resolve when the first promise resolves
          .catch(reject); // Reject if any promise fails first
      });
    });
  };
  
  // Implementing some function
  const some = (promises, count) => {
    if (!promises.length || count === 0) {
      return Promise.resolve([]); // Return an empty array for empty input or count 0
    }
  
    return new Promise((resolve) => {
      const resolvedValues = new Array(promises.length).fill(undefined); // Initialize array to hold resolved values
      let resolvedCount = 0; // Track how many promises have resolved
  
      promises.forEach((promise, index) => {
        Promise.resolve(promise)
          .then((value) => {
            // Only add to resolved values if we haven't met the count
            if (resolvedCount < count) {
              resolvedValues[index] = value; // Store the resolved value at the original index
              resolvedCount++;
              // Resolve once we have the required count of results
              if (resolvedCount === count) {
                resolve(resolvedValues.slice(0, count)); // Return only the resolved part
              }
            }
          })
          .catch(() => {
            // Handle rejected promises as undefined
            if (resolvedCount < count) {
              resolvedValues[index] = undefined; // Store undefined for rejected promises at the original index
              resolvedCount++;
              // Resolve once we have the required count of results
              if (resolvedCount === count) {
                resolve(resolvedValues.slice(0, count)); // Return only the resolved part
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
    // Test case for race function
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
  
    // Test case for race function with an empty array
    let notCalled = true;
    race([]).then(() => (notCalled = false));
    await wait(5); // Wait a moment to see if `notCalled` changes
    console.log("Race with empty array result:", notCalled); // Should log true
  })();
  