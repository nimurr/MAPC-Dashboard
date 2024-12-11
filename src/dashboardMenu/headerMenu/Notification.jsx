import React from "react";
import { IoMdNotificationsOutline } from "react-icons/io";
import { FaArrowLeft } from "react-icons/fa6";
import { Link } from "react-router-dom";


const Notification = () => {
  return (
    <div className="mx-6 bg-white rounded-lg overflow-hidden">
      <Link to={'/dashboard/home'} className="font-semibold text-[30px]  p-5 bg-primary text-white flex items-center gap-5"> <FaArrowLeft />
        Notifications</Link>


      <div className="my-10 flex justify-center items-center">
        <div className="text-center">
          <img className="w-48 mx-auto" src="../../../public/Dashboard/Home/Empty-Notification 2.png" alt="" />
          <h2 className="text-2xl font-bold">There’s no notifications</h2>
          <p>Your notifications will be appear on this page.</p>
        </div>
      </div>


      {[...Array(5)].map((_, idx) => (
        <div
          key={idx}
          className="flex gap-5 items-center w-full py-5 cursor-pointer"
        >
          <div>
            <p className="">
              <IoMdNotificationsOutline className="h-12 w-12 ml-4 border rounded-md p-2 bg-[#fcf6f0] text-primary" />
            </p>
          </div>
          <div>
            <p className="text-[18px] ml-8 font-medium text-[#333333]">
              Station 1 Failure Alert {idx}
            </p>
            <p className="text-[14px] ml-8 font-medium text-gray-400">
              Fri, 12:30pm
            </p>
          </div>
        </div>
      ))}


    </div>
  );
};

export default Notification;
