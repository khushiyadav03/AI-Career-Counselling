// API utility functions with retry mechanism
export async function apiCall(endpoint: string, options: RequestInit = {}, retries = 3) {
  const url = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  
  console.log(`Making API call to: ${url}`);
  
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      console.log(`Response status: ${response.status} (attempt ${attempt})`);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error(`API Error: ${response.status} - ${errorText}`);
        
        // If it's a 404 and we have retries left, wait and try again
        if (response.status === 404 && attempt < retries) {
          console.log(`Retrying in ${attempt * 1000}ms...`);
          await new Promise(resolve => setTimeout(resolve, attempt * 1000));
          continue;
        }
        
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      const data = await response.json();
      console.log(`Response data:`, data);
      return data;
    } catch (error) {
      console.error(`API call failed for ${url} (attempt ${attempt}):`, error);
      
      if (attempt === retries) {
        throw error;
      }
      
      // Wait before retrying
      console.log(`Retrying in ${attempt * 1000}ms...`);
      await new Promise(resolve => setTimeout(resolve, attempt * 1000));
    }
  }
}

// Specific API functions
export const api = {
  skillGap: () => apiCall('/api/skillgap/gaps'),
  adaptivePace: () => apiCall('/api/adaptive/pace'),
  mentorMatches: () => apiCall('/api/mentors/matches'),
  socialIntelligence: () => apiCall('/api/social/intelligence'),
  skillRankings: () => apiCall('/api/skills/rankings'),
  trendingTopics: () => apiCall('/api/trending/topics'),
  burnoutAssessment: () => apiCall('/api/wellness/assessment'),
  learningCohorts: () => apiCall('/api/cohorts'),
  ping: () => apiCall('/api/ping'),
};