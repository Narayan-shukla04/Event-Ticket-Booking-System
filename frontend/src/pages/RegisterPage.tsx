import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { authService } from "../service/Authservice";
import { setUser } from "../features/UserSlice";
import { useDispatch } from "react-redux";

type RegisterFields = {
  name: string;
  email: string;
  dob: string;
  password: string;
  confirmPassword: string;
};

export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFields>();

  const navigate=useNavigate()
 const dispatch = useDispatch();
  async function onSubmit(values: RegisterFields) {
   try {
        const { data } = await authService.register({
          name: values.name,
          email: values.email,
          dob: values.dob,
          password: values.password,
        });

       if(!data.user)return console.log("invalid login");

        dispatch(setUser(data.user));
       navigate("/home")

       } catch {
         setError("root", { message: "Could not connect to the server." });
       }
  }

  const inputClass =
    "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-indigo-600 focus:outline-none focus:ring-1 focus:ring-indigo-600";
  const errorClass = "mt-1 text-sm text-red-600";

  return (
    <main className="grid min-h-screen place-items-center bg-slate-100 px-4 py-8">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-8 text-slate-900 shadow-sm"
      >
        <h1 className="text-2xl font-bold">Create an account</h1>

        <div>
          <label htmlFor="name" className="font-medium">Full name</label>
          <input
            id="name"
            autoComplete="name"
            className={inputClass}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name", {
              setValueAs: (value: string) => value.trim(),
              required: "Enter your full name.",
            })}
          />
          {errors.name && <p id="name-error" className={errorClass}>{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="email" className="font-medium">Email</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={inputClass}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email", { required: "Enter your email address." })}
          />
          {errors.email && <p id="email-error" className={errorClass}>{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="dob" className="font-medium">Date of birth</label>
          <input
            id="dob"
            type="date"
            autoComplete="bday"
            className={inputClass}
            aria-describedby={errors.dob ? "dob-error" : undefined}
            {...register("dob", { required: "Select your date of birth." })}
          />
          {errors.dob && <p id="dob-error" className={errorClass}>{errors.dob.message}</p>}
        </div>

        <div>
          <label htmlFor="password" className="font-medium">Password</label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            className={inputClass}
            aria-describedby={errors.password ? "password-error" : undefined}
            {...register("password", {
              required: "Enter a password.",
              deps: ["confirmPassword"],
            })}
          />
          {errors.password && <p id="password-error" className={errorClass}>{errors.password.message}</p>}
        </div>

        <div>
          <label htmlFor="confirmPassword" className="font-medium">
            Confirm password
          </label>
          <input
            id="confirmPassword"
            type="password"
            autoComplete="new-password"
            className={inputClass}
            aria-describedby={errors.confirmPassword ? "confirm-error" : undefined}
            {...register("confirmPassword", {
              required: "Enter your password again.",
              validate: (value, fields) =>
                value === fields.password || "Your passwords do not match.",
            })}
          />
          {errors.confirmPassword && (
            <p id="confirm-error" className={errorClass}>
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {errors.root && (
          <p role="alert" className={errorClass}>{errors.root.message}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-indigo-600 py-2.5 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          {isSubmitting ? "Creating account…" : "Create account"}
        </button>

        <p className="text-center text-sm text-slate-600">
          Already have an account?{" "}
          <a href="/" className="font-medium text-indigo-700 hover:underline">
            Log in
          </a>
        </p>
      </form>
    </main>
  );
}