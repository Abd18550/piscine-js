function retry(count, callback) {
    return async function (...args) {
      let attempts = 0;
      while (attempts <= count) {
        try {
          // Try executing the callback with the provided arguments
          return await callback(...args);
        } catch (error) {
          attempts++;
          // If we've exhausted all retries, throw the error
          if (attempts > count) {
            throw error;  // Return the actual error thrown by the callback
          }
        }
      }
    };
  }
  function timeout(delay, callback) {
    return async function (...args) {
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => {
          reject(new Error('timeout'));
        }, delay);
      });
      try {
        return await Promise.race([callback(...args), timeoutPromise]);
      } catch (error) {
        throw error;
      }
    };
  }
  const testCallback = async () => {
    return "Success!";
  };
  const testRetryCallback = async () => {
    const failTwice = Math.random() < 0.5;
    if (failTwice) throw new Error("Failed!");
    return "Success after retries!";
  };
  const testTimeoutCallback = async () => {
    await new Promise(resolve => setTimeout(resolve, 2000)); 
    return "Success after delay!";
  };
  (async () => {
    const retryFunction = retry(3, testRetryCallback);
    try {
      const result = await retryFunction();
      console.log(result);  
    } catch (error) {
      console.error(error.message);
    }
    const timeoutFunction = timeout(1000, testTimeoutCallback);
    try {
      const result = await timeoutFunction();
      console.log(result); 
    } catch (error) {
      console.error(error.message);
    }
  })();