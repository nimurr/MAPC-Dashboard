import React, { useState } from 'react';
import { Table, Tag, Tooltip, Button, Modal, Input, Select, DatePicker, Form } from 'antd';
import { InfoCircleOutlined } from '@ant-design/icons';
import { RiDeleteBin6Fill } from 'react-icons/ri';
import { IoEye } from 'react-icons/io5';
import toast, { Toaster } from 'react-hot-toast';

const AdminList = () => {

  const [dataSource, setDataSource] = useState([
    {
      id: 1,
      adminName: "Admin A",
      assignedPlace: "Place A",
      stationStatus: "6/12 out of 14",
      soldKW: 12,
      amount: "500 USD",
    },
    {
      id: 2,
      adminName: "Admin B",
      assignedPlace: "Place B",
      stationStatus: "6/12 out of 14",
      soldKW: 0,
      amount: "0 USD",
    },
    {
      id: 3,
      adminName: "Admin C",
      assignedPlace: "Place C",
      stationStatus: "6/12 out of 14",
      soldKW: 15,
      amount: "600 USD",
    },
    // Add more sample data as needed
  ]);

  const handleDelete = () => {
    return toast.success('User Delete Successfully !')
  }

  const [selectedAdmin, setSelectedAdmin] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddSectionModalOpen, setIsAddSectionModalOpen] = useState(false); // Add Admin Modal

  // Table Columns Configuration
  const columns = [
    {
      title: "Number",
      dataIndex: "id",
      key: "id",
      render: (text, _, index) => index + 1, // Row number
      sorter: (a, b) => a.id - b.id, // Numeric sorting
    },
    {
      title: "Admin Name",
      dataIndex: "adminName",
      key: "adminName",
      sorter: (a, b) => a.adminName.localeCompare(b.adminName), // String sorting
    },
    {
      title: "Assigned Place",
      dataIndex: "assignedPlace",
      key: "assignedPlace",
      sorter: (a, b) => a.assignedPlace.localeCompare(b.assignedPlace), // String sorting
    },
    {
      title: "Station Status",
      dataIndex: "stationStatus",
      key: "stationStatus",
      render: (status) => {
        return <span className="font-semibold">{status}</span>;
      },
      sorter: (a, b) => a.stationStatus.localeCompare(b.stationStatus), // String sorting
    },
    {
      title: "Sold kW",
      dataIndex: "soldKW",
      key: "soldKW",
      sorter: (a, b) => a.soldKW - b.soldKW, // Numeric sorting
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      sorter: (a, b) => parseFloat(a.amount) - parseFloat(b.amount), // Numeric sorting
    },
    {
      title: "Action",
      key: "action",
      render: (text, record) => (
        <Tooltip title="View Details" className='flex items-center gap-3'>
          <IoEye
            onClick={() => openModal(record)}
            style={{ color: "#000", fontSize: "18px", cursor: "pointer" }}
          />
          <RiDeleteBin6Fill
            onClick={handleDelete}
            style={{ color: "#d03918", fontSize: "18px", cursor: "pointer" }}
          />
        </Tooltip>
      ),
    },
  ];


  const handleAddSectionSubmit = (values) => {
    console.log("Form values:", values);
    // Add logic for form submission (e.g., send data to backend)
    closeAddSectionModal(); // Close the modal after submission
  };


  // Modal handling for Admin Details
  const openModal = (record) => {
    setSelectedAdmin(record);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedAdmin(null);
  };

  // Modal handling for Add New Admin
  const openAddSectionModal = () => {
    setIsAddSectionModalOpen(true);
  };

  const closeAddSectionModal = () => {
    setIsAddSectionModalOpen(false);
  };

  // Search Functionality
  const [searchText, setSearchText] = useState("");
  const [filteredData, setFilteredData] = useState(dataSource);

  const handleSearch = (value) => {
    setSearchText(value);
    const filtered = dataSource.filter((item) =>
      Object.values(item).some(
        (field) =>
          typeof field === "string" &&
          field.toLowerCase().includes(value.toLowerCase())
      )
    );
    setFilteredData(filtered);
  };

  return (
    <div className="bg-white rounded-md mx-5">
      <Toaster
        position="top-center"
        reverseOrder={false}
      />

      <div className="lg:p-5 p-2 flex justify-between items-center gap-5 flex-wrap">
        <div>
          <h2 className="text-3xl font-semibold">List of Admins</h2>
          <p className="lg:text-xl text-gray-400">To select the number of displayed items, choose the desired amount via the select option.</p>
        </div>
        <Button onClick={openAddSectionModal} className="py-2 px-6 font-semibold bg-primary text-white">
          Add New Admin
        </Button>
      </div>

      {/* Search Input */}
      <div className="p-5 flex items-center justify-between flex-wrap">
        <div>
          <span className="font-semibold text-xl">Shows : </span>
          <select className="lg:py-1 px-2 my-1 border-primary border-2 cursor-pointer text-lg md:text-xl bg-[#ecfdf5] text-black rounded w-20 outline-none" name="pagination" id="">
            <option value="5" key="">5</option>
            <option value="10" key="">10</option>
            <option value="15" key="">15</option>
            <option value="20" key="">20</option>
          </select>
        </div>
        <Input.Search
          placeholder="Search"
          allowClear
          value={searchText}
          onChange={(e) => handleSearch(e.target.value)}
          style={{ width: 300 }}
        />
      </div>

      <Modal
        visible={isAddSectionModalOpen}
        onCancel={closeAddSectionModal}
        footer={null}
        centered
      >
        <Form onFinish={handleAddSectionSubmit} layout="vertical">
          <div className="text-primary text-3xl font-semibold mb-5">Add New Admins</div>

          {/* Full Name Field */}
          <Form.Item
            label="Full Name"
            name="fullName"
            rules={[{ required: true, message: "Please enter the full name" }]}
          >
            <Input className="py-2" placeholder="Enter Full Name" />
          </Form.Item>

          {/* Email Field */}
          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, message: "Please enter the email" }]}
          >
            <Input className="py-2" placeholder="Enter Email" />
          </Form.Item>

          {/* Password Field */}
          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please enter the password" }]}
          >
            <Input.Password className="py-2" placeholder="Enter Password" />
          </Form.Item>

          {/* Mobile No Field */}
          <Form.Item
            label="Mobile No"
            name="mobileNo"
            rules={[{ required: true, message: "Please enter the mobile number" }]}
          >
            <Input className="py-2" placeholder="Enter Mobile No" />
          </Form.Item>

          {/* Assigned Place Field */}
          <Form.Item
            label="Assigned Place"
            name="assignedPlace"
            rules={[{ required: true, message: "Please select a place" }]}
          >
            <Select placeholder="Select Place">
              <Select.Option value="New York">New York</Select.Option>
              <Select.Option value="London">London</Select.Option>
              {/* Add more options as needed */}
            </Select>
          </Form.Item>

          <div className="flex justify-center gap-5">
            <button type="submit" className="bg-primary text-white py-2 rounded-xl px-8 font-semibold">
              Save
            </button>
            <button onClick={closeAddSectionModal} className="border-primary border-[1px] text-primary py-2 rounded-xl px-8 font-semibold">
              Cancel
            </button>
          </div>
        </Form>
      </Modal>





      {/* Table */}
      <div className='w-full overflow-x-scroll'>
        <Table
          className="custom-ant-table"
          dataSource={filteredData}
          columns={columns}
          rowKey="id"
          pagination={{
            pageSize: 5,
            style: { display: 'flex', justifyContent: 'center', padding: '10px 0' },
          }}
        />
      </div>

      {/* Modal for Admin Details */}
      <Modal
        visible={isModalOpen}
        onCancel={closeModal}
        footer={null}
        centered
      >
        <h2 className="text-xl font-semibold text-center">Admin Details</h2>
        <hr className="my-3" />
        <div className="my-10">
          {selectedAdmin && (
            <>
              <div className="flex justify-between items-center mt-5 font-semibold">
                <span className="text-primary">Admin Name</span>
                <span>{selectedAdmin.adminName}</span>
              </div>
              <hr className="my-3" />
              <div className="flex justify-between items-center mt-5 font-semibold">
                <span className="text-primary">Assigned Place</span>
                <span>{selectedAdmin.assignedPlace}</span>
              </div>
              <hr className="my-3" />
              <div className="flex justify-between items-center mt-5 font-semibold">
                <span className="text-primary">Station Status</span>
                <span>{selectedAdmin.stationStatus}</span>
              </div>
              <hr className="my-3" />
              <div className="flex justify-between items-center mt-5 font-semibold">
                <span className="text-primary">Sold kW</span>
                <span>{selectedAdmin.soldKW}</span>
              </div>
              <hr className="my-3" />
              <div className="flex justify-between items-center mt-5 font-semibold">
                <span className="text-primary">Amount</span>
                <span>{selectedAdmin.amount}</span>
              </div>
            </>
          )}
          <div className="mt-10 flex justify-center gap-5 items-center">
            <Button className="border-primary border-[1px] text-primary py-2 rounded-xl px-8 font-semibold">
              Download
            </Button>
            <Button className="bg-primary text-white py-2 rounded-xl px-8 font-semibold">
              Print
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AdminList;
