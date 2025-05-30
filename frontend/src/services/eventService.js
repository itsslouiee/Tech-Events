import axios from 'axios';

export const cancelEvent = async (eventId) => {
  try {
    const response = await axios.post('/api/organizer/event/cancel', { eventId });
    return response.data;
  } catch (error) {
    throw error;
  }
};
