import { DatePicker, Form, Input, Modal, Select, Table, Tag, Tooltip } from 'antd';
import React, { useState } from 'react'
import { IoMdAdd } from 'react-icons/io';
import { InfoCircleOutlined } from '@ant-design/icons';


export default function Report() {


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


    // State to manage the modal visibility
    const [isAddSectionModalOpen, setIsAddSectionModalOpen] = useState(false);
    // Open the modal
    const openAddSectionModal = () => {
        setIsAddSectionModalOpen(true);
    };
    // Close the modal
    const closeAddSectionModal = () => {
        setIsAddSectionModalOpen(false);
    };
    // Handle form submission
    const handleAddSectionSubmit = (values) => {
        console.log("Form values:", values);
        // Add logic for form submission (e.g., send data to backend)
        closeAddSectionModal(); // Close the modal after submission
    };


    const [isModalOpen2, setIsModalOpen2] = useState(false);

    const openModal2 = () => {
        setIsModalOpen2(true);
    };

    const closeModal2 = () => {
        setIsModalOpen2(false);
    };

    // const tableData = [
    //     { key: 1, status: "Available", connector: "JW-1234" },
    //     { key: 2, status: "Busy", connector: "JW-1234" },
    //     { key: 3, status: "Available", connector: "JW-1234" },
    //     { key: 4, status: "Busy", connector: "JW-1234" },
    //     { key: 5, status: "Available", connector: "JW-1234" },
    // ];

    const columns2 = [
        {
            title: "Status",
            dataIndex: "status",
            key: "status",
            render: (text) => (
                <span
                    style={{
                        color: text === "Available" ? "green" : "orange",
                        fontWeight: "bold",
                    }}
                >
                    {text}
                </span>
            ),
        },
        {
            title: "Connector",
            dataIndex: "connector",
            key: "connector",
        },
        {
            title: "Action",
            key: "action",
            render: () => (
                <button
                    style={{
                        backgroundColor: "red",
                        color: "white",
                        border: "none",
                        padding: "5px 10px",
                        borderRadius: "5px",
                        cursor: "pointer",
                    }}
                >
                    Stop
                </button>
            ),
        },
    ];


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
            sorter: (a, b) => a.id - b.id, // Numeric sorting
        },
        {
            title: "User",
            dataIndex: "userName",
            key: "userName",
            sorter: (a, b) => a.userName.localeCompare(b.userName), // String sorting
        },
        {
            title: "Package",
            dataIndex: "package",
            key: "package",
            sorter: (a, b) => a.package.localeCompare(b.package),
        },
        {
            title: "Transaction Id",
            dataIndex: "transactionId",
            key: "transactionId",
            sorter: (a, b) => a.transactionId.localeCompare(b.transactionId),
        },
        {
            title: "Amount",
            dataIndex: "amount",
            key: "amount",
            sorter: (a, b) => parseFloat(a.amount) - parseFloat(b.amount), // Numeric sorting
        },
        {
            title: "Place",
            dataIndex: "place",
            key: "place",
            sorter: (a, b) => a.place.localeCompare(b.place),
        },
        {
            title: "Payment",
            dataIndex: "payment",
            key: "payment",
            sorter: (a, b) => a.payment.localeCompare(b.payment),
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
        },
        {
            title: "Actions",
            key: "action",
            render: (text, record) => (
                <Tooltip title="View Details">

                    <button onClick={openModal2} className='bg-primary p-2 lg:rounded-full rounded text-white '>View Details</button>
                </Tooltip>
            ),
        },
    ];

    return (
        <div className='mx-5'>
            <div className='lg:p-5 p-2 bg-white rounded-md'>
                <h2 className='text-3xl font-semibold mb-2'>Specify the period</h2>
                <p className='lg:text-xl text-gray-500'>You need to specify the period for which you want to generate a report.</p>
                <div className='flex items-center justify-between flex-wrap gap-5'>
                    <div className='grid lg:grid-cols-3 gap-10 mt-5 w-[90%]'>
                        <div>
                            <span className='font-semibold block'>Start</span>
                            <input
                                className="border-b-2 w-full focus:ring-0 focus:border-none"
                                type="date"
                                name="startDate"
                                id="startDate"
                                placeholder="Select start date"
                            />
                        </div>
                        <div>
                            <span className='font-semibold block'>End</span>
                            <input
                                className="border-b-2 w-full focus:ring-0 focus:border-none"
                                type="date"
                                name="startDate"
                                id="startDate"
                                placeholder="Select start date"
                            />
                        </div>
                        <div>
                            <span className='font-semibold block'>Select Place</span>
                            <select className='w-full border-b-2' name="place" id="">
                                <option value="Dhaka">Dhaka</option>
                                <option value="Dhaka">Dhaka</option>
                                <option value="Dhaka">Dhaka</option>
                            </select>
                        </div>
                    </div>
                    <button className='w-48 py-2 rounded text-white bg-primary'>Submit</button>
                </div>
            </div>

            <div className="bg-white rounded-md mt-5">
                {/* Search Input */}
                <div className="lg:p-5 p-2 flex justify-between gap-5 items-center flex-wrap">
                    <div>
                        <h2 className="text-3xl font-semibold">Station List</h2>
                        <p className="lg:text-xl text-gray-400">Select the number of entries to display or search payments.</p>
                    </div>

                    <div className="flex items-center gap-2">
                        <button className='bg-primary py-2 px-10 text-white font-semibold'>Export</button>
                    </div>

                </div>
                <div className="lg:m-5 m-2 flex flex-wrap items-center gap-3 justify-between">
                    <div className="flex items-center gap-2">
                        <div>
                            <span className="font-semibold text-xl">Shows : </span>
                            <select className=" py-1 px-2 border-primary border-2 cursor-pointer text-lg md:text-xl bg-[#ecfdf5] text-black rounded w-20 outline-none " name="pagination" id="">
                                <option value="5" key="">5</option>
                                <option value="10" key="">10</option>
                                <option value="15" key="">15</option>
                                <option value="20" key="">20</option>
                            </select>
                        </div>
                        <button
                            className="bg-primary p-2 rounded-md text-white flex items-center gap-2"
                            onClick={openAddSectionModal}
                        >
                            <IoMdAdd /> Add Sections
                        </button>
                    </div>

                    <Input.Search
                        placeholder="Search"
                        allowClear
                        value={searchText}
                        // onChange={(e) => handleSearch(e.target.value)}
                        style={{ marginBottom: 16, width: 300 }}
                    />


                </div>

                <Modal
                    visible={isAddSectionModalOpen}
                    onCancel={closeAddSectionModal}
                    footer={null}
                    centered
                >
                    <Form onFinish={handleAddSectionSubmit} layout="vertical">
                        <div className="text-primary text-3xl font-semibold mb-5">Add New Section</div>
                        <Form.Item label="Select Place" name="place" rules={[{ required: true, message: "Please select a place" }]}>
                            <Select placeholder="Select Place">
                                <Select.Option value="New York">New York</Select.Option>
                                <Select.Option value="London">London</Select.Option>
                                {/* Add more options as needed */}
                            </Select>
                        </Form.Item>

                        <Form.Item label="Station ID" name="stationId" rules={[{ required: true, message: "Please enter the station ID" }]}>
                            <Input className="py-2" placeholder="Enter Station ID" />
                        </Form.Item>

                        <Form.Item label="Connector Type" name="connectorType" rules={[{ required: true, message: "Please enter the connector type" }]}>
                            <Input className="py-2" placeholder="Enter Connector Type" />
                        </Form.Item>

                        <Form.Item label="Coordinates (latitude, longitude)" name="coordinates" rules={[{ required: true, message: "Please enter coordinates" }]}>
                            <Input className="py-2" placeholder="Enter coordinates" />
                        </Form.Item>

                        <Form.Item label="Responsible Admin" name="admin" rules={[{ required: true, message: "Please select a responsible admin" }]}>
                            <Select placeholder="Select Admin">
                                <Select.Option value="Admin 1">Admin 1</Select.Option>
                                <Select.Option value="Admin 2">Admin 2</Select.Option>
                                {/* Add more admins as needed */}
                            </Select>
                        </Form.Item>

                        <Form.Item label="Date" name="date" rules={[{ required: true, message: "Please select a date" }]}>
                            <DatePicker className="py-2" placeholder="Select Date" style={{ width: "100%" }} />
                        </Form.Item>

                        <Form.Item label="Description" name="description" rules={[{ required: true, message: "Please enter a description" }]}>
                            <Input.TextArea className="py-2" placeholder="Enter description" rows={4} />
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


                <div className='w-full overflow-x-scroll'>
                    {/* Table */}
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
                            style: { padding: '10px 0', color: "#21b34c" },
                        }}
                    />
                </div>


                <Modal
                    className="custom-ant-table"
                    open={isModalOpen2}
                    footer={null}
                    onCancel={closeModal2}
                    centered
                    width={600}
                // classNames={"my-10"}
                >
                    <div className='mt-5'>
                        <img src="../../../../public/cat-modal.png" alt="" />
                        <h2 className='text-center font-semibold mt-5 text-xl'>Tesla Model X</h2>
                    </div>
                </Modal>
            </div>
        </div>
    )
}
