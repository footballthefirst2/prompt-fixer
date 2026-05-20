// Types for the PromptFixer API request and response

// What we send to the /api/improve endpoint
export interface ImproveRequest {
  prompt: string;
}

// What the API returns after improving a prompt
export interface ImproveResponse {
  improved: string;
  explanation: string[];
  alternatives: {
    concise: string;
    detailed: string;
    professional: string;
  };
}

// Error response from the API
export interface ErrorResponse {
  error: string;
}
