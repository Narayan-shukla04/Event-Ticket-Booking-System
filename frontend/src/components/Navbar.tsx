import { useNavigate } from "react-router";


const Navbar = () => {

const navigate=useNavigate();

  return (
    <nav className="h-12 w-full px-4 py-2 flex justify-between items-center bg-gray-300  shadow-sm">
   
      <div 
        className="font-bold text-xl py-1 px-3 rounded-lg bg-gray-900 text-white"
        aria-label="ETBS Home"
      >
        ETBS
      </div>

   
      <div className="flex gap-4">
        <button 
          className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-medium py-1.5 px-3 rounded-lg transition-colors duration-200"
          aria-label="Login to your account"
          onClick={() => navigate("/")}
        >
          Login
        </button>

        <button 
          className="bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-medium py-1.5 px-3 rounded-lg transition-colors duration-200"
          aria-label="Create a new account"
          onClick={() => navigate("/register")}
        >
          Register
        </button>
      </div>
    </nav>
  );
};

export default Navbar;