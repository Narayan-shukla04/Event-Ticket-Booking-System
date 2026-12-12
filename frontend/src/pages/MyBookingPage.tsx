import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import BookingService, { type BookingRecord } from "../service/BookingSevice";

const MyBookingPage = () => {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancelError, setCancelError] = useState("");
  const [cancellingBookingId, setCancellingBookingId] = useState<string | null>(null);

  const handleCancelBooking = async (bookingId: string) => {
    setCancelError("");
    setCancellingBookingId(bookingId);
    try {
      await BookingService.cancelBooking(bookingId);
      setBookings((currentBookings) =>
        currentBookings.map((booking) =>
          booking._id === bookingId
            ? { ...booking, status: "cancelled" }
            : booking,
        ),
      );
    } catch {
      setCancelError("Unable to cancel this booking. Please try again.");
    } finally {
      setCancellingBookingId(null);
    }
  };

  useEffect(() => {
    const getBookings = async () => {
      try {
        const response = await BookingService.viewBookings();
        setBookings(response.data);
      } catch {
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    getBookings();
  }, []);

  const totalEvents = new Set(
    bookings.flatMap((booking) =>
      booking.status === "confirmed" && booking.eventId
        ? [booking.eventId._id]
        : [],
    ),
  ).size;

  const totalTickets = bookings.reduce(
    (total, booking) =>
      booking.status === "confirmed" ? total + booking.tickets : total,
    0,
  );

  if (loading) {
    return (
      <p className="mt-20 text-center text-gray-500">Loading bookings...</p>
    );
  }

  if (error) {
    return <p className="mt-20 text-center text-red-500">{error}</p>;
  }

  return (
    <main className="min-h-screen bg-slate-100">
      <div className="mx-auto max-w-5xl px-5 py-10">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-slate-900">My Bookings</h1>

          <button
            onClick={() => navigate("/home")}
            className="cursor-pointer rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Browse Events
          </button>
        </div>

        {/* Booking Summary */}
        <div className="mb-8 grid grid-cols-2 gap-5">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-500">Events Booked</p>

            <h2 className="mt-2 text-3xl font-bold text-indigo-600">
              {totalEvents}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-500">Total Tickets</p>

            <h2 className="mt-2 text-3xl font-bold text-indigo-600">
              {totalTickets}
            </h2>
          </div>
        </div>

        {cancelError && (
          <p role="alert" className="mb-5 text-sm text-red-600">
            {cancelError}
          </p>
        )}

        {/* Empty State */}
        {bookings.length === 0 && (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
            <h2 className="text-xl font-semibold">No bookings yet</h2>

            <p className="mt-2 text-gray-500">
              Your booked events will appear here.
            </p>
          </div>
        )}

        {/* Booking Cards */}
        <div className="space-y-5">
          {bookings.map((booking) => {
            const event = booking.eventId;
            if (!event) return null;

            return (
              <div
                key={booking._id}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-xl font-bold text-slate-900">
                    {event.eventname}
                  </h2>

                  <span className="shrink-0 rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-semibold text-indigo-700">
                    {booking.tickets}{" "}
                    {booking.tickets === 1 ? "Ticket" : "Tickets"}
                  </span>
                  <div className="flex items-center gap-5">
                    {booking.status === "confirmed" && (
                      <button
                        onClick={() => handleCancelBooking(booking._id)}
                        disabled={cancellingBookingId !== null}
                        className="rounded-full bg-red-700 p-2 text-white hover:bg-red-900 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {cancellingBookingId === booking._id
                          ? "Cancelling..."
                          : "Cancel booking"}
                      </button>
                    )}

                    {booking.status === "cancelled" && (
                      <span className="shrink-0 rounded-full bg-red-100 px-4 py-1.5 text-sm font-semibold text-red-700">
                        Cancelled
                      </span>
                    )}
                  </div>
                </div>

                <hr className="my-5 border-gray-200" />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  {/* Venue */}
                  <div>
                    <p className="mb-1 text-sm text-gray-500">Venue</p>
                    <p className="font-medium text-slate-800">{event.venue}</p>
                  </div>

                  {/* Date */}
                  <div>
                    <p className="mb-1 text-sm text-gray-500">Event Date</p>
                    <p className="font-medium text-slate-800">
                      {new Date(event.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                  {/* Time */}
                  <div>
                    <p className="mb-1 text-sm text-gray-500">Event Time</p>
                    <p className="font-medium text-slate-800">
                      {new Date(event.date).toLocaleTimeString("en-IN", {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                      })}
                    </p>
                  </div>

                  <div>
                    <p className="mb-1 text-sm text-gray-500">Booking ID</p>
                    <p className="font-medium text-slate-800">{booking._id}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
};

export default MyBookingPage;
