import { NavLink } from "react-router-dom";

const Dash = () => {
  return (
    <div className="bg-orange-600 w-[20%] h-screen fixed space-y-6 pt-16 pl-10 font-bold">
      <NavLink to="/" className="flex gap-3 text-white text-xl">
        <i className="fa-solid fa-house"></i>
        <p>Dashboard</p>
      </NavLink>
      <NavLink to="/book" className="flex gap-3 text-xl text-white">
        <i className="fa-solid fa-book"></i>
        <p>Book</p>
      </NavLink>
      <NavLink
        to="/addbook"
        className={({ isActive }) =>
          `flex gap-3 text-xl ${isActive ? "text-yellow-300" : "text-white"}`
        }
      >
        <i className="fa-solid fa-plus"></i>
        <p>Add Book</p>
      </NavLink>
      <NavLink to="/customer" className="flex gap-3 text-white text-xl">
        <i className="fa-solid fa-user"></i>
        <p>Customer</p>
      </NavLink>
      <NavLink to="/order" className="flex gap-3 text-white text-xl">
        <i className="fa-solid fa-cart-shopping"></i>
        <p>Order</p>
      </NavLink>
      <NavLink to="/addorder" className="flex gap-3 text-white text-xl">
        <i className="fa-solid fa-truck"></i>
        <p>Add Order</p>
      </NavLink>
      <NavLink to="/reports" className="flex gap-3 text-white text-xl">
        <i className="fa-solid fa-pager"></i>
        <p>Reports</p>
      </NavLink>
      <NavLink to="/setting" className="flex gap-3 text-white text-xl">
        <i className="fa-solid fa-gear"></i>
        <p>Setting</p>
      </NavLink>
    </div>
  );
};

export default Dash;
