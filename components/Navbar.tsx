import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center p-5 shadow-md bg-white">

      <h1 className="text-2xl font-bold text-blue-600">
        Accredian
      </h1>

      <ul className="hidden md:flex gap-6 font-medium">
        <li className="cursor-pointer hover:text-blue-600">
          Home
        </li>

        <li className="cursor-pointer hover:text-blue-600">
          Programs
        </li>

        <li className="cursor-pointer hover:text-blue-600">
          About
        </li>

        <li className="cursor-pointer hover:text-blue-600">
          Contact
        </li>
      </ul>

      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
        Login
      </button>

    </nav>
  );
};

export default Navbar;

