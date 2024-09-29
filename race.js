// Example wait function for testing
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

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

// Corrected implementation of some function
const some = (promises, count) => {
  if (!promises.length || count === 0) {
    return Promise.resolve([]); // Return an empty array for empty input or count 0
  }

  return new Promise((resolve) => {
    const settledResults = new Array(promises.length);
    const isSettled = new Array(promises.length).fill(false);
    let settledCount = 0;

    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((value) => {
          settledResults[index] = value; // Store resolved value
        })
        .catch(() => {
          settledResults[index] = undefined; // Store undefined for rejected promise
        })
        .finally(() => {
          isSettled[index] = true; // Mark as settled
          settledCount++;

          if (settledCount >= count) {
            const results = [];
            for (let i = 0; i < promises.length && results.length < count; i++) {
              if (isSettled[i]) {
                results.push(settledResults[i]);
                if (results.length === count) {
                  resolve(results);
                  return;
                }
              }
            }
          }

          if (settledCount === promises.length && settledCount < count) {
            // All promises have settled but not enough to reach 'count'
            const results = [];
            for (let i = 0; i < promises.length && results.length < count; i++) {
              if (isSettled[i]) {
                results.push(settledResults[i]);
                if (results.length === count) {
                  resolve(results);
                  return;
                }
              }
            }
            resolve(results);
          }
        });
    });
  });
};

// Example usage and tests for the modified some function
(async () => {
  try {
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
  } catch (error) {
    console.error("Test failed:", error);
  }
})();
