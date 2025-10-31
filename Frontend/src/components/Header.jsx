import { useState } from "react";

const Header = () => {
  const [auth, setAuth] = useState(true);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const handleProfileMenuToggle = () => {
    setIsProfileMenuOpen((prev) => !prev);
  };

  return (
    <div
      id="navbar"
      className="py-5 w-full bg-white text-gray-900 flex justify-between items-center px-10 border-b border-gray-200"
    >
      <h1 className="text-2xl font-semibold">Task Manager App</h1>
      <div className="navbar-right">
        {auth ? (
          <div
            onClick={handleProfileMenuToggle}
            id="profile"
            className="relative border-2 h-8 w-8 rounded-full flex items-center justify-center cursor-pointer"
          >
            <i className="ri-user-3-line text-xl"></i>
            {isProfileMenuOpen && (
              <div>
                <div className="absolute top-10 right-0 w-48 bg-white border border-gray-200 rounded-md shadow-lg py-2">
                  <button
                    onClick={() => setAuth(false)}
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={() => setAuth(true)}
            className="bg-blue-600 text-white px-3 py-2 rounded-md font-semibold tracking-wide leading-none cursor-pointer hover:bg-blue-700 active:scale-95 transform ease-in duration-200"
          >
            Login
          </button>
        )}
      </div>
    </div>
  );
};
export default Header;
