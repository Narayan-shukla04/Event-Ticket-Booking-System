import { Route, Routes } from "react-router";
import PublicLayout from "../layout/PublicLayout";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import ProtectedLayout from "../layout/ProtectedLayout";
import HomePage from "../pages/HomePage";

const Approuter = () => {
  return (
    <Routes>
      <Route  element={<PublicLayout />}>
        <Route path="" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Route>

    <Route  element={<ProtectedLayout/>}>

    <Route path="/home" element={<HomePage/>}/>

    </Route>


    </Routes>
  );
};

export default Approuter;
