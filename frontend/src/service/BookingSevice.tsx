import axiosInstance from "../api/axios.instance";

export type BookingRecord = {
  _id: string;
  tickets: number;
  status: "confirmed" | "cancelled";
  totalPrice: number;
  eventId: {
    _id: string;
    eventname: string;
    venue: string;
    date: string;
  } | null;
};

type BookingsResponse = {
  success: boolean;
  message: string;
  data: BookingRecord[];
};

const BookingService = {
  bookEvent: async (eventId: string, seats: number) => {
    const response = await axiosInstance.post(`/events/${eventId}/book`, {
      seats,
    });
    return response.data;
  },

  addEventSeats: async (eventId: string, seats: number) => {
    const response = await axiosInstance.post(`/events/${eventId}/add-seats`, {
      seats,
    });
    return response.data;
  },

  viewBookings: async () => {
    const response = await axiosInstance.get<BookingsResponse>("/bookings/me");
    return response.data;
  },

  cancelBooking: async (bookingId: string) => {
    const response = await axiosInstance.post(
      `/bookings/${bookingId}/cancel`,
    );
    return response.data;
  },
};

export default BookingService;
