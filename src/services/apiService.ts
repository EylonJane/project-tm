/**
 * Mock external API service
 */

/**
 * Mock external API call that simulates authentication and network delay
 * @param apiKey API key for authentication
 * @param method HTTP method to simulate
 * @param data Optional data for POST requests
 * @returns Promise resolving to response data
 */
export const mockExternalApiCall = async (apiKey: string, method: string, data?: any): Promise<any> => {
  // Simulate network delay of 2 seconds
  await new Promise((resolve) => setTimeout(resolve, 2000));
  
  // Validate API key
  if (apiKey !== "123456") {
    throw new Error("Invalid API key");
  }
  
  // Return different responses based on method
  if (method === "GET") {
    return { success: true, data: "Sensitive Data from external API" };
  } else if (method === "POST" && data) {
    return { success: true, status: "Data stored", data };
  }
  
  throw new Error("Invalid method");
};
