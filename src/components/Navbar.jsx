import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import Login from "../pages/Login";

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const { search, setSearch } = useContext(ShopContext);

  const [openLogin, setOpenLogin] = useState(false);

  return (
    <>
      <div className="flex justify-end py-3 font-medium mr-3">
        <ul className="hidden sm:flex gap-5 text-sm text-gray-700">
          <NavLink to="/" className="flex flex-col items-center gap-1">
            Home
            <hr className="w-2/3 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>

          <NavLink
            to="/checkbalance"
            className="flex flex-col items-center gap-1"
          >
            Check Balance
            <hr className="w-2/3 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>

          <NavLink to="/loadcard" className="flex flex-col items-center gap-1">
            Load Card
            <hr className="w-2/3 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>

          <NavLink to="/contact" className="flex flex-col items-center gap-1">
            Contact Us
            <hr className="w-2/3 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>

          {/*DROP DOWN MENU */}

          <div className="group relative">
            <p className="cursor-pointer">About Giftify</p>
            <div className="group-hover:block hidden absolute dropdown-menu right-0 pt-1">
              <div className="flex flex-col gap-2 w-36 text-slate-400 rounded-xl bg-white p-5">
                <NavLink
                  className="cursor-pointer hover:text-black"
                  to="/aboutus"
                >
                  About Us
                </NavLink>

                <NavLink to="/faq" className="cursor-pointer hover:text-black">
                  FAQ
                </NavLink>
                <NavLink to="/blog" className="cursor-pointer hover:text-black">
                  Blog
                </NavLink>
                <NavLink
                  to="/howitworks"
                  className="cursor-pointer hover:text-black"
                >
                  How gift Card Works
                </NavLink>
              </div>
            </div>
          </div>
        </ul>
      </div>

      <div className="px-3 py-1 font-medium bg-amber-400">
        <div className="flex items-center justify-between gap-4">
          {/*MENU FOR SMALL SCREENS */}
          <img
            onClick={() => setVisible(true)}
            src={assets.menuicon}
            className="w-10 p-2 mr-1 sm:hidden"
            alt=""
          />

          <div
            className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? "w-full" : "w-0"}`}
          >
            <div className="flex flex-col text-gray-600">
              <div
                onClick={() => setVisible(false)}
                className="flex items-center gap-4 p-3 cursor-pointer mt-3"
              >
                <img
                  className="h-4 rotate-180"
                  src={assets.dropdownicon}
                  alt=""
                />
                <p>Back</p>
              </div>
              <NavLink
                className="py-4 pl-6 border"
                onClick={() => setVisible(false)}
                to="/"
              >
                Home
              </NavLink>
              <NavLink
                className="py-4 pl-6 border"
                onClick={() => setVisible(false)}
                to="/checkbalance"
              >
                Check Balance
              </NavLink>
              <NavLink
                className="py-4 pl-6 border"
                onClick={() => setVisible(false)}
                to="/loadcard"
              >
                Load Card
              </NavLink>
              <NavLink
                className="py-4 pl-6 border"
                onClick={() => setVisible(false)}
                to="/contact"
              >
                Contact Us
              </NavLink>
              <NavLink
                className="py-4 pl-6 border"
                onClick={() => setVisible(false)}
                to="/aboutus"
              >
                About Us
              </NavLink>
              <NavLink
                className="py-4 pl-6 border"
                onClick={() => setVisible(false)}
                to="/faq"
              >
                FAQ
              </NavLink>
              <NavLink
                className="py-4 pl-6 border"
                onClick={() => setVisible(false)}
                to="/howitworks"
              >
                How Gift Card Works
              </NavLink>
            </div>
          </div>

          {/*DESKTOP VIEW SEARCH BAR */}

          <NavLink to="/">
            <img
              src={assets.Giftify}
              className="w-28 sm:w-36 rounded-xl"
              alt=""
            />
          </NavLink>

          <NavLink to="/allproducts">
            <div className="hidden sm:flex  max-w-2xl bg-white px-4 py-3 rounded-3xl items-center gap-2 mr-2">
              <div className="relative bg-white px-4 py-3 rounded-3xl flex items-center gap-2">
                <img src={assets.searchicon} className="w-6" alt="" />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  type="text"
                  placeholder="Search"
                  className="outline-none w-full text-gray-600"
                />
                <img
                  className="absolute right-0 w-4 cursor-pointer"
                  onClick={() => setSearch("")}
                  src={assets.crossicon}
                  alt=""
                />
              </div>
            </div>
          </NavLink>

          {/* LOGIN BUTTON */}

          <div className="flex items-center justify-center">
            <button
              onClick={() => setOpenLogin(true)}
              className="px-6 py-3 text-white rounded-lg hover:bg-orange-600 cursor-pointer"
            >
              Login
            </button>

            {openLogin && <Login onCloseLogin={() => setOpenLogin(false)} />}
          </div>
        </div>

        {/*MOBILE VIEW SEARCH BAR */}

        <div className="sm:hidden mt-3 cursor-pointer">
          <NavLink to="/allproducts">
            <div className="bg-white px-4 py-3 rounded-3xl flex items-center gap-2">
              <img src={assets.searchicon} className="w-6" alt="" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                type="text"
                placeholder="Search"
                className="outline-none w-full text-gray-600"
              />
              <img
                src={assets.crossicon}
                onClick={() => setSearch("")}
                alt=""
              />
            </div>
          </NavLink>
        </div>
      </div>

      <div className="flex items-center justify-center gap-6 py-3 text-xs sm:text-xl bg-gray-100">
        <NavLink to="/">
          Brand Cards
          <hr className="w-full border-none h-[1.5px] bg-amber-500 hidden" />
        </NavLink>
        <NavLink to="/coins">
          Coins{" "}
          <hr className="w-full border-none h-[1.5px] bg-amber-500 hidden" />
        </NavLink>
        <NavLink to="/offers">
          Offers{" "}
          <hr className="w-full border-none h-[1.5px] bg-amber-500 hidden" />
        </NavLink>
        <NavLink to="redeemgiftcard">
          Redeem Gift Card{" "}
          <hr className="w-full border-none h-[1.5px] bg-amber-500 hidden" />
        </NavLink>
      </div>
    </>
  );
};

export default Navbar;
