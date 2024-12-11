import React, { useState } from "react";
import { Table, Tag, Tooltip, Input, Modal } from "antd";
import { InfoCircleOutlined } from "@ant-design/icons";

const App = () => {
  const [dataSource, setDataSource] = useState([
    {
      id: 1,
      userName: "John Doe",
      email: "john@example.com",
      phoneNumber: "123-456-7890",
      address: "123 Main St, New York",
      joinDate: "2024-01-01",
      package: "Basic",
      transactionId: "TX12345",
      amount: "50 somon",
      place: "New York",
      payment: "Card",
      status: "Success",
    },
    {
      id: 2,
      userName: "Jane Smith",
      email: "jane@example.com",
      phoneNumber: "987-654-3210",
      address: "456 Elm St, London",
      joinDate: "2024-02-01",
      package: "Premium",
      transactionId: "TX54321",
      amount: "100 somon",
      place: "London",
      payment: "PayPal",
      status: "Failed",
    },
    // Add more sample data as needed
  ]);

  const [searchText, setSearchText] = useState("");
  const [filteredData, setFilteredData] = useState(dataSource);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const pageSize = 5;

  // Search Functionality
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

  // Open Modal
  const openModal = (record) => {
    setSelectedUser(record);
    setIsModalOpen(true);
  };

  // Close Modal
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  // Table Columns Configuration
  const columns = [
    {
      title: "SL_No",
      dataIndex: "id",
      key: "id",
      render: (text, _, index) => (currentPage - 1) * pageSize + index + 1,
      sorter: (a, b) => a.id - b.id,
      onHeaderCell: () => ({
        className: "cursor-pointer hover:bg-[#21b34c] focus:bg-[#21b34c] text-white", // Tailwind styles
      }),
    },
    {
      title: "User",
      dataIndex: "userName",
      key: "userName",
      sorter: (a, b) => a.userName.localeCompare(b.userName),
      onHeaderCell: () => ({
        className: "cursor-pointer hover:bg-[#21b34c] focus:bg-[#21b34c] text-white",
      }),
    },
    {
      title: "Package",
      dataIndex: "package",
      key: "package",
      sorter: (a, b) => a.package.localeCompare(b.package),
      onHeaderCell: () => ({
        className: "cursor-pointer hover:bg-[#21b34c] focus:bg-[#21b34c] text-white",
      }),
    },
    {
      title: "Transaction Id",
      dataIndex: "transactionId",
      key: "transactionId",
      sorter: (a, b) => a.transactionId.localeCompare(b.transactionId),
      onHeaderCell: () => ({
        className: "cursor-pointer hover:bg-[#21b34c] focus:bg-[#21b34c] text-white",
      }),
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      sorter: (a, b) => parseFloat(a.amount) - parseFloat(b.amount),
      onHeaderCell: () => ({
        className: "cursor-pointer hover:bg-[#21b34c] focus:bg-[#21b34c] text-white",
      }),
    },
    {
      title: "Place",
      dataIndex: "place",
      key: "place",
      sorter: (a, b) => a.place.localeCompare(b.place),
      onHeaderCell: () => ({
        className: "cursor-pointer hover:bg-[#21b34c] focus:bg-[#21b34c] text-white",
      }),
    },
    {
      title: "Payment",
      dataIndex: "payment",
      key: "payment",
      sorter: (a, b) => a.payment.localeCompare(b.payment),
      onHeaderCell: () => ({
        className: "cursor-pointer hover:bg-[#21b34c] focus:bg-[#21b34c] text-white",
      }),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => {
        let color =
          status === "Success" ? "green" : status === "Failed" ? "red" : "blue";
        return <Tag color={color}>{status}</Tag>;
      },
      sorter: (a, b) => a.status.localeCompare(b.status),
      onHeaderCell: () => ({
        className: "cursor-pointer hover:bg-[#21b34c] focus:bg-[#21b34c] text-white",
      }),
    },
    {
      title: "Actions",
      key: "action",
      render: (text, record) => (
        <Tooltip title="View Details">
          <InfoCircleOutlined
            onClick={() => openModal(record)}
            style={{ color: "#21b34c", fontSize: "18px", cursor: "pointer" }}
          />
        </Tooltip>
      ),
      onHeaderCell: () => ({
        className: "cursor-pointer hover:bg-[#21b34c] focus:bg-[#21b34c] text-white",
      }),
    },
  ];

  return (
    <div className="bg-white rounded-md mx-5 overflow-x-scroll">
      {/* Search Input */}
      <div className="lg:p-5 p-2 flex justify-between gap-5 flex-wrap">
        <div>
          <h2 className="text-3xl font-semibold">List of Transations</h2>
          <p className="lg:text-xl text-gray-400">Select the number of entries to display or search payments.</p>
        </div>
        <Input.Search
          placeholder="Search"
          allowClear
          value={searchText}
          onChange={(e) => handleSearch(e.target.value)}
          style={{ marginBottom: 16, width: 300 }}
        />
      </div>

      {/* Table */}
      <div className="w-full overflow-x-scroll">
        <Table
          className="custom-ant-table"
          dataSource={filteredData}
          columns={columns}
          rowKey="id"
          pagination={{
            current: currentPage,
            pageSize,
            total: filteredData.length,
            onChange: (page) => setCurrentPage(page),
            style: { display: "flex", justifyContent: "center", padding: "10px 0" },
          }}
        />
      </div>

      {/* Modal for Record Details */}
      <Modal open={isModalOpen} footer={null} onCancel={closeModal} centered>
        <h2 className="text-xl font-semibold text-center">Transactions</h2>
        <hr className="my-3" />
        <div className="my-10">
          {selectedUser && (
            <>
              <div className="flex justify-between items-center mt-5 font-semibold">
                <span className="text-primary">User Name</span>
                <span>{selectedUser.userName}</span>
              </div>
              <hr className="my-3" />
              <div className="flex justify-between items-center mt-5 font-semibold">
                <span className="text-primary">Email</span>
                <span>{selectedUser.email}</span>
              </div>
              <hr className="my-3" />
              <div className="flex justify-between items-center mt-5 font-semibold">
                <span className="text-primary">Phone number</span>
                <span>{selectedUser.phoneNumber}</span>
              </div>
              <hr className="my-3" />
              <div className="flex justify-between items-center mt-5 font-semibold">
                <span className="text-primary">Address</span>
                <span>{selectedUser.address}</span>
              </div>
              <hr className="my-3" />
              <div className="flex justify-between items-center mt-5 font-semibold">
                <span className="text-primary">Joining date</span>
                <span>{selectedUser.joinDate}</span>
              </div>
            </>
          )}
          <div className="mt-10 flex justify-center gap-5 items-center">
            <button className="border-primary border-[1px] text-primary py-2 rounded-xl px-8 font-semibold">
              Download
            </button>
            <button className="bg-primary text-white py-2 rounded-xl px-8 font-semibold">
              Print
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default App;
