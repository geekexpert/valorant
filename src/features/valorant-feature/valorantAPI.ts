import apiClient from '../../services/apiClient'; // Import the global service
import type { Agent } from './agent';
import type { ValorantApiResponse } from '../../types/apiResponse';

// Signal is there so we can abort the request or react to changes in the component lifecycle. 
// It's optional, so we can call the function without it if we don't need it.
export const fetchAgent = async (signal?: AbortSignal): Promise<Agent[]> => {
  const response = await apiClient.get<ValorantApiResponse<Agent[]>>(
    '/agents',
    { signal }
  );
  return response.data.data;
};