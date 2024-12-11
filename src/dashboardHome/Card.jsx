import React from 'react';
import { BiSolidUserPlus } from 'react-icons/bi';
import { BsCardChecklist, BsExclude } from 'react-icons/bs';
import { CiBag1 } from 'react-icons/ci';
import { FaPersonRunning, FaUsers } from 'react-icons/fa6';
import { HiDocumentReport, HiOutlineCurrencyDollar } from 'react-icons/hi';
import { ImUserPlus } from 'react-icons/im';
import { SiMagento } from 'react-icons/si';
import { DatePicker, Space } from 'antd';
import { useTotalStatusQuery } from '../redux/features/dashboardHome/status';
import { Area, AreaChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { PureComponent } from 'react';



const onChange = (date, dateString) => {
  // console.log(date, dateString);
};

const data = [
  {
    name: 'Dec-1',
    uv: 400,
    pv: 200,
    amt: 200,
  },
  {
    name: 'Dec-2',
    uv: 300,
    pv: 198,
    amt: 2210,
  },
  {
    name: 'Dec-3',
    uv: 2000,
    pv: 900,
    amt: 2290,
  },
  {
    name: 'Dec-4',
    uv: 680,
    pv: 608,
    amt: 2000,
  },
  {
    name: 'Dec-5',
    uv: 190,
    pv: 400,
    amt: 2181,
  },
  {
    name: 'Dec-6',
    uv: 690,
    pv: 600,
    amt: 2500,
  },
  {
    name: 'Dec-7',
    uv: 640,
    pv: 630,
    amt: 500,
  },
  {
    name: 'Dec-8',
    uv: 640,
    pv: 900,
    amt: 500,
  },
];

const data2 = [
  {
    name: 'Page A',
    uv: 4000,
    pv: 2400,
    amt: 2400,
  },
  {
    name: 'Page B',
    uv: 3000,
    pv: 1398,
    amt: 2210,
  },
  {
    name: 'Page C',
    uv: 2000,
    pv: 9800,
    amt: 2290,
  },
  {
    name: 'Page D',
    uv: 2780,
    pv: 1208,
    amt: 2000,
  },
  {
    name: 'Page E',
    uv: 1890,
    pv: 4800,
    amt: 2181,
  },
  {
    name: 'Page F',
    uv: 2390,
    pv: 3800,
    amt: 2000,
  },
  {
    name: 'Page G',
    uv: 3490,
    pv: 4300,
    amt: 2100,
  },
];



const Card = () => {

  const { data: totalStatus, isLoading } = useTotalStatusQuery()



  // console.log(totalStatus?.data?.attributes);


  return (
    <div className='md:px-0 px-5'>
      <div>
        <button className='text-xl md:text-3xl font-semibold mb-2 pb-2 border-b-4 text-primary border-primary mr-5'>Transaction Statistics</button>
        <button className='text-xl md:text-3xl font-semibold mb-2 pb-2 text-gray-500'>Transaction by Stations</button>
      </div>

      <div className="md:mt-10 mt-5 grid md:grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-4 gap-2 grid-cols-1 lg:gap-2 xl:gap-10 w-full">
        <div className=" rounded-md h-[180px] flex justify-between items-center card bg-[#FFFFFF] shadow-xl p-5">
          <div className="">
            <h2 className="text-4xl font-bold text-[#101625] mb-3">
              42
            </h2>
            <p className=" font-bold text-[#101625] mt-4">
              New Users
            </p>
            <h1 className="text-[34px] font-medium">{totalStatus?.data?.attributes?.totalUser}</h1>
          </div>
          <div className=" h-20 w-20 rounded  flex justify-center items-center">
            <img src="../../public/Dashboard/status/status-1.png" alt="" />
          </div>
        </div>
        <div className=" rounded-md h-[180px] flex justify-between items-center card bg-[#FFFFFF] shadow-xl p-5">
          <div className="">
            <h2 className="text-4xl font-bold text-[#101625] mb-3">
              3240 kW
            </h2>
            <p className=" font-bold text-[#101625] mt-4">
              Energy Used
            </p>
            <h1 className="text-[34px] font-medium">{totalStatus?.data?.attributes?.totalUser}</h1>
          </div>
          <div className=" h-20 w-20 rounded  flex justify-center items-center">
            <img src="../../public/Dashboard/status/status-2.png" alt="" />
          </div>
        </div>
        <div className=" rounded-md h-[180px] flex justify-between items-center card bg-[#FFFFFF] shadow-xl p-5">
          <div className="">
            <h2 className="text-4xl font-bold text-[#101625] mb-3">
              1500
            </h2>
            <p className=" font-bold text-[#101625] mt-4">
              Amount for Today
            </p>
            <h1 className="text-[34px] font-medium">{totalStatus?.data?.attributes?.totalUser}</h1>
          </div>
          <div className=" h-20 w-20 rounded  flex justify-center items-center">
            <img src="../../public/Dashboard/status/status-3.png" alt="" />
          </div>
        </div>
        <div className=" rounded-md h-[180px] flex justify-between items-center card bg-[#FFFFFF] shadow-xl p-5">
          <div className="">
            <h2 className="text-4xl font-bold text-[#101625] mb-3">
              23
            </h2>
            <p className=" font-bold text-[#101625] mt-4">
              Offline Stations
            </p>
            <h1 className="text-[34px] font-medium">{totalStatus?.data?.attributes?.totalUser}</h1>
          </div>
          <div className=" h-20 w-20 rounded  flex justify-center items-center">
            <img src="../../public/Dashboard/status/status-3.png" alt="" />
          </div>
        </div>
      </div>

      <div className="lg:grid grid-cols-4 my-10 gap-5 items-start">
        <div className="bg-white rounded-md lg:p-5 p-2 col-span-3">
          <div>
            <h2 className="text-2xl font-semibold">Statistics</h2>
            <div className="flex justify-end gap-10 my-5">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 bg-[#b44228] block rounded-full"></span>
                <h2 className="text-sm lg:text-xl font-semibold">Amount (somon)</h2>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 bg-primary block rounded-full"></span>
                <h2 className="text-sm lg:text-xl font-semibold">Energy Used (kW)</h2>
              </div>
            </div>
          </div>
          <div className="w-full h-[300px] md:h-[600px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <XAxis dataKey="name" tickCount={10}>
                  <rect x={0} y={0} width="100%" height="30" fill="#2d3748" />
                </XAxis>
                <YAxis dataKey="amt" />
                <CartesianGrid stroke="#eee" strokeDasharray="10 10" />
                <Line type="monotone" dataKey="uv" stroke="#b44228" />
                <Line type="monotone" dataKey="pv" stroke="#82ca9d" />
                <Tooltip />
              </LineChart>
            </ResponsiveContainer>
          </div>

        </div>
        <div className="bg-white p-5 rounded-md">
          <h2 className='lg:text-xl font-semibold '>December 1, 2024, to December 12, 2024</h2>

          <div className="w-full mt-10 md:h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={data2}
                margin={{
                  top: 10,
                  right: 30,
                  left: 0,
                  bottom: 0,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <Tooltip />
                <Area type="monotone" dataKey="uv" stroke="#8884d8" fill="#65a678" />
              </AreaChart>
            </ResponsiveContainer>
          </div>



          <div>
            <div className=" rounded-md flex justify-between items-center my-10 ">
              <div className="">
                <h2 className="text-3xl font-bold text-[#101625] mb-3">
                  42
                </h2>
                <p className=" font-bold text-[#101625] mt-4">
                  New Users
                </p>
                <h1 className="text-[34px] font-medium">{totalStatus?.data?.attributes?.totalUser}</h1>
              </div>
              <div className=" h-20 w-20 rounded  flex justify-center items-center">
                <img src="../../public/Dashboard/status/status-1.png" alt="" />
              </div>
            </div>
            <div className=" rounded-md flex justify-between items-center my-10">
              <div className="">
                <h2 className="text-3xl font-bold text-[#101625] mb-3">
                  43500 kW
                </h2>
                <p className=" font-bold text-[#101625] mt-4">
                  Energy Used
                </p>
                <h1 className="text-[34px] font-medium">{totalStatus?.data?.attributes?.totalUser}</h1>
              </div>
              <div className=" h-20 w-20 rounded  flex justify-center items-center">
                <img src="../../public/Dashboard/status/status-2.png" alt="" />
              </div>
            </div>
            <div className=" rounded-md flex justify-between items-center">
              <div className="">
                <h2 className="text-3xl font-bold text-[#101625] mb-3">
                  1342 somon
                </h2>
                <p className=" font-bold text-[#101625] mt-4">
                  Transaction Amount
                </p>
                <h1 className="text-[34px] font-medium">{totalStatus?.data?.attributes?.totalUser}</h1>
              </div>
              <div className=" h-20 w-20 rounded  flex justify-center items-center">
                <img src="../../public/Dashboard/status/status-3.png" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
};

export default Card;