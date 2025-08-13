import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import ProfilePicture from "./ProfilePicture";

const UserModal = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/"); 
  };

  return (
    <div className="flex flex-col bg-white p-6 md:p-10 gap-3 shadow-md rounded-sm w-72 md:w-80">
      <div className="flex items-center gap-4">
        <ProfilePicture user={user} />
        <h1 className="text-lg md:text-xl font-bold">{user?.displayName}</h1>
      </div>
      <button
        className="border-2 bg-blue-900 p-2 md:p-3 rounded-sm font-bold text-white w-full"
        onClick={() => navigate("/profile")}
      >
        View and edit profile
      </button>
      <h1 className="cursor-pointer hover:bg-gray-100 p-2 rounded">My ADS</h1>
      <h1 className="cursor-pointer hover:bg-gray-100 p-2 rounded">Buy Business Packages</h1>
      <h1 className="cursor-pointer hover:bg-gray-100 p-2 rounded">View Cart</h1>
      <h1 className="cursor-pointer hover:bg-gray-100 p-2 rounded">Bought Packages & Billing</h1>
      <h1 className="cursor-pointer hover:bg-gray-100 p-2 rounded">Help</h1>
      <h1 className="cursor-pointer hover:bg-gray-100 p-2 rounded">Settings</h1>
      <h1
        className="cursor-pointer hover:bg-gray-100 p-2 rounded text-red-600 font-semibold"
        onClick={handleLogout}
      >
        Logout
      </h1>
    </div>
  );
};

export default UserModal;
