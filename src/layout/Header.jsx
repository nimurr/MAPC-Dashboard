import { Link, useNavigate } from "react-router-dom";
import {
  Menu,
  Dropdown,
  Avatar,
  Badge,
  Button,
  Modal,
  Form,
  Input
} from "antd";
import { DownOutlined } from "@ant-design/icons";
import {
  EyeInvisibleOutlined,
  EyeTwoTone,
  LockOutlined
} from "@ant-design/icons";

import { IoIosNotificationsOutline, IoMdNotificationsOutline } from "react-icons/io";
// import { FaRegUser } from "react-icons/fa6";
import "./header.css";
import Swal from "sweetalert2";
import dashboard_welcome_Image from "../../public/Dashboard/Dashboard_welcome.png";
import User_profile_image from "../../public/Dashboard/User_profile_image.png";

import { useState } from "react";
import { useCahngePasswordMutation } from "../redux/features/auth/changePassword";
import toast, { Toaster } from "react-hot-toast";
import { useGetProfileQuery } from "../redux/features/profile/profile";
import url from "../redux/api/baseUrl";
import { IoSearchOutline } from "react-icons/io5";
import { IoNotifications } from "react-icons/io5";


// import SearchBox from "../SearchBox/SearchBox";

const Header = () => {
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const { data: profile } = useGetProfileQuery();
  // console.log(profile?.data?.attributes);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => {
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };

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

  const [passwordChange, { isLoading }] = useCahngePasswordMutation();

  const changePassword = async (values) => {
    const { confirmPassword, ...ChangePassword } = values;
    // console.log("Form valuessssss: ", ChangePassword);
    try {
      const res = await passwordChange(ChangePassword).unwrap();
      // console.log("essssssssseeee",res);
      if (res?.statusCode == 200) {
        toast.success(res?.message);
        closeModal(true);
      }
      // setTimeout(() => {
      //   navigate('/dashboard/home')
      // }, 1000);
    } catch (error) {
      console.log(error?.data?.message);
      setError(error?.data?.message);
    }
  };

  const [menuVisible, setMenuVisible] = useState(false);

  const handleMenuVisibility = (visible) => {
    setMenuVisible(visible);
  };

  const menu = (
    <Menu
      className={`transition ease-in-out duration-300 transform ${menuVisible ? "custom-dropdown-menu-visible" : "custom-dropdown-menu"
        }`}
    >
      <Menu.Item className=" hover:!bg-[#101625]" key="1">
        <Link to="/dashboard/profile" className=" hover:!text-white">
          Profile
        </Link>
      </Menu.Item>
      <Menu.Item className=" hover:!bg-[#101625]" key="2">
        <p onClick={openModal} className=" hover:!text-white">
          Change Password
        </p>
      </Menu.Item>
      <Menu.Item className=" hover:!bg-[#101625]" key="3">
        <p onClick={handleLogOut} className=" hover:!text-white">
          Logout
        </p>
      </Menu.Item>
    </Menu>
  );

  const [showSearch, setShowSearch] = useState(false)

  const handleShowSearch = () => {
    setShowSearch(!showSearch)
  }


  return (
    <div className="sm:w-auto w-full mb-[24px] rounded-full bg-primary mt-5 px-8 py-2 flex items-center justify-center lg:justify-between">
      <h2 className="text-white hidden lg:block text-3xl font-semibold">Home</h2>

      <div className="flex items-center justify-center  gap-6">
        <label htmlFor="" className="border-2 hidden lg:flex items-center justify-start rounded-lg bg-white">
          <IoSearchOutline className="text-3xl text-red-500 ml-3 " />
          <input className="bg-transparent p-2 min-w-[250px] focus:border-none focus:outline-none focus:ring-0 " type="text" name="search" placeholder="Share here anything..." id="" />
        </label>

        <IoSearchOutline onClick={handleShowSearch} className="text-3xl block  lg:hidden  text-white ml-3 " />

        <Link to={'/dashboard/notification'} className="w-12 h-12 bg-[#fff] flex justify-center items-center rounded-full">
          <IoNotifications className="text-2xl" />
        </Link>

        <Link to={'/dashboard/profile'} className="bg-white lg:px-3 px-1 py-1 rounded-lg flex items-center cursor-pointer gap-2">
          <img className="w-10" src="../../public/admin-user.png" alt="" />
          <div className="hidden lg:block">
            <h2 className="font-semibold">Bahodur</h2>
            <span className="text-sm -mt-2">Admin</span>
          </div>
        </Link>
      </div>

      {
        showSearch && (
          <div
            onClick={handleShowSearch}
            className="lg:hidden absolute top-0 left-0 right-0 p-4 h-screen flex items-center justify-center bg-black opacity-90 w-[100vw] -ml-20"
          >
            <div onClick={(e) => e.stopPropagation()} className="relative">
              {/* Close Button */}
              {/* <span
                onClick={handleShowSearch}
                className="text-5xl text-white cursor-pointer  flex justify-end mb-2 "
              >
                x
              </span> */}
              {/* Search Bar */}
              <label htmlFor="" className="border-2 flex items-center justify-start rounded-lg bg-white">
                <IoSearchOutline className="text-3xl text-red-500 ml-3" />
                <input
                  className="p-2 z-[99999] min-w-[250px] bg-white focus:border-none focus:outline-none focus:ring-0"
                  type="text"
                  name="search"
                  placeholder="Share here anything..."
                />
              </label>
            </div>
          </div>
        )
      }


    </div >
  );
};

export default Header;
