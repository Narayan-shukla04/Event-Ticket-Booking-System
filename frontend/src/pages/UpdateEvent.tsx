import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router";
import axios from "axios";
import EventService from "../service/EventService";

const categories = [
  "corporate",
  "social",
  "cultural",
  "educational",
  "sports",
  "charity",
  "concert",
  "conference",
  "theatre",
  "other",
] as const;

type EventForm = {
  eventname: string;
  venue: string;
  seats: number;
  category: (typeof categories)[number];
  date: string;
  price: number;
};

const UpdateEvent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty, dirtyFields },
  } = useForm<EventForm>();

  // Fetch existing event details

  useEffect(() => {



    const getEvent = async () => {
      try {
        const response = await EventService.getEventById(id!);

        const event = response.data.data;




        const date = new Date(event.date);

        const localDate = new Date(
          date.getTime() - date.getTimezoneOffset() * 60000
        )
          .toISOString()
          .slice(0, 16);

        reset({
          eventname: event.eventname,
          venue: event.venue,
          seats: event.seats,
          category: event.category,
          date: localDate,
          price: Number(event.price),
        });
      } catch {
        setError("Failed to fetch event details");
      } finally {
        setLoading(false);
      }
    };

    getEvent();
  }, [id, reset]);

  // Update event
  const onSubmit = async (data: EventForm) => {
    try {
      setError("");

      const updates = {
        ...(dirtyFields.eventname && { eventname: data.eventname }),
        ...(dirtyFields.venue && { venue: data.venue }),
        ...(dirtyFields.seats && { seats: data.seats }),
        ...(dirtyFields.category && { category: data.category }),
        ...(dirtyFields.date && {
          date: new Date(data.date).toISOString(),
        }),
        ...(dirtyFields.price && { price: String(data.price) }),
      };

      await EventService.updateEvent(id!, updates);

      navigate("/home");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setError(error.response?.data?.message || "Update failed");
      } else {
        setError("Something went wrong");
      }
    }
  };

  const inputStyle =
    "mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200";

  const labelStyle = "text-sm font-medium text-gray-700";

  const errorStyle = "mt-1 text-sm text-red-500";

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading event details...
      </div>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-8 shadow-md">

        <h1 className="text-3xl font-bold text-slate-900">
          Update Event
        </h1>

        <p className="mb-8 mt-2 text-sm text-gray-500">
          Edit your event details and save changes.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >
          {/* Event Name */}
          <div>
            <label htmlFor="eventname" className={labelStyle}>
              Event Name
            </label>

            <input disabled
              id="eventname"
              type="text"
              className={inputStyle}
              {...register("eventname", {
                required: "Event name is required",
              })}
            />

            <p className={errorStyle}>
              {errors.eventname?.message}
            </p>
          </div>

          {/* Venue */}
          <div>
            <label htmlFor="venue" className={labelStyle}>
              Venue
            </label>

            <input
              id="venue"
              type="text"
              className={inputStyle}
              {...register("venue", {
                required: "Venue is required",
              })}
            />

            <p className={errorStyle}>
              {errors.venue?.message}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            {/* Seats */}
            <div>
              <label htmlFor="seats" className={labelStyle}>
                Available Seats
              </label>

              <input
                id="seats"
                type="number"
                className={inputStyle}
                {...register("seats", {
                  required: "Seats are required",
                  valueAsNumber: true,
                  min: {
                    value: 0,
                    message: "Seats cannot be negative",
                  },
                  validate: (value) =>
                    Number.isInteger(value) ||
                    "Enter a whole number",
                })}
              />

              <p className={errorStyle}>
                {errors.seats?.message}
              </p>
            </div>

            {/* Category */}
            <div>
              <label htmlFor="category" className={labelStyle}>
                Category
              </label>

              <select
                id="category"
                className={`${inputStyle} capitalize`}
                {...register("category", {
                  required: "Category is required",
                })}
              >
                <option value="">Select Category</option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() +
                      category.slice(1)}
                  </option>
                ))}
              </select>

              <p className={errorStyle}>
                {errors.category?.message}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            {/* Date and Time */}
            <div>
              <label htmlFor="date" className={labelStyle}>
                Date & Time
              </label>

              <input
                id="date"
                type="datetime-local"
                className={inputStyle}
                {...register("date", {
                  required: "Date is required",
                  validate: (value) =>
                    !dirtyFields.date ||
                    new Date(value).getTime() > Date.now() ||
                    "Select a future date",
                })}
              />

              <p className={errorStyle}>
                {errors.date?.message}
              </p>
            </div>

            {/* Price */}
            <div>
              <label htmlFor="price" className={labelStyle}>
                Ticket Price (₹)
              </label>

              <input
                id="price"
                type="number"
                step="1.00"
                className={inputStyle}
                {...register("price", {
                  required: "Price is required",
                  valueAsNumber: true,
                  min: {
                    value: 0,
                    message: "Price cannot be negative",
                  },
                })}
              />

              <p className={errorStyle}>
                {errors.price?.message}
              </p>
            </div>
          </div>

          {error && (
            <p role="alert" className={errorStyle}>
              {error}
            </p>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={() => navigate("/events")}
              className="w-full cursor-pointer rounded-lg border border-gray-300 py-3 font-medium hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!isDirty || isSubmitting}
              className="w-full cursor-pointer rounded-lg bg-indigo-600 py-3 font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? "Updating..." : "Update Event"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default UpdateEvent;