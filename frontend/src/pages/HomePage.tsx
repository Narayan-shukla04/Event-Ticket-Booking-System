import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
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
  concert: "bg-red-100 text-red-700",
  conference: "bg-cyan-100 text-cyan-700",
  theatre: "bg-violet-100 text-violet-700",
  other: "bg-gray-100 text-gray-700",
};

const HomePage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search")?.trim() ?? "";
  const user = useSelector((state: RootState) => state.user.user);

  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [events, setEvents] = useState<EventData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [seatCounts, setSeatCounts] = useState<Record<string, string>>({});
  const [deletingEventId, setDeletingEventId] = useState<string | null>(null);
  const [addingSeatsEventId, setAddingSeatsEventId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const getEvents = async () => {
      setLoading(true);
      setError("");
      setEvents([]);

      try {
        if (searchQuery) {
          const { data } = await EventService.getSearchEvents(searchQuery);
          if (!cancelled) setEvents(data.events);
        } else {
          const { data } = await EventService.getEvents();
          if (!cancelled) setEvents(data.eventFiltring);
        }
      } catch {
        if (!cancelled) {
          setError(searchQuery ? "Unable to search events." : "Unable to load events.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    getEvents();

    return () => {
      cancelled = true;
    };
  }, [searchQuery]);

  const addSeats = async (eventId: string, seats: number) => {
    if (!Number.isInteger(seats) || seats <= 0) {
      setError("Enter a positive whole number of seats.");
      return;
    }

    setAddingSeatsEventId(eventId);
    setError("");

    try {
      const { data } = await EventService.addEventSeats(eventId, seats);
      setEvents((currentEvents) =>
        currentEvents.map((event) =>
          event._id === eventId
            ? { ...event, seats: data.data.seats }
            : event,
        ),
      );
      setSeatCounts((currentCounts) => ({
        ...currentCounts,
        [eventId]: "",
      }));
    } catch {
      setError("Unable to add seats.");
    } finally {
      setAddingSeatsEventId(null);
    }
  };

  const deleteEvent = async (eventId: string, eventName: string) => {
    const confirmed = window.confirm(
      `Delete "${eventName}"? Its associated bookings will also be deleted.`,
    );
    if (!confirmed) return;

    setDeletingEventId(eventId);
    setError("");

    try {
      await EventService.deleteEvent(eventId);
      setEvents((currentEvents) =>
        currentEvents.filter((event) => event._id !== eventId),
      );
      setEditingEventId((currentId) =>
        currentId === eventId ? null : currentId,
      );
      setSeatCounts((currentCounts) => {
        const remainingCounts = { ...currentCounts };
        delete remainingCounts[eventId];
        return remainingCounts;
      });
    } catch {
      setError("Unable to delete event. Please try again.");
    } finally {
      setDeletingEventId(null);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}

      {/* Event Section */}
      <section className="mx-auto max-w-7xl px-5 py-10">
        <h2 className="mb-8 text-3xl font-bold text-slate-900">
          {searchQuery ? `Search results for "${searchQuery}"` : "Upcoming Events"}
        </h2>

        {loading && (
          <p className="text-center text-gray-500">Loading events...</p>
        )}

        {error && <p className="text-center text-red-500">{error}</p>}

        {!loading && !error && events.length === 0 && (
          <p className="text-center text-gray-500">
            {searchQuery ? "No events match your search." : "No upcoming events found."}
          </p>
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
              <div className="flex items-center justify-between border-t border-slate-200 pt-5">
                <h3 className="text-2xl font-bold text-indigo-600">
                  {Number(event.price) === 0 ? "Free" : `₹${event.price}`}
                </h3>

                <div className="flex items-center gap-2">
                  {user?.role === "admin" && (
                    <>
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
                      <button
                        disabled={deletingEventId !== null}
                        className="rounded-lg bg-red-100 px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-200 disabled:cursor-not-allowed disabled:opacity-60"
                        onClick={() => deleteEvent(event._id, event.eventname)}
                      >
                        {deletingEventId === event._id ? "Deleting..." : "Delete"}
                      </button>
                    </>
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
                      min="1"
                      step="1"
                    />
                    <button
                      disabled={addingSeatsEventId === event._id}
                      className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-300 disabled:cursor-not-allowed disabled:opacity-60"
                      onClick={() => {
                        const count = seatCounts[event._id];
                        if (count !== undefined && count !== "") {
                          addSeats(event._id, Number(count));
                        }
                      }}
                    >
                      {addingSeatsEventId === event._id ? "Adding..." : "Add seats"}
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
