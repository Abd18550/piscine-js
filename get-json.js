async function getJSON(path, params = {}) {
    // Construct the base URL if the path is relative
    const baseURL = typeof window !== 'undefined' && window.location && window.location.origin
      ? window.location.origin
      : 'http://localhost';
    // Construct the full URL
    const url = new URL(path, baseURL);
    // Append query parameters to the URL
    if (params && Object.keys(params).length > 0) {
      Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));
    }
    // Extract the pathname and search for fetch
    const fetchUrl = url.pathname + url.search;
    try {
      // Fetch the response using the extracted path and query
      const response = await fetch(fetchUrl);
      // Check if the response status is not OK
      if (!response.ok) {
        throw new Error(response.statusText);
      }
      // Parse the response as JSON
      const result = await response.json();
      // Check if the parsed object has an "error" property
      if (result.error) {
        throw new Error(result.error);
      }
      // Return the "data" property if no error
      return result.data;
    } catch (error) {
      // Re-throw the error for further handling
      throw error;
    }
  }