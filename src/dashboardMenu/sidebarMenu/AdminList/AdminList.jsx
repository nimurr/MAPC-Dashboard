import React, { useState } from 'react';
import { Table, Tag, Tooltip, Button, Modal, Input, Select, DatePicker } from 'antd';
import { InfoCircleOutlined } from '@ant-design/icons';
import { Form } from 'react-router-dom';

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
                <Tooltip title="View Details">
                    <InfoCircleOutlined
                        onClick={() => openModal(record)}
                        style={{ color: "#21b34c", fontSize: "18px", cursor: "pointer" }}
                    />
                </Tooltip>
            ),
        },
    ];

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
            <div className="p-5 flex justify-between items-center flex-wrap">
                <div>
                    <h2 className="text-3xl font-semibold">List of Admins</h2>
                    <p className="text-xl text-gray-400">To select the number of displayed items, choose the desired amount via the select option.</p>
                </div>
                <button onClick={openAddSectionModal} className="py-2 px-6 font-semibold bg-primary text-white">
                    Add New Admin
                </button>
            </div>



            {/* Search Input */}
            <div className="my-5 flex items-center justify-between flex-wrap">

                <div>
                    <span className="font-semibold text-xl">Shows : </span>
                    <select className=" py-1 px-2 border-primary border-2 cursor-pointer text-lg md:text-xl bg-[#ecfdf5] text-black rounded w-20 outline-none " name="pagination" id="">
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

            {/* Modal for Add New Admin */}
            <Modal
                visible={isAddSectionModalOpen}
                onCancel={closeAddSectionModal}
                footer={null}
                centered
            >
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

            </Modal>

            {/* Table */}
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
