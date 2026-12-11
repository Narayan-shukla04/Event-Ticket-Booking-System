import axiosInstance from "../api/axios.instance";

 
export type EventData = {
  name: string;
  date: string;
  location: string;
  description: string;
  price: number;
};

const EventService = {
  getEvents: async () => {
    return axiosInstance.get<EventData[]>("/events");
  },

  getSearchEvents: async (searchQuery: string) => {
    return axiosInstance.get<EventData[]>("/events/search", {
      params: { query: searchQuery },
    });
  },

  // Admin 
  addEvent: async (eventData: EventData) => {
    return axiosInstance.post<EventData>("/events", eventData);
  },

  updateEvent: async (eventId: string, eventData: Partial<EventData>) => {
    return axiosInstance.put<EventData>(`/events/${eventId}`, eventData);
  },

  deleteEvent: async (eventId: string) => {
    return axiosInstance.delete(`/events/${eventId}`);
  },
};

export default EventService;
