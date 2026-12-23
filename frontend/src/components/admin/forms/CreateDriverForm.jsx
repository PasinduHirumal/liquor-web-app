import React, { useEffect, useState } from 'react';
import { Modal, Form, Input, DatePicker, Row, Col, Select, Spin } from 'antd';
import { axiosInstance } from '../../../lib/axios';
import toast from 'react-hot-toast';

const { Option } = Select;

const CreateDriverModal = ({ visible, onClose, onSuccess }) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [warehouses, setWarehouses] = useState([]);
    const [warehouseLoading, setWarehouseLoading] = useState(false);

    useEffect(() => {
        if (visible) {
            fetchWarehouses();
        }
    }, [visible]);

    const fetchWarehouses = async () => {
        setWarehouseLoading(true);
        try {
            const response = await axiosInstance.get('/system/details');
            setWarehouses(response.data.data);
        } catch {
            toast.error('Failed to load warehouses');
        } finally {
            setWarehouseLoading(false);
        }
    };

    const handleCreateDriver = async (values) => {
        setLoading(true);
        try {
            await axiosInstance.post('/drivers/createDriver', values);
            toast.success('Driver created successfully');
            form.resetFields();
            onSuccess();
            onClose();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to create driver');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal
            title="Create New Driver"
            open={visible}
            zIndex={1400}
            onCancel={onClose}
            onOk={() => form.submit()}
            okText="Create"
            width="min(700px, 95vw)"
            confirmLoading={loading}
        >
            <Form
                form={form}
                layout="vertical"
                onFinish={handleCreateDriver}
            >
                <Row gutter={16}>
                    <Col xs={24} sm={12}>
                        <Form.Item name="firstName" label="First Name" rules={[{ required: true }]}>
                            <Input />
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                        <Form.Item name="lastName" label="Last Name" rules={[{ required: true }]}>
                            <Input />
                        </Form.Item>
                    </Col>
                </Row>

                <Row gutter={16}>
                    <Col xs={24} sm={12}>
                        <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
                            <Input />
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                        <Form.Item name="phone" label="Phone" rules={[{ required: true }]}>
                            <Input placeholder="+947********" />
                        </Form.Item>
                    </Col>
                </Row>

                <Row gutter={16}>
                    <Col xs={24} sm={12}>
                        <Form.Item name="nic_number" label="NIC Number" rules={[{ required: true }]}>
                            <Input />
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                        <Form.Item name="license_number" label="License Number" rules={[{ required: true }]}>
                            <Input />
                        </Form.Item>
                    </Col>
                </Row>

                <Row gutter={16}>
                    <Col xs={24} sm={12}>
                        <Form.Item name="dateOfBirth" label="Date of Birth" rules={[{ required: true }]}>
                            <DatePicker style={{ width: '100%' }} />
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                        <Form.Item name="where_house_id" label="Assigned Warehouse" rules={[{ required: true }]}>
                            {warehouseLoading ? (
                                <Spin size="small" />
                            ) : (
                                <Select placeholder="Select warehouse">
                                    {warehouses.map((wh) => (
                                        <Option key={wh.id} value={wh.id}>
                                            {wh.where_house_name}
                                        </Option>
                                    ))}
                                </Select>
                            )}
                        </Form.Item>
                    </Col>
                </Row>
            </Form>
        </Modal>
    );
};

export default CreateDriverModal;
