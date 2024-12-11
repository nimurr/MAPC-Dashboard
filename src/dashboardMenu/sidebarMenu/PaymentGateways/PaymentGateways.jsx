import React, { useState } from "react";
import { Table, Button, Popconfirm, Tag, Modal, Form, Input, Switch, Upload, message } from "antd";
import { AiFillDelete } from "react-icons/ai"; // Delete icon
import { RiEditBoxLine } from "react-icons/ri"; // Edit icon
import { UploadOutlined } from "@ant-design/icons"; // Upload icon

const PaymentGateways = () => {
    const [dataSource, setDataSource] = useState([
        {
            key: "1",
            title: "PayPal",
            icon: "💳",
            description: "Fast and secure online payments",
            status: "Enabled",
            endpoint: "/api/paypal",
            token: "paypal-token-123",
            successful: 500,
            pending: 20,
            error: 5,
            action: "Edit",
            test: "Run Test",
            enabled: true,
        },
        {
            key: "2",
            title: "Stripe",
            icon: "💳",
            description: "Global payment gateway",
            status: "Enabled",
            endpoint: "/api/stripe",
            token: "stripe-token-456",
            successful: 350,
            pending: 50,
            error: 15,
            action: "Edit",
            test: "Run Test",
            enabled: true,
        },
        {
            key: "3",
            title: "Square",
            icon: "💳",
            description: "Easy to use for small businesses",
            status: "Disabled",
            endpoint: "/api/square",
            token: "square-token-789",
            successful: 120,
            pending: 10,
            error: 3,
            action: "Edit",
            test: "Run Test",
            enabled: false,
        },
    ]);

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingRecord, setEditingRecord] = useState(null);
    const [form] = Form.useForm();
    const [fileList, setFileList] = useState([]);

    // Show Modal for Editing or Adding a Record
    const showModal = (record = null) => {
        if (record) {
            setEditingRecord(record);
            form.setFieldsValue(record); // Pre-fill the form with the selected record
            // Set the image file if it exists
            setFileList(record.icon ? [{ uid: record.key, url: record.icon }] : []);
        } else {
            setEditingRecord(null);
            form.resetFields(); // Reset the form for adding new entry
            setFileList([]); // Reset image file
        }
        setIsModalVisible(true);
    };

    // Handle Modal Cancel
    const handleCancel = () => {
        setIsModalVisible(false);
    };

    // Handle Form Submit (Adding/Editing a Record)
    const handleOk = () => {
        form
            .validateFields()
            .then((values) => {
                // Add the uploaded image URL or icon
                const iconUrl = fileList.length > 0 ? fileList[0].url : values.icon;

                const newValues = { ...values, icon: iconUrl };

                if (editingRecord) {
                    // Edit existing record
                    const newDataSource = dataSource.map((item) =>
                        item.key === editingRecord.key ? { ...item, ...newValues } : item
                    );
                    setDataSource(newDataSource);
                } else {
                    // Add new record
                    const newRecord = {
                        key: String(dataSource.length + 1),
                        ...newValues,
                    };
                    setDataSource([...dataSource, newRecord]);
                }
                setIsModalVisible(false);
            })
            .catch((info) => {
                console.log("Validate Failed:", info);
            });
    };

    // Handle Image Upload
    const handleUploadChange = ({ fileList: newFileList }) => {
        setFileList(newFileList);
    };

    // Delete an entry
    const handleDelete = (key) => {
        setDataSource(dataSource.filter((item) => item.key !== key));
    };

    // Table columns definition
    const columns = [
        {
            title: "Title",
            dataIndex: "title",
            sorter: (a, b) => a.title.localeCompare(b.title),
        },
        {
            title: "Icon",
            dataIndex: "icon",
            render: (icon) => <img src={icon} alt="icon" style={{ width: 30, height: 30 }} />,
        },
        {
            title: "Description",
            dataIndex: "description",
            sorter: (a, b) => a.description.localeCompare(b.description),
        },
        {
            title: "Status",
            dataIndex: "status",
            sorter: (a, b) => a.status.localeCompare(b.status),
            render: (status) => (
                <Tag color={status === "Enabled" ? "green" : "red"}>{status}</Tag>
            ),
        },
        {
            title: "API Endpoint",
            dataIndex: "endpoint",
        },
        {
            title: "API Token",
            dataIndex: "token",
        },
        {
            title: "Successful",
            dataIndex: "successful",
            sorter: (a, b) => a.successful - b.successful,
        },
        {
            title: "Pending",
            dataIndex: "pending",
            sorter: (a, b) => a.pending - b.pending,
        },
        {
            title: "Error",
            dataIndex: "error",
            sorter: (a, b) => a.error - b.error,
        },
        {
            title: "Action",
            key: "action",
            render: (_, record) => (
                <div>
                    <Button className="text-primary" type="link" icon={<RiEditBoxLine />} onClick={() => showModal(record)} />

                </div>
            ),
        },
        {
            title: "Test",
            dataIndex: "test",
            render: () => <Button className="bg-primary" type="primary">Run Test</Button>,
        },
        {
            title: "Enabled",
            dataIndex: "enabled",
            render: (enabled) => <Switch />,
        },
    ];

    return (
        <div className="mx-5">
            <div className="flex justify-end">
                <button onClick={() => showModal()} type="primary" className="mb-5 py-2 px-8 bg-primary text-white">
                    Add Payment
                </button>
            </div>

            <div className="w-full overflow-x-scroll">
                <Table
                    className="custom-ant-table font-semibold"
                    dataSource={dataSource}
                    columns={columns}
                    rowKey="key"
                    pagination={false}
                />
            </div>

            {/* Modal for Adding/Editing Payment Gateway */}
            <Modal
                title={editingRecord ? "Edit Payment Gateway" : "Add Payment Gateway"}
                visible={isModalVisible}
                onOk={handleOk}
                onCancel={handleCancel}
                footer={[
                    <Button key="back" onClick={handleCancel}>
                        Cancel
                    </Button>,
                    <Button key="submit" type="primary" onClick={handleOk}>
                        {editingRecord ? "Update" : "Add"}
                    </Button>,
                ]}
            >
                <Form
                    form={form}
                    layout="vertical"
                    initialValues={{
                        enabled: true,
                    }}
                >
                    <Form.Item
                        label="Title"
                        name="title"
                        rules={[{ required: true, message: "Please input the title!" }]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        label="Description"
                        name="description"
                        rules={[{ required: true, message: "Please input the description!" }]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        label="Icon"
                        name="icon"
                        rules={[{ required: true, message: "Please upload an icon!" }]}
                    >
                        <Upload
                            action="//jsonplaceholder.typicode.com/posts/"
                            listType="picture-card"
                            fileList={fileList}
                            onChange={handleUploadChange}
                            showUploadList={{ showRemoveIcon: true }}
                            beforeUpload={() => false} // Prevent auto-upload
                        >
                            {fileList.length < 1 && "+ Upload"}
                        </Upload>
                    </Form.Item>

                    <Form.Item label="API Endpoint" name="endpoint">
                        <Input />
                    </Form.Item>

                    <Form.Item label="API Token" name="token">
                        <Input />
                    </Form.Item>

                    <Form.Item name="enabled" label="Enabled" valuePropName="checked">
                        <Switch />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default PaymentGateways;
