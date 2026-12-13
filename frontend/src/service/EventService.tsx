import axiosInstance from "../api/axios.instance";

export type EventCategory =
  | "corporate"
  | "social"
  | "cultural"
  | "educational"
  | "sports"
  | "charity"
  | "concert"
  | "conference"
  | "theatre"
  | "other";

export type EventData = {
  _id: string;
  eventname: string;
  venue: string;
  seats: number;
  category: EventCategory;
  date: string;
  price: string | number;
};

type EventListResponse = {
  success: boolean;
  message: string;
  eventFiltring: EventData[];
};

type EventSearchResponse = {
  success: boolean;
  events: EventData[];
};

export type CreateEventPayload = {
  eventname: string;
  venue: string;
  seats: number;
  category: string;
  date: string;
  price: number;
};

export type EventDetails = EventData;

type EventDetailsResponse = {
  success: boolean;
  message: string;
  data: EventDetails;
};

const EventService = {
  getEvents: async () => {
    return axiosInstance.get<EventListResponse>("/events");
  },

  getSearchEvents: async (searchQuery: string) => {
    return axiosInstance.get<EventSearchResponse>("/events/search", {
      params: { query: searchQuery },
    });
  },

  // Admin 
  addEvent: async (eventData: CreateEventPayload) => {
    return axiosInstance.post<EventData>("/events", eventData);
  },

  updateEvent: async (eventId: string, eventData: Partial<EventData>) => {
    return axiosInstance.put<EventData>(`/events/${eventId}`, eventData);
  },

  addEventSeats: async (eventId: string, seats: number) => {
    return axiosInstance.post<EventDetailsResponse>(
      `/events/${eventId}/add-seats`,
      { seats },
    );
  },

  deleteEvent: async (eventId: string) => {
    return axiosInstance.delete(`/events/${eventId}`);
  },
  getEventById: async (eventId: string) => {
    return axiosInstance.get<EventDetailsResponse>(`/events/${eventId}`);
  }
};

export default EventService;
