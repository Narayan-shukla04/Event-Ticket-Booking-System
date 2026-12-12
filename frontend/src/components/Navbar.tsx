import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { clearUser } from "../features/UserSlice";
import { authService } from "../service/Authservice";
import type { AppDispatch, RootState } from "../app/store";

const Navbar = () => {
  const user = useSelector((state: RootState) => state.user.user);
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const [logoutError, setLogoutError] = useState("");

  const role = user?.role || "unauthenticated";

  const handleLogout = async () => {
    setLogoutError("");
    try {
      await authService.logout();
      dispatch(clearUser());
      navigate("/", { replace: true });
    } catch {
      setLogoutError("Unable to log out. Please try again.");
    }
  };

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
        <h1
          onClick={() => navigate("/")}
          className="cursor-pointer text-2xl font-bold text-indigo-600"
        >
          EventHub
        </h1>

        <div className="flex items-center space-x-4">
          {logoutError && (
            <p role="alert" className="text-sm text-red-600">
              {logoutError}
            </p>
          )}
         { role !== "unauthenticated" && (
            <button
            onClick={() => navigate("/my-bookings")}
            className="cursor-pointer rounded-lg px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            My Bookings
          </button>)}
          {role === "unauthenticated" && (
            <>
              <button
                onClick={() => navigate("/")}
                className="cursor-pointer rounded-lg px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
              >
                Login
              </button>
              <button
                onClick={() => navigate("/register")}
                className="cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
              >
                Register
              </button>
            </>
          )}

          {role === "admin" && (
            <button
              onClick={() => navigate("/create-event")}
              className="cursor-pointer rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
            >
              + Create Event
            </button>
          )}

          {role !== "unauthenticated" && (
            <button
              onClick={handleLogout}
              className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;