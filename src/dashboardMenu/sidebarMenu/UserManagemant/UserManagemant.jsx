import React, { useState } from 'react';
import { Input, Table, Tag, Tooltip } from 'antd';
import { IoMdEye } from 'react-icons/io';
import { MdOutlineBlock } from 'react-icons/md';
import { BsToggleOn } from 'react-icons/bs';
import { FaToggleOff } from 'react-icons/fa';

export default function UserManagement() {
    const [dataSource, setDataSource] = useState([
        {
            id: 1,
            name: "John Doe",
            phone: "123-456-7890",
            email: "john@example.com",
            connectorType: "Type A",
            car: "Toyota Camry",
            carPlate: "ABC-123",
            lastLocation: "New York",
            status: "Active",
        },
        {
            id: 2,
            name: "Jane Smith",
            phone: "987-654-3210",
            email: "jane@example.com",
            connectorType: "Type B",
            car: "Honda Civic",
            carPlate: "XYZ-456",
            lastLocation: "Los Angeles",
            status: "Inactive",
        },
        // Add more sample data as needed
    ]);

    const [filteredData, setFilteredData] = useState(dataSource); // To store filtered data
    const [activeStatus, setActiveStatus] = useState({}); // Track which user has an active toggle state

    // Toggle the active status for a user
    const toggleActiveStatus = (userId) => {
        setActiveStatus((prevState) => ({
            ...prevState,
            [userId]: !prevState[userId], // Toggle the active status
        }));
    };

    const columns = [
        {
            title: "#Sl",
            dataIndex: "id",
            key: "id",
            render: (text, _, index) => index + 1, // SL numbering
        },
        {
            title: "Name",
            dataIndex: "name",
            key: "name",
        },
        {
            title: "Phone",
            dataIndex: "phone",
            key: "phone",
        },
        {
            title: "E-Mail",
            dataIndex: "email",
            key: "email",
        },
        {
            title: "Connector Type",
            dataIndex: "connectorType",
            key: "connectorType",
        },
        {
            title: "Car",
            dataIndex: "car",
            key: "car",
        },
        {
            title: "Car Plate",
            dataIndex: "carPlate",
            key: "carPlate",
        },
        {
            title: "Last Location",
            dataIndex: "lastLocation",
            key: "lastLocation",
        },
        {
            title: "Status",
            dataIndex: "status",
            key: "status",
            render: (status) => {
                let color = status === "Active" ? "green" : "red";
                return <Tag color={color}>{status}</Tag>;
            },
        },
        {
            title: "Action",
            key: "action",
            render: (text, record) => (
                <Tooltip title="View Details" className="flex items-center gap-3">
                    <IoMdEye style={{ fontSize: "28px", cursor: "pointer", marginRight: "8px" }} />
                    <MdOutlineBlock style={{ fontSize: "28px", cursor: "pointer", marginRight: "8px" }} />

                    {/* Toggle button */}
                    <button
                        onClick={() => toggleActiveStatus(record.id)}
                    >
                        {activeStatus[record.id] ? <BsToggleOn className="text-primary text-4xl" /> : <FaToggleOff className="text-4xl" />}
                    </button>
                </Tooltip>
            ),
        },
    ];

    // Handle search functionality
    const handleSearch = (value) => {
        const filtered = dataSource.filter((item) =>
            Object.values(item).some(
                (field) =>
                    typeof field === "string" &&
                    field.toLowerCase().includes(value.toLowerCase())
            )
        );
        setFilteredData(filtered); // Update filteredData state
    };

    return (
        <div className="mx-5">
            <div className="bg-white rounded-md ">
                <div className="p-5">
                    <Input.Search
                        placeholder="Search User"
                        allowClear
                        onChange={(e) => handleSearch(e.target.value)} // Trigger search
                        style={{ marginBottom: 16, width: 300 }}
                    />
                </div>
                <div className='w-full overflow-x-scroll'>
                    <Table
                        className="custom-ant-table"
                        dataSource={filteredData} // Use filtered data instead of dataSource
                        columns={columns}
                        rowKey="id"
                        pagination={{
                            pageSize: 5,
                            style: { padding: '10px' }, // Adding 10px padding
                        }}
                    />
                </div>
            </div>
        </div>
    );
}
