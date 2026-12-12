import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import EventService, { type EventDetails } from "../service/EventService";
import BookingService from "../service/BookingSevice";
import axios from "axios";

const BookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState<EventDetails | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const getEvent = async () => {
      if (!id) {
        setError("Missing event ID.");
        setLoading(false);
        return;
      }

      try {
        const response = await EventService.getEventById(id);
        setEvent(response.data.data);
      } catch (error) {
        axios.isAxiosError(error) && error.response
          ? setError(error.response.data.message || "Event not found.")
          : setError("Event not found.");

      } finally {
        setLoading(false);
      }
    };

    getEvent();
  }, [id]);

  const handleBooking = async () => {
    if (!event || event.seats < quantity || booking) return;

    try {
      setBooking(true);
      setError("");

      await BookingService.bookEvent(event._id, quantity);
      navigate("/home");
    } catch (error) {
      axios.isAxiosError(error) && error.response
        ? setError(error.response.data.message || "Booking failed.")
        : setError("Booking failed.");
    } finally {
      setBooking(false);
    }
  };

  if (loading) {
    return <p className="mt-20 text-center">Loading...</p>;
  }

  if (!event) {
    return (
      <p className="mt-20 text-center text-red-500">
        {error || "Event not found"}
      </p>
    );
  }

  const soldOut = event.seats <= 0;
  const totalPrice = Number(event.price) * quantity;

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-5">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-md">

        {/* Category and availability */}
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-indigo-100 px-4 py-1 text-sm font-medium capitalize text-indigo-700">
            {event.category}
          </span>

          <span
            className={`text-sm font-semibold ${
              soldOut ? "text-red-500" : "text-green-600"
            }`}
          >
            {soldOut ? "Sold Out" : `${event.seats} seats available`}
          </span>
        </div>

        {/* Event Name */}
        <h1 className="mt-5 text-3xl font-bold text-slate-900">
          {event.eventname}
        </h1>

        {/* Event Details */}
        <div className="mt-6 space-y-4 text-gray-600">
          <div className="flex justify-between gap-4">
            <span>Venue</span>
            <span className="text-right font-medium">
              {event.venue}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Date</span>
            <span className="font-medium">
              {new Date(event.date).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Time</span>
            <span className="font-medium">
              {new Date(event.date).toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
              })}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Price per ticket</span>
            <span className="font-semibold text-indigo-600">
              ₹{event.price}
            </span>
          </div>
        </div>

        <hr className="my-6 border-gray-200" />

        {/* Ticket Quantity */}
        {!soldOut && (
          <>
            <div className="flex items-center justify-between">
              <span className="font-medium">Number of tickets</span>

              <div className="flex items-center gap-5">
                <button
                  onClick={() => setQuantity(quantity - 1)}
                  disabled={quantity <= 1 || booking}
                  aria-label="Decrease quantity"
                  className="h-9 w-9 cursor-pointer rounded-lg bg-gray-100 text-xl hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  −
                </button>

                <span className="text-lg font-semibold">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity(quantity + 1)}
                  disabled={quantity >= event.seats || booking}
                  aria-label="Increase quantity"
                  className="h-9 w-9 cursor-pointer rounded-lg bg-gray-100 text-xl hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  +
                </button>
              </div>
            </div>

            {/* Total Price */}
            <div className="my-6 flex items-center justify-between">
              <span className="text-lg font-semibold">
                Total Amount
              </span>

              <span className="text-2xl font-bold text-indigo-600">
                ₹{totalPrice.toLocaleString("en-IN")}
              </span>
            </div>
          </>
        )}

        {error && (
          <p role="alert" className="mb-4 text-sm text-red-500">
            {error}
          </p>
        )}

        {/* Booking Button */}
        <button
          onClick={handleBooking}
          disabled={soldOut || booking}
          className={`w-full rounded-xl py-3 font-semibold text-white transition ${
            soldOut
              ? "cursor-not-allowed bg-gray-400"
              : "cursor-pointer bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60"
          }`}
        >
          {soldOut ? "Sold Out" : booking ? "Booking..." : "Book Now"}
        </button>

        <button
          onClick={() => navigate("/home")}
          className="mt-4 w-full cursor-pointer py-2 text-sm font-medium text-gray-500 hover:text-indigo-600"
        >
          Back to Events
        </button>
      </div>
    </main>
  );
};

export default BookingPage;