import { Input } from "antd";
import { useNavigate } from "react-router-dom";
import { FaEdit } from "react-icons/fa";
import user from "./../../../public/image/users.jpg";
import { useGetProfileQuery } from "../../redux/features/profile/profile";
import url from "../../redux/api/baseUrl";
import User_Profile from "../../../public/Dashboard/User_Profile.png";

const Profile = () => {
  const navigate = useNavigate();

  const { data: profile, isLoading } = useGetProfileQuery();
  // console.log(profile?.data?.attributes);

  const imageUrl = url;

  return (
    <div className="md:p-4 mt-5 sm:mt-0 mx-8 lg:mx-0">
      <h2 className="text-xl font-semibold mb-3">Your Profile  Picture</h2>
      <div className=" bg-white md:p-4 rounded-xl">
        <div className="lg:w-1/3 p-4 justify-center  gap-8">
          <img
            className="w-40 h-40 border-2 border-dashed p-2 rounded-md"
            src={User_Profile}
            alt="User Profile"
          />

        </div>

        <div className="mt-8 lg:grid grid-cols-2 lg:gap-10 px-2">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <label
                  htmlFor="name"
                  className="text-lg md:text-xl font-medium"
                >
                  Name
                </label>
                <Input
                  placeholder="First name"
                  value={profile?.data?.attributes?.name}
                  className="p-4 cursor-pointer text-lg md:text-xl border-primary border-2 bg-[#ecfdf5] text-black rounded w-full mt-3 outline-none "
                  type="text"
                  readOnly
                />
              </div>
            </div>

            <div className="flex-1">
              <label htmlFor="email" className="text-lg md:text-xl font-medium">
                Email
              </label>
              <Input
                placeholder="Email"
                value={profile?.data?.attributes?.email}
                className="p-4 text-lg md:text-xl border-primary border-2 bg-[#ecfdf5] rounded w-full mt-3 outline-none  "
                type="text"
                readOnly
              />
            </div>

            <div className="flex-1">
              <label htmlFor="password" className="text-lg md:text-xl font-medium">
                Password
              </label>
              <Input
                placeholder="Password"
                value={profile?.data?.attributes?.phoneNumber}
                className="p-4 text-lg md:text-xl border-primary border-2 bg-[#ecfdf5] rounded w-full mt-3 outline-none"
                type="text"
                readOnly
              />
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <label
                  htmlFor="Address"
                  className="text-lg md:text-xl font-medium"
                >
                  Address
                </label>
                <Input
                  placeholder="Address"
                  value={profile?.data?.attributes?.name}
                  className="p-4 cursor-pointer border-primary border-2 text-lg md:text-xl bg-[#ecfdf5] text-black rounded w-full mt-3 outline-none "
                  type="text"
                  readOnly
                />
              </div>
            </div>

            <div className="flex-1">
              <h2 className="text-lg md:text-xl font-medium">Language</h2>
              <select className="p-4 border-primary border-2 cursor-pointer text-lg md:text-xl bg-[#ecfdf5] text-black rounded w-full mt-3 outline-none " name="language" id="">
                <option value="English">English</option>
                <option value="Bangla">Bangla</option>
              </select>
            </div>


          </div>
        </div>
      </div>

      <div
        className=" my-5"
      >
        <div className="w-48 !bg-primary !text-white py-3 px-6 rounded-lg cursor-pointer flex justify-center items-center gap-2 ">
          
          <p>Change Password</p>
        </div>
      </div>

      <div

        className=" my-5"
      >
        <div onClick={() => navigate(`/dashboard/editprofile`)} className="w-48 !bg-primary !text-white py-3 px-6 rounded-lg cursor-pointer flex justify-center items-center gap-2 ">
          <FaEdit size={17} />
          <p>Edit Profile</p>
        </div>
      </div>

      <div
        className=" my-5"
      >
        <div className="lg:w-96 w-60 !bg-primary !text-white py-3 px-6 rounded-lg cursor-pointer flex justify-center items-center gap-2 ">
          
          <p>Save</p>
        </div>
      </div>

    </div>
  );
};

export default Profile;
