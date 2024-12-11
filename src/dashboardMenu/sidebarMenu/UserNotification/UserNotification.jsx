import React, { useState } from 'react';
import { Table, Tag, Tooltip, Button, Modal, Form, Input, Select, DatePicker } from 'antd';
import { IoEye } from 'react-icons/io5';
import { RiDeleteBin6Fill } from 'react-icons/ri';
import toast, { Toaster } from 'react-hot-toast';
import { LuRefreshCw } from 'react-icons/lu';


const UserNotification = () => {
    const [dataSource, setDataSource] = useState([
        {
            id: 1,
            title: "System Update",
            description: "Scheduled maintenance for system update.",
            message: "The system will be down from 3 PM to 5 PM.",
            issueDate: "2024-12-10",
            users: ["User 1", "User 2"],
            status: "Error",
        },
        {
            id: 2,
            title: "Server Restart",
            description: "Unplanned server restart due to errors.",
            message: "The server will restart at midnight to resolve errors.",
            issueDate: "2024-12-09",
            users: ["User 3"],
            status: "Successful",
        },
        // Add more sample data as needed
    ]);

    const handleDelete = () => {
        // Logic to delete the notification
        toast.success('Notification Deleted Successfully!');
    };

    const [selectedNotification, setSelectedNotification] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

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
            title: "Title",
            dataIndex: "title",
            key: "title",
            sorter: (a, b) => a.title.localeCompare(b.title), // String sorting
        },
        {
            title: "Description",
            dataIndex: "description",
            key: "description",
            sorter: (a, b) => a.description.localeCompare(b.description), // String sorting
        },
        {
            title: "Message",
            dataIndex: "message",
            key: "message",
            sorter: (a, b) => a.message.localeCompare(b.message), // String sorting
        },
        {
            title: "Issue Date",
            dataIndex: "issueDate",
            key: "issueDate",
            sorter: (a, b) => new Date(a.issueDate) - new Date(b.issueDate), // Date sorting
        },
        {
            title: "Users",
            dataIndex: "users",
            key: "users",
            render: (users) => <span>{users.join(", ")}</span>, // Display users in a comma-separated list
        },
        {
            title: "Status",
            dataIndex: "status",
            key: "status",
            render: (status) => {
                const color = status === 'Successful' ? 'green' : 'volcano';
                return <Tag color={color}>{status}</Tag>;
            },
        }

    ];

    // Modal handling for Notification Details
    const openModal = (record) => {
        setSelectedNotification(record);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedNotification(null);
    };




    const [selectedAdmin2, setSelectedAdmin2] = useState(null);
    const [isModalOpen2, setIsModalOpen2] = useState(false);
    const [isAddSectionModalOpen2, setIsAddSectionModalOpen2] = useState(false); // Add Admin Modal

    // Modal handling for Admin Details
    const openModal2 = (record) => {
        setSelectedAdmin2(record);
        setIsModalOpen2(true);
    };

    const closeModal2 = () => {
        setIsModalOpen2(false);
        setSelectedAdmin2(null);
    };

    // Modal handling for Add New Admin
    const openAddSectionModal = () => {
        setIsAddSectionModalOpen2(true);
    };

    const closeAddSectionModal = () => {
        setIsAddSectionModalOpen2(false);
    };

    const handleAddSectionSubmit = (values) => {
        console.log("Form values:", values);
        // Add logic for form submission (e.g., send data to backend)
        closeAddSectionModal(); // Close the modal after submission
    };

    return (
        <div className='mx-5 bg-white rounded-md'>
            <Toaster /> {/* Toaster for notifications */}

            <div className="lg:p-5 p-2 flex justify-between items-center flex-wrap gap-2">
                <div>
                    <h2 className="text-3xl font-semibold">Notification</h2>
                    <p className="lg:text-xl text-gray-400">To select the number of displayed items, choose the desired amount via the select option.</p>
                </div>
                <div className='flex items-center gap-5 flex-wrap'>
                    <Button onClick={openAddSectionModal} className="py-2 px-6 font-semibold bg-primary text-white">
                        New Notification
                    </Button>
                    <Button onClick={openAddSectionModal} className="py-2 px-6 font-semibold bg-primary text-white">
                        Send Notification
                    </Button>
                </div>
            </div>

            <div className='my-5 pr-5 flex items-center flex-wrap gap-2 justify-between'>
                <button className='p-2 bg-primary text-white flex items-center gap-3 font-semibold '><LuRefreshCw />  Refresh   </button>
                <Input.Search
                    placeholder="Search"
                    allowClear
                    // value={searchText}
                    // onChange={(e) => handleSearch(e.target.value)}
                    style={{ width: 300 }}
                />
            </div>


            <Modal
                visible={isAddSectionModalOpen2}
                onCancel={closeAddSectionModal}
                footer={null}
                centered
            >
                <Form onFinish={handleAddSectionSubmit} layout="vertical">
                    <div className="text-primary text-3xl font-semibold mb-5">New Notification</div>

                    {/* Title Field */}
                    <Form.Item
                        label="Title"
                        name="title"
                        rules={[{ required: true, message: "Please enter the title" }]}
                    >
                        <Input className="py-2" placeholder="Enter Title" />
                    </Form.Item>

                    {/* Description Field */}
                    <Form.Item
                        label="Description"
                        name="description"
                        rules={[{ required: true, message: "Please enter the description" }]}
                    >
                        <Input.TextArea className="py-2" placeholder="Enter Description" rows={4} />
                    </Form.Item>

                    {/* Message Field */}
                    <Form.Item
                        label="Message"
                        name="message"
                        rules={[{ required: true, message: "Please enter the message" }]}
                    >
                        <Input.TextArea className="py-2" placeholder="Enter Message" rows={4} />
                    </Form.Item>

                    {/* Issue Date Field */}
                    <Form.Item
                        label="Issue Date"
                        name="issueDate"
                        rules={[{ required: true, message: "Please select the issue date" }]}
                    >
                        <DatePicker className="py-2" placeholder="Select Issue Date" style={{ width: "100%" }} />
                    </Form.Item>

                    {/* Mobile Number Field */}
                    <Form.Item
                        label="Mobile Number"
                        name="mobileNo"
                        rules={[{ required: true, message: "Please enter the mobile number" }]}
                    >
                        <Input className="py-2" placeholder="Enter Mobile Number" />
                    </Form.Item>

                    <div className="flex justify-center gap-5">
                        <Button type="submit" className="bg-primary text-white py-2 rounded-xl px-8 font-semibold">
                            Save
                        </Button>
                        <Button onClick={closeAddSectionModal} className="border-primary border-[1px] text-primary py-2 rounded-xl px-8 font-semibold">
                            Cancel
                        </Button>
                    </div>
                </Form>
            </Modal>










            {/* Table to display Notifications */}
            <div className='w-full overflow-x-scroll'>
                <Table
                    className='custom-ant-table'
                    columns={columns}
                    dataSource={dataSource}
                    pagination={false}
                    rowKey="id"
                />

            </div>


        </div>
    );
};

export default UserNotification;
