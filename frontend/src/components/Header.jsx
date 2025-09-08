import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <div className="flex justify-between px-40 py-10 shadow-lg text-center">
      <h1 className="text-2xl font-bold">
        Book<span className="text-yellow-500">Haven</span>
      </h1>
      <div className="flex space-x-24 ">
        <ul className="flex space-x-14 text-xl ">
          <li>Home</li>
          <li>Components</li>
          <li>Book view</li>
          <li>Contact</li>
        </ul>
        <div className="flex space-x-4">
          <div className="flex border-2 border-gray-300 px-3 pt-1 rounded-lg">
            <i className="fa-solid fa-user mt-1"></i>
            <h1>User</h1>
          </div>
          <input
            className="bg-gray-200 pl-2 rounded-lg text-black"
            type="text"
            placeholder="Search Product"
          />
          <NavLink to="/cart">
            <i className="fa-solid fa-shopping-cart text-3xl  text-yellow-500 rounded-lg"></i>
          </NavLink>{" "}
        </div>
      </div>
    </div>
  );
};

export default Header;
