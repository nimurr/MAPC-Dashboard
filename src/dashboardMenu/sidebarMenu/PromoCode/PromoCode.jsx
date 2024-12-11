import React, { useState } from 'react';
import { Table, Tag, Tooltip, Button } from 'antd';
import { IoEye } from 'react-icons/io5';
import { RiDeleteBin6Fill } from 'react-icons/ri';
import { CiEdit } from 'react-icons/ci';

const UserNotification = () => {
    const [dataSource, setDataSource] = useState([
        {
            id: 1,
            promoCode: "PROMO123",
            code: "N001",
            title: "System Maintenance",
            mobile: "1234567890",
            issueDate: "2024-12-01",
            expireDate: "2024-12-05",
            applicablePlaces: "New York, London",
            status: "Active",
            energy: 50,
        },
        {
            id: 2,
            promoCode: "PROMO456",
            code: "N002",
            title: "Server Update",
            mobile: "9876543210",
            issueDate: "2024-12-03",
            expireDate: "2024-12-07",
            applicablePlaces: "London, Paris",
            status: "Inactive",
            energy: 30,
        },
        // Add more sample data as needed
    ]);

    const handleDelete = (id) => {
        setDataSource(dataSource.filter(item => item.id !== id));
        console.log(`Notification ${id} deleted`);
    };

    const columns = [
        {
            title: "SL",
            dataIndex: "id",
            key: "id",
            render: (text, _, index) => index + 1, // Row number
            sorter: (a, b) => a.id - b.id,
        },
        {
            title: "PromoCode",
            dataIndex: "promoCode",
            key: "promoCode",
            sorter: (a, b) => a.promoCode.localeCompare(b.promoCode),
        },
        {
            title: "Code",
            dataIndex: "code",
            key: "code",
            sorter: (a, b) => a.code.localeCompare(b.code),
        },
        {
            title: "Title",
            dataIndex: "title",
            key: "title",
            sorter: (a, b) => a.title.localeCompare(b.title),
        },
        {
            title: "Mobile",
            dataIndex: "mobile",
            key: "mobile",
            sorter: (a, b) => a.mobile.localeCompare(b.mobile),
        },
        {
            title: "Issue Date",
            dataIndex: "issueDate",
            key: "issueDate",
            sorter: (a, b) => new Date(a.issueDate) - new Date(b.issueDate),
        },
        {
            title: "Expire Date",
            dataIndex: "expireDate",
            key: "expireDate",
            sorter: (a, b) => new Date(a.expireDate) - new Date(b.expireDate),
        },
        {
            title: "Applicable Places",
            dataIndex: "applicablePlaces",
            key: "applicablePlaces",
            render: (places) => <span>{places}</span>,
        },
        {
            title: "Status",
            dataIndex: "status",
            key: "status",
            render: (status) => {
                const color = status === 'Active' ? 'green' : 'volcano';
                return <Tag color={color}>{status}</Tag>;
            },
        },
        {
            title: "Energy (kW)",
            dataIndex: "energy",
            key: "energy",
            sorter: (a, b) => a.energy - b.energy,
        },
        {
            title: "Action",
            key: "action",
            render: (text, record) => (
                <Tooltip title="View Details" className="flex items-center gap-3">
                    <CiEdit
                        onClick={() => console.log('View Details', record)}
                        style={{ color: "#000", fontSize: "18px", cursor: "pointer" }}
                    />
                    <RiDeleteBin6Fill
                        onClick={() => handleDelete(record.id)}
                        style={{ color: "#d03918", fontSize: "18px", cursor: "pointer" }}
                    />
                </Tooltip>
            ),
        },
    ];

    return (
        <div className='mx-5 bg-white rounded-md'>
            <div className='px-5 py-10'>
                <form className='flex flex-wrap justify-between items-end gap-5'>
                    <label htmlFor="">
                        <span className='block mb-2 font-semibold'>Code</span>
                        <input
                            className="p-3 lg:min-w-96 rounded-md border-2 border-primary focus:border-primary focus:outline-none"
                            type="text"
                            placeholder="Enter Code"
                        />

                    </label>
                    <label htmlFor="">
                        <span className='block mb-2 font-semibold'>Title</span>
                        <input
                            className="p-3 lg:min-w-60 rounded-md border-2 border-primary focus:border-primary focus:outline-none"
                            type="text"
                            placeholder='Enter Title ' />
                    </label>
                    <label htmlFor="">
                        <span className='block mb-2 font-semibold'>Mobile</span>
                        <input
                            className="p-3 min-w-60 rounded-md border-2 border-primary focus:border-primary focus:outline-none"
                            type="text"
                            placeholder='Enter applicable mobile ' />
                    </label>
                    <label htmlFor="">
                        <span className='block mb-2 font-semibold'>Issue Date</span>
                        <input className="p-3 min-w-60 rounded-md border-2 border-primary focus:border-primary focus:outline-none"
                            type="date" />
                    </label>
                    <label htmlFor="">
                        <span className='block mb-2 font-semibold'>Expire Date </span>
                        <input className="p-3 min-w-60 rounded-md border-2 border-primary focus:border-primary focus:outline-none"
                            type="date" />
                    </label>
                    <label htmlFor="">
                        <span className='block mb-2 font-semibold'>Applicable Places  </span>
                        <input className="p-3 min-w-60 rounded-md border-2 border-primary focus:border-primary focus:outline-none" type="text" placeholder='Applicable Places' />
                    </label>
                    <label htmlFor="applicablePlaces" className=' mb-2 flex gap-2 font-semibold'>
                        <input
                            
                            type="checkbox"
                            id="applicablePlaces"
                        />
                        <span>All Places</span>
                    </label>
                    <label htmlFor="applicablePlaces">
                        <span className='block mb-2 font-semibold'>Status</span>
                        <select className="p-3 lg:min-w-96 w-48 rounded-md border-2 border-primary bg-primary text-white focus:border-primary focus:outline-none"
                            name="status" id="">
                            <option value="option1">option1</option>
                            <option value="option1">option1</option>
                            <option value="option1">option1</option>
                            <option value="option1">option1</option>
                            <option value="option1">option1</option>
                        </select>
                    </label>
                    <label htmlFor="applicablePlaces">
                        <span className='block mb-2 font-semibold'>Energy (kW)</span>
                        <input className="p-3 min-w-60 rounded-md border-2 border-primary focus:border-primary focus:outline-none"
                            type="text" placeholder='Energy (kW) ' />
                    </label>

                    <button className="p-3 min-w-48 rounded-md border-2 border-primary bg-primary text-white font-semibold focus:border-primary focus:outline-none"
                    >
                        Add Promo
                    </button>



                </form>
            </div>

            <Table
                className='custom-ant-table'
                columns={columns}
                dataSource={dataSource}
                rowKey="id"
                pagination={false}
                scroll={{ x: 'max-content' }}
            />
        </div>
    );
};

export default UserNotification;
