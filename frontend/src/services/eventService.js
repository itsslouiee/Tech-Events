import axiosInstance from "../api/axiosConfig";

export const editEvent = async (eventId, eventData, files) => {
  try {
    const formData = new FormData();

    // Add all event data
    Object.entries(eventData).forEach(([key, value]) => {
      formData.append(key, value);
    });

    // Add files if they exist
    if (files?.logo) formData.append("logo", files.logo);
    if (files?.verificationDoc)
      formData.append("verificationDoc", files.verificationDoc);
    if (files?.sponsorLogos) {
      files.sponsorLogos.forEach((logo, index) => {
        formData.append(`sponsorLogos[${index}]`, logo);
      });
    }

    const response = await axiosInstance.put(`/event/${eventId}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error editing event:", error);
    throw error;
  }
};

export const cancelEvent = async (eventId) => {
  try {
    const response = await axiosInstance.delete(`/event/${eventId}`);
    return response.data;
  } catch (error) {
    console.error("Error canceling event:", error);
    throw error;
  }
};

export const deleteEvent = async (eventId) => {
  try {
    const response = await axiosInstance.delete(`/event/${eventId}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting event:", error);
    throw error;
  }
};
