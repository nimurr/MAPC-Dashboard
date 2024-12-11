import { Button, Popconfirm, Table } from 'antd';
import React, { useState } from 'react';
import { RiDeleteBin6Fill, RiDeleteBinLine } from 'react-icons/ri';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa'; // Import star icons for rating
import { BsToggleOn } from 'react-icons/bs';
import { FaToggleOff } from 'react-icons/fa6';

export default function UserFeedback() {
    const [dataSource, setDataSource] = useState([
        {
            id: 1,
            mobile: '123-456-7890',
            rating: 4,
            comment: 'Great service!',
            place: 'New York',
            date: '2024-12-10',
        },
        {
            id: 2,
            mobile: '987-654-3210',
            rating: 5,
            comment: 'Excellent experience!',
            place: 'London',
            date: '2024-12-11',
        },
        // Add more data as needed
    ]);

    const handleDelete = (id) => {
        setDataSource(dataSource.filter((item) => item.id !== id));
    };

    const renderRatingIcon = (rating) => {
        const fullStars = Math.floor(rating); // Get full stars
        const halfStars = rating % 1 >= 0.5 ? 1 : 0; // Determine if there's a half star

        let icons = [];
        for (let i = 0; i < fullStars; i++) {
            icons.push(<FaStar key={`full-${i}`} color="#ffd700" />);
        }
        if (halfStars) {
            icons.push(<FaStarHalfAlt key="half" color="#ffd700" />);
        }
        while (icons.length < 5) {
            icons.push(<FaRegStar key={`empty-${icons.length}`} color="#ddd" />);
        }

        return icons;
    };

    const columns = [
        {
            title: 'S No',
            key: 'index',
            render: (_, __, index) => index + 1,
            sorter: (a, b) => a.id - b.id,

        },
        {
            title: 'Mobile',
            dataIndex: 'mobile',
            key: 'mobile',
            sorter: (a, b) => a.mobile.localeCompare(b.mobile), // Sorting by mobile (lexical order)
        },
        {
            title: 'Rating',
            dataIndex: 'rating',
            key: 'rating',
            sorter: (a, b) => a.rating - b.rating, // Numeric sorting by rating
            render: (rating) => <div className='flex items-center gap-1'>{renderRatingIcon(rating)}</div>, // Render the dynamic icons here
        },
        {
            title: 'Comment',
            dataIndex: 'comment',
            key: 'comment',
            sorter: (a, b) => a.comment.localeCompare(b.comment), // Sorting by comment (lexical order)
        },
        {
            title: 'Place',
            dataIndex: 'place',
            key: 'place',
            sorter: (a, b) => a.place.localeCompare(b.place), // Sorting by place (lexical order)
        },
        {
            title: 'Date',
            dataIndex: 'date',
            key: 'date',
            sorter: (a, b) => new Date(a.date) - new Date(b.date), // Sorting by date (chronological)
        },
        {
            title: 'Action',
            key: 'action',
            render: (_, record) => (
                <Popconfirm
                    title="Are you sure you want to delete this entry?"
                    onConfirm={() => handleDelete(record.id)}
                    okText="Yes"
                    cancelText="No"
                    className='flex items-center gap-5'
                >
                    <Button
                        type="link"
                        danger
                        icon={
                            <RiDeleteBinLine
                                style={{
                                    fontSize: '18px',
                                    transition: 'color 0.3s ease',
                                }}
                            />
                        }
                        onMouseEnter={(e) => {
                            e.target.style.color = '#ff4d4f'; // Change icon color on hover
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.color = ''; // Reset icon color when mouse leaves
                        }}
                    > 
                    </Button>
                    <button
                        onClick={() => toggleActiveStatus(record.id)}
                    >
                        {!activeStatus[record.id] ? <BsToggleOn className="text-primary text-4xl" /> : <FaToggleOff className="text-4xl" />}
                    </button>
                </Popconfirm>
            ),
        },
    ];

    const [activeStatus, setActiveStatus] = useState({}); // Track which user has an active toggle state

    // Toggle the active status for a user
    const toggleActiveStatus = (userId) => {
        setActiveStatus((prevState) => ({
            ...prevState,
            [userId]: !prevState[userId], // Toggle the active status
        }));
    };

    return (
        <div className='mx-5 w-full overflow-x-scroll bg-white'>
            <Table
                className='custom-ant-table font-semibold'
                dataSource={dataSource}
                columns={columns}
                rowKey="id"
                pagination={false}
                sortable={true} // Allow sorting in columns
            />
        </div>
    );
}
