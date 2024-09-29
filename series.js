const series = async (tasks) => {
    const results = [];
    
    for (let task of tasks) {
      const result = await task();  // Wait for the task to complete
      results.push(result);         // Store the result
    }
  
    return results;
  };