// Rate limiting is not configured in this deployment.
// Returns success: true always so the app works without Upstash Redis.
export const aiRateLimit = {
  limit: async (_key: string): Promise<{ success: boolean }> => {
    void _key;
    return { success: true };
  },
};
