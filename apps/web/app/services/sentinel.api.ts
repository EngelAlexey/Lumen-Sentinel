const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const API_URL = 'http://localhost:3001'; // TODO: Environment variable

export const SentinelApi = {
    async sendHeartbeat(userId: string) {
        try {
            const response = await fetch(`${API_URL}/sentinel/heartbeat`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ userId }),
            });

            if (!response.ok) {
                throw new Error('Failed to send heartbeat');
            }

            return await response.json();
        } catch (error) {
            console.error('Heartbeat Error:', error);
            throw error;
        }
    }
};
