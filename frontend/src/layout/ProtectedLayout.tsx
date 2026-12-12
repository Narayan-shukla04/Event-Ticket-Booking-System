import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router"; // or "react-router-dom" depending on your version

const PublicLayout = () => {
  const user = useSelector((state: any) => state.user.user);

  if (!user) {
    return <Navigate to="/home"  />;
  }

  return <Outlet />;
};

export default PublicLayout;