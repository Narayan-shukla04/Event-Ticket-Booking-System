import { Route, Routes } from "react-router";
import PublicLayout from "../layout/PublicLayout";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import ProtectedLayout from "../layout/ProtectedLayout";
import HomePage from "../pages/HomePage";
import EventPage from "../pages/CreateEvent";
import BookingPage from "../pages/BookingPage";
import MyBookingPage from "../pages/MyBookingPage";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchCurrentUser } from "../features/UserSlice";
import type { AppDispatch } from "../app/store";
import UpdateEvent from "../pages/UpdateEvent";


const Approuter = () => {
  const dispatch = useDispatch<AppDispatch>();


  useEffect(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);


  return (<>
    <Routes>
      <Route  element={<PublicLayout />}>
        <Route path="" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Route>

    <Route  element={<ProtectedLayout/>}>

    <Route path="/home" element={<HomePage/>}/>
    <Route path="/booking/:id" element={<BookingPage/>}/>
    <Route path="/my-bookings" element={<MyBookingPage/>}/>

    <Route path="/create-event" element={<EventPage/>}/>
    <Route path="/update-event/:id" element={<UpdateEvent/>}/>


    </Route>


    </Routes>
    </>
  );
};

export default Approuter;
