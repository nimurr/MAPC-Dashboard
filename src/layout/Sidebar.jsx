import { Link, NavLink, useNavigate } from "react-router-dom";
import logo from "./../../public/image/logo.png";

import {
  FaHandHoldingDollar,
  FaRegUser,
  FaUsers,

} from "react-icons/fa6";

import { BiSolidDashboard } from "react-icons/bi";
import { CiCalendarDate, CiSettings } from "react-icons/ci";
import Swal from "sweetalert2";
import { IoIosLogOut, IoIosNotifications, IoMdSettings } from "react-icons/io";
import { FaHome, FaUserCog, FaUserFriends } from "react-icons/fa";
import { MdAddLocation, MdMenu, MdPayment } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { LiaChargingStationSolid } from "react-icons/lia";
import { TbDiscount, TbReport } from "react-icons/tb";
import { PiVinylRecordLight } from "react-icons/pi";
import { BsStars } from "react-icons/bs";


const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogOut = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to log out from here!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, log out!"
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        Swal.fire({
          title: "Logged Out!",
          text: "User has been logged out successfully.",
          icon: "success",
          timer: 2000
        });
        navigate("/");
      }
    });
  };

  return (
    <div className="lg:w-[250px]  xl:w-[300px] md:w-[200px] sm:w-[120px] w-[70px] flex flex-col justify-between bg-[#fff] border-r-2 border-primary h-full min-h-screen ">
      <div>
        <Link
          to={"/dashboard"}
          className="md:py-10 py-5 flex flex-col justify-center items-center "
        >
          <span className="md:text-4xl text-xl font-semibold text-primary">MAPC</span>
          <span className="font-semibold mt-2 text-center text-xs md:text-sm">Super Admin</span>
        </Link>


        <div className="sm:ml-5">
          <ul className="overflow-y-scroll h-screen">


            <NavLink
              to="/dashboard/home"
              className={({ isActive }) =>
                isActive
                  ? "flex cursor-pointer items-center text-[18px] font-medium p-[10px] bg-primary text-[#fff] m-[6px] rounded-lg"
                  : "flex text-[#000] cursor-pointer items-center text-[18px]  font-medium p-[10px] m-[6px] rounded-lg"
              }
            >
              <FaHome className="h-7 w-7 lg:h-5 lg:w-5" />
              <span className="hidden ml-2 sm:block">Home</span>
            </NavLink>

            <NavLink
              to="/dashboard/transactions"
              className={({ isActive }) =>
                isActive
                  ? "flex cursor-pointer items-center text-[18px] font-medium p-[10px] bg-primary text-[#fff] m-[6px] rounded-lg"
                  : "flex text-[#000] cursor-pointer items-center text-[18px]  font-medium p-[10px] m-[6px] rounded-lg"
              }
            >
              <MdPayment className="h-7 w-7 lg:h-5 lg:w-5" />
              <span className="hidden ml-2 sm:block">Transactions</span>
            </NavLink>

            <NavLink
              to="/dashboard/stations"
              className={({ isActive }) =>
                isActive
                  ? "flex cursor-pointer items-center text-[18px] font-medium p-[10px] bg-primary text-[#fff] m-[6px] rounded-lg"
                  : "flex text-[#000] cursor-pointer items-center text-[18px]  font-medium p-[10px] m-[6px] rounded-lg"
              }
            >
              <LiaChargingStationSolid className="h-7 w-7 lg:h-5 lg:w-5" />
              <span className="hidden ml-2 sm:block">Stations</span>
            </NavLink>

            <NavLink
              to="/dashboard/report"
              className={({ isActive }) =>
                isActive
                  ? "flex cursor-pointer items-center text-[18px] font-medium p-[10px] bg-primary text-[#fff] m-[6px] rounded-lg"
                  : "flex text-[#000] cursor-pointer items-center text-[18px]  font-medium p-[10px] m-[6px] rounded-lg"
              }
            >
              <TbReport className="h-7 w-7 lg:h-5 lg:w-5" />
              <span className="hidden ml-2 sm:block">Report</span>
            </NavLink>

            <NavLink
              to="/dashboard/user-management"
              className={({ isActive }) =>
                isActive
                  ? "flex cursor-pointer items-center text-[18px] font-medium p-[10px] bg-primary text-[#fff] m-[6px] rounded-lg"
                  : "flex text-[#000] cursor-pointer items-center text-[18px]  font-medium p-[10px] m-[6px] rounded-lg"
              }
            >
              <FaUsers className="h-7 w-7 lg:h-5 lg:w-5" />
              <span className="hidden ml-2 sm:block">User Management</span>
            </NavLink>

            <NavLink
              to="/dashboard/logs"
              className={({ isActive }) =>
                isActive
                  ? "flex cursor-pointer items-center text-[18px] font-medium p-[10px] bg-primary text-[#fff] m-[6px] rounded-lg"
                  : "flex text-[#000] cursor-pointer items-center text-[18px]  font-medium p-[10px] m-[6px] rounded-lg"
              }
            >
              <PiVinylRecordLight className="h-7 w-7 lg:h-5 lg:w-5" />
              <span className="hidden ml-2 sm:block">Logs</span>
            </NavLink>

            <NavLink
              to="/dashboard/maps"
              className={({ isActive }) =>
                isActive
                  ? "flex cursor-pointer items-center text-[18px] font-medium p-[10px] bg-primary text-[#fff] m-[6px] rounded-lg"
                  : "flex text-[#000] cursor-pointer items-center text-[18px]  font-medium p-[10px] m-[6px] rounded-lg"
              }
            >
              <MdAddLocation className="h-7 w-7 lg:h-5 lg:w-5" />
              <span className="hidden ml-2 sm:block">Map</span>
            </NavLink>

            <NavLink
              to="/dashboard/adminlist"
              className={({ isActive }) =>
                isActive
                  ? "flex cursor-pointer items-center text-[18px] font-medium p-[10px] bg-primary text-[#fff] m-[6px] rounded-lg"
                  : "flex text-[#000] cursor-pointer items-center text-[18px]  font-medium p-[10px] m-[6px] rounded-lg"
              }
            >
              <FaUserCog className="h-7 w-7 lg:h-5 lg:w-5" />
              <span className="hidden ml-2 sm:block">AdminList</span>
            </NavLink>

            <NavLink
              to="/dashboard/user-notification"
              className={({ isActive }) =>
                isActive
                  ? "flex cursor-pointer items-center text-[18px] font-medium p-[10px] bg-primary text-[#fff] m-[6px] rounded-lg"
                  : "flex text-[#000] cursor-pointer items-center text-[18px]  font-medium p-[10px] m-[6px] rounded-lg"
              }
            >
              <IoIosNotifications className="h-7 w-7 lg:h-5 lg:w-5" />
              <span className="hidden ml-2 sm:block">User Notification</span>
            </NavLink>


            <NavLink
              to="/dashboard/promo-code"
              className={({ isActive }) =>
                isActive
                  ? "flex cursor-pointer items-center text-[18px] font-medium p-[10px] bg-primary text-[#fff] m-[6px] rounded-lg"
                  : "flex text-[#000] cursor-pointer items-center text-[18px]  font-medium p-[10px] m-[6px] rounded-lg"
              }
            >
              <TbDiscount className="h-7 w-7 lg:h-5 lg:w-5" />
              <span className="hidden ml-2 sm:block">Promo Code</span>
            </NavLink>

            <NavLink
              to="/dashboard/user-feedback"
              className={({ isActive }) =>
                isActive
                  ? "flex cursor-pointer items-center text-[18px] font-medium p-[10px] bg-primary text-[#fff] m-[6px] rounded-lg"
                  : "flex text-[#000] cursor-pointer items-center text-[18px]  font-medium p-[10px] m-[6px] rounded-lg"
              }
            >
              <BsStars className="h-7 w-7 lg:h-5 lg:w-5" />
              <span className="hidden ml-2 sm:block"> User Feedback</span>
            </NavLink>

            <NavLink
              to="/dashboard/payment-gateways"
              className={({ isActive }) =>
                isActive
                  ? "flex cursor-pointer items-center text-[18px] font-medium p-[10px] bg-primary text-[#fff] m-[6px] rounded-lg"
                  : "flex text-[#000] cursor-pointer items-center text-[18px]  font-medium p-[10px] m-[6px] rounded-lg"
              }
            >
              <FaHandHoldingDollar className="h-7 w-7 lg:h-5 lg:w-5" />
              <span className="hidden ml-2 sm:block"> Payment Gateways</span>
            </NavLink>



            <NavLink
              to="/dashboard/payment-gateways"
              className={({ isActive }) =>
                isActive
                  ? "flex cursor-pointer items-center text-[18px] font-medium p-[10px] bg-primary text-[#fff] m-[6px] rounded-lg"
                  : "flex text-[#000] cursor-pointer items-center text-[18px]  font-medium p-[10px] m-[6px] rounded-lg"
              }
            >
              <FaHandHoldingDollar className="h-7 w-7 lg:h-5 lg:w-5" />
              <span className="hidden ml-2 sm:block"> Payment Gateways</span>
            </NavLink>



            <NavLink
              to="/dashboard/payment-gateways"
              className={({ isActive }) =>
                isActive
                  ? "flex cursor-pointer items-center text-[18px] font-medium p-[10px] bg-primary text-[#fff] m-[6px] rounded-lg"
                  : "flex text-[#000] cursor-pointer items-center text-[18px]  font-medium p-[10px] m-[6px] rounded-lg"
              }
            >
              <FaHandHoldingDollar className="h-7 w-7 lg:h-5 lg:w-5" />
              <span className="hidden ml-2 sm:block"> Payment Gateways</span>
            </NavLink>



            <NavLink
              to="/dashboard/payment-gateways"
              className={({ isActive }) =>
                isActive
                  ? "flex cursor-pointer items-center text-[18px] font-medium p-[10px] bg-primary text-[#fff] m-[6px] rounded-lg"
                  : "flex text-[#000] cursor-pointer items-center text-[18px]  font-medium p-[10px] m-[6px] rounded-lg"
              }
            >
              <FaHandHoldingDollar className="h-7 w-7 lg:h-5 lg:w-5" />
              <span className="hidden ml-2 sm:block"> Payment Gateways</span>
            </NavLink>



            <NavLink
              to="/dashboard/payment-gateways"
              className={({ isActive }) =>
                isActive
                  ? "flex cursor-pointer items-center text-[18px] font-medium p-[10px] bg-primary text-[#fff] m-[6px] rounded-lg"
                  : "flex text-[#000] cursor-pointer items-center text-[18px]  font-medium p-[10px] m-[6px] rounded-lg"
              }
            >
              <FaHandHoldingDollar className="h-7 w-7 lg:h-5 lg:w-5" />
              <span className="hidden ml-2 sm:block"> Payment Gateways</span>
            </NavLink>











            <NavLink
              to="/dashboard/settings"
              className={({ isActive }) =>
                isActive
                  ? "flex cursor-pointer items-center text-[18px] font-medium p-[10px] bg-primary text-[#fff] m-[6px] rounded-lg"
                  : "flex text-[#000] cursor-pointer items-center text-[18px]  font-medium p-[10px] m-[6px] rounded-lg"
              }
            >
              <IoMdSettings className="h-7 w-7 lg:h-5 lg:w-5" />
              <span className="hidden ml-2 sm:block"> Settings</span>
            </NavLink>






            <div className="mt-5">
              <div
                onClick={handleLogOut}
                className="flex items-center ml-[18px] cursor-pointer gap-2 text-[#eb5757] font-medium"
              >
                <IoIosLogOut className="h-8 w-8 lg:h-5 font-bold lg:w-5" />
                <span className="hidden sm:block font-semibold">Log Out</span>
              </div>
            </div>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
