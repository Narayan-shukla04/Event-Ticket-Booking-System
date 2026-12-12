import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import EventService from "../service/EventService";
import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import type { EventData } from "../service/EventService";

const categoryColors = {
  corporate: "bg-blue-100 text-blue-700",
  social: "bg-pink-100 text-pink-700",
  cultural: "bg-purple-100 text-purple-700",
  educational: "bg-yellow-100 text-yellow-700",
  sports: "bg-green-100 text-green-700",
  charity: "bg-orange-100 text-orange-700",
  other: "bg-gray-100 text-gray-700",
};

const HomePage = () => {
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.user.user);

  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [events, setEvents] = useState<EventData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [seatCounts, setSeatCounts] = useState<Record<string, string>>({});

  useEffect(() => {
    const getEvents = async () => {
      try {
        const { data } = await EventService.getEvents();
        setEvents(data.eventFiltring);
      } catch {
        setError("Unable to load events.");
      } finally {
        setLoading(false);
      }
    };

    getEvents();
  }, []);

  const updateSeats = async (eventId: string, seats: number) => {
    if (!Number.isInteger(seats) || seats <= 0) {
      setError("Enter a positive whole number of seats.");
      return;
    }

    try {
      await EventService.updateEvent(eventId, { seats });
      setEvents((currentEvents) =>
        currentEvents.map((event) =>
          event._id === eventId ? { ...event, seats } : event,
        ),
      );
      setSeatCounts((currentCounts) => ({
        ...currentCounts,
        [eventId]: "",
      }));
      setError("");
    } catch {
      setError("Unable to update seats.");
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}

      {/* Event Section */}
      <section className="mx-auto max-w-7xl px-5 py-10">
        <h2 className="mb-8 text-3xl font-bold text-slate-900">
          Upcoming Events
        </h2>

        {loading && (
          <p className="text-center text-gray-500">Loading events...</p>
        )}

        {error && <p className="text-center text-red-500">{error}</p>}

        {!loading && !error && events.length === 0 && (
          <p className="text-center text-gray-500">No upcoming events found.</p>
        )}

        {/* Event Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <div
              key={event._id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
            >
              {/* Category */}
              <div className="flex items-center justify-between">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                    categoryColors[event.category]
                  }`}
                >
                  {event.category}
                </span>

                <span
                  className={`text-sm font-medium ${
                    event.seats > 0 ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {event.seats > 0 ? `${event.seats} seats left` : "Sold out"}
                </span>
              </div>

              {/* Event Name */}
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                {event.eventname}
              </h3>

              {/* Event Details */}
              <div className="mt-4 mb-6 flex-1 space-y-3 text-sm text-slate-600">
                <p>
                  <span className="font-semibold">Venue: </span>
                  {event.venue}
                </p>

                <p>
                  <span className="font-semibold">Date: </span>
                  {new Date(event.date).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>

                <p>
                  <span className="font-semibold">Time: </span>
                  {new Date(event.date).toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </p>
              </div>

              {/* Price and Booking */}
              {user?.role === "user" && (
                <div className="flex items-center gap-2">
                  <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700">
                    add seats
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-slate-200 pt-5">
                <h3 className="text-2xl font-bold text-indigo-600">
                  {Number(event.price) === 0 ? "Free" : `₹${event.price}`}
                </h3>

                <div className="flex items-center gap-2">
                  {user?.role === "admin" && (
                    <button
                      className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-300"
                      onClick={() =>
                        setEditingEventId((currentId) =>
                          currentId === event._id ? null : event._id,
                        )
                      }
                    >
                      edit event
                    </button>
                  )}
                  <button
                    disabled={event.seats <= 0}
                    onClick={() => navigate(`/booking/${event._id}`)}
                    className="cursor-pointer rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-gray-300"
                  >
                    {event.seats > 0 ? "Book Now" : "Sold Out"}
                  </button>
                </div>
              </div>
              {editingEventId === event._id && (
                <div className="mt-8 flex justify-around gap-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      placeholder="Enter number of seats "
                      value={seatCounts[event._id] ?? ""}
                      onChange={(e) =>
                        setSeatCounts((currentCounts) => ({
                          ...currentCounts,
                          [event._id]: e.target.value,
                        }))
                      }
                      className="w-32 rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                    />
                    <button
                      className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-300"
                      onClick={() => {
                        const count = seatCounts[event._id];
                        if (count !== undefined && count !== "") {
                          updateSeats(event._id, Number(count));
                        }
                      }}
                    >
                      increase seats
                    </button>
                  </div>
                  <button
                    className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-300"
                    onClick={() => navigate(`/update-event/${event._id}`)}
                  >
                    other updates
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default HomePage;
