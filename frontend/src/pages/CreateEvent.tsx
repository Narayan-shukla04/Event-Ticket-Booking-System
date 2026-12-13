import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import EventService from "../service/EventService";
import { isAxiosError } from "axios";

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

const CreateEvent = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<EventForm>();

 const onSubmit = async (data: EventForm) => {
  try {
   await EventService.addEvent({
      ...data,
      date: new Date(data.date).toISOString(),
      price: Number(data.price),
    });

    navigate("/events");
  } catch (error) {
    if (isAxiosError(error) && error.response?.data?.message) {
      setError("root", { message: error.response.data.message });
    } else {
      setError("root", {
        message: "Something went wrong. Please try again.",
      });
    }
  }
};

  const inputStyle =
    "w-full rounded-lg border border-gray-300 px-4 py-3 mt-2 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500";

  const labelStyle = "text-sm font-medium text-gray-700";

  const errorStyle = "text-red-500 text-sm mt-1";

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-6 sm:p-10 shadow-md">

        <h1 className="text-3xl font-bold text-gray-900">
          Create Event
        </h1>

        <p className="mt-2 mb-8 text-sm text-gray-500">
          Enter your event details below.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
          noValidate
        >
          {/* Event Name */}
          <div>
            <label htmlFor="eventname" className={labelStyle}>
              Event Name
            </label>

            <input
              id="eventname"
              type="text"
              placeholder="Enter event name"
              className={inputStyle}
              {...register("eventname", {
                required: "Event name is required",
                setValueAs: (value: string) => value.trim(),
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
              placeholder="Enter event venue"
              className={inputStyle}
              {...register("venue", {
                required: "Venue is required",
                setValueAs: (value: string) => value.trim(),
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
                Total Seats
              </label>

              <input
                id="seats"
                type="number"
                placeholder="100"
                className={inputStyle}
                {...register("seats", {
                  required: "Seats are required",
                  valueAsNumber: true,
                  min: {
                    value: 1,
                    message: "Minimum 1 seat is required",
                  },
                  validate: (value) =>
                    Number.isInteger(value) || "Enter a whole number",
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
                defaultValue=""
                {...register("category", {
                  required: "Select a category",
                })}
              >
                <option value="" disabled>
                  Select category
                </option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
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
                Event Date & Time
              </label>

              <input
                id="date"
                type="datetime-local"
                className={inputStyle}
                {...register("date", {
                  required: "Event date is required",
                  validate: (value) =>
                    new Date(value).getTime() > Date.now() ||
                    "Select a future date and time",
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
                step="0.01"
                placeholder="499"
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

          {/* Server Error */}
          {errors.root && (
            <p role="alert" className={errorStyle}>
              {errors.root.message}
            </p>
          )}

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={() => navigate("/home")}
              className="w-full cursor-pointer rounded-lg border border-gray-300 py-3 font-medium text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full cursor-pointer rounded-lg bg-indigo-600 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:opacity-50"
            >
              {isSubmitting ? "Creating..." : "Create Event"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default CreateEvent;