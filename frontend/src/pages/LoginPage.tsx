import { useForm } from "react-hook-form";
import { authService } from "../service/Authservice";
import {useNavigate} from "react-router"
import axios from "axios";
import { useDispatch } from "react-redux";
import { setUser } from "../features/UserSlice";

type LoginFields = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFields>();

const navigate=useNavigate()
const dispatch = useDispatch();

  async function onSubmit(values: LoginFields) {
    try {
     const {data} = await authService.login(values);

    if(!data.user)return console.log("invalid login");

    dispatch(setUser(data.user));




    navigate("/home")
      
    } catch (error){
     if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message || error.message;
    console.error(message); 
    }
  }
  }
  const inputClass =
    "mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-600 focus:outline-none focus:ring-1 focus:ring-indigo-600";

  return (
    <main className="grid min-h-screen place-items-center bg-slate-100 px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="w-full max-w-sm space-y-5 rounded-2xl bg-white p-8 shadow-sm"
      >
        <h1 className="text-2xl font-bold text-slate-900">Log in</h1>

        <div>
          <label htmlFor="email" className="font-medium">Email</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={inputClass}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email", {
              required: "Enter your email address.",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address.",
              },
            })}
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-sm text-red-600">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="password" className="font-medium">Password</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            className={inputClass}
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "password-error" : undefined}
            {...register("password", { required: "Enter your password." })}
          />
          {errors.password && (
            <p id="password-error" className="mt-1 text-sm text-red-600">
              {errors.password.message}
            </p>
          )}
        </div>

        {errors.root && (
          <p role="alert" className="text-sm text-red-600">
            {errors.root.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-indigo-600 py-2.5 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          {isSubmitting ? "Logging in…" : "Log in"}
        </button>

        <p className="text-center text-sm text-slate-600">
          Don't have an account?{" "}
          <a href="/register" className="font-medium text-indigo-700 hover:underline">
            register
          </a>
        </p>
      </form>
    </main>
  );
}