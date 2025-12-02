import { Link } from "react-router";
import { useAuthStore } from "../store/authStore";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, logout } = useAuthStore();

  const handleLogout = async () => {
    const { message } = await logout();
    toast.success(message);
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#252422] text-[#FFFCF5] shadow-md mb-2 md:mb-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 md:px-8 py-4 md:py-5">
        <Link to={"/"}>
          <span className="font-semibold tracking-wider md:text-lg lg:text-xl cursor-pointer">
            📔Khushi Book Collections
          </span>
        </Link>

        {!user ? (
          <div className="flex items-center space-x-4 md:space-x-6 md:text-lg">
            <Link to={"/login"}>
              <span className="hover:underline">Add book</span>
            </Link>

            <Link to={"/login"}>
              <span className="hover:underline">Log in</span>
            </Link>

            <Link to={"/signup"}>
              <button className="bg-[#403D39] px-3 py-2 rounded hover:bg-[#EB5E28] transition">
                Sign up
              </button>
            </Link>
          </div>
        ) : (
          <div className="flex items-center space-x-4 md:space-x-6 md:text-lg">
            <Link to={"/add-book"}>
              <button className="bg-[#403D39] px-3 py-2 rounded hover:bg-[#EB5E28] transition">
                Add book
              </button>
            </Link>
            <button onClick={handleLogout} className="hover:underline">
              Log out ({user.username})
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
