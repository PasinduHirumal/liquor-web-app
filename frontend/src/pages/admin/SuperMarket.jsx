import React, { useEffect, useState } from "react";
import { Table, Tag, Spin, Button, Space, Tooltip, Input, Popconfirm } from "antd";
import EditOutlined from "@ant-design/icons/es/icons/EditOutlined";
import SearchOutlined from "@ant-design/icons/es/icons/SearchOutlined";
import DeleteOutlined from "@ant-design/icons/es/icons/DeleteOutlined";
import { axiosInstance } from "../../lib/axios";
import CreateSuperMarketModal from "../../components/admin/forms/CreateSuperMarketModal";
import EditSuperMarketModal from "../../components/admin/forms/EditSuperMarketModal";
import toast from "react-hot-toast";

function SuperMarket() {
    const [markets, setMarkets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedMarket, setSelectedMarket] = useState(null);

    // Search/filter state
    const [searchText, setSearchText] = useState("");
    const [filteredData, setFilteredData] = useState([]);

    const fetchMarkets = async () => {
        try {
            setLoading(true);
            const res = await axiosInstance.get("/superMarket/getAll");
            if (res.data?.success) {
                setMarkets(res.data.data);
                setFilteredData(res.data.data);
            } else {
                setError("Failed to fetch supermarkets");
                toast.error("Failed to fetch supermarkets");
            }
        } catch (err) {
            const errorMsg = err.response?.data?.message || "Server Error";
            setError(errorMsg);
            toast.error(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMarkets();
    }, []);

    const handleEditClick = (record) => {
        setSelectedMarket(record);
        setIsEditModalOpen(true);
    };

    const handleDelete = async (id) => {
        try {
            setLoading(true);
            const res = await axiosInstance.delete(`/superMarket/delete/${id}`);
            if (res.data?.success) {
                toast.success("Supermarket deleted successfully");
                fetchMarkets();
            } else {
                toast.error(res.data?.message || "Failed to delete supermarket");
            }
        } catch (err) {
            const errorMsg = err.response?.data?.message || "Server Error";
            toast.error(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    // Search handler
    const handleSearch = (value) => {
        setSearchText(value);
        const filtered = markets.filter((item) =>
            item.superMarket_Name?.toLowerCase().includes(value.toLowerCase()) ||
            item.streetAddress?.toLowerCase().includes(value.toLowerCase())
        );
        setFilteredData(filtered);
    };

    const uniqueCities = [...new Set(markets.map((m) => m.city).filter(Boolean))];
    const uniqueCountries = [...new Set(markets.map((m) => m.country).filter(Boolean))];

    const columns = [
        {
            title: 'Name',
            dataIndex: 'superMarket_Name',
            key: 'name',
            width: 180,
            render: (name, record) => (
                <div className="fw-bold">
                    <div>{name}</div>
                    <div style={{ fontSize: '12px', color: '#888' }}>ID: {record.id}</div>
                </div>
            ),
        },
        {
            title: 'Street Address',
            dataIndex: 'streetAddress',
            key: 'streetAddress',
            width: 200,
        },
        {
            title: 'City',
            dataIndex: 'city',
            key: 'city',
            width: 120,
            filters: uniqueCities.map(city => ({ text: city, value: city })),
            onFilter: (value, record) => record.city === value
        },
        {
            title: 'State',
            dataIndex: 'state',
            key: 'state',
            width: 120,
        },
        {
            title: 'Postal Code',
            dataIndex: 'postalCode',
            key: 'postalCode',
            width: 120,
        },
        {
            title: 'Location',
            dataIndex: 'location',
            key: 'location',
            width: 150,
            render: (loc) => {
                if (!loc) return '-';
                if (typeof loc === 'object' && loc.lat !== undefined && loc.lng !== undefined) {
                    return `Lat: ${loc.lat}, Lng: ${loc.lng}`;
                }
                return loc.toString();
            }
        },
        {
            title: 'Country',
            dataIndex: 'country',
            key: 'country',
            width: 120,
            filters: uniqueCountries.map(country => ({ text: country, value: country })),
            onFilter: (value, record) => record.country === value
        },
        {
            title: 'Active',
            dataIndex: 'isActive',
            key: 'isActive',
            width: 100,
            filters: [
                { text: 'Active', value: true },
                { text: 'Inactive', value: false }
            ],
            onFilter: (value, record) => record.isActive === value,
            render: (isActive) => (
                <Tag color={isActive ? 'green' : 'red'}>
                    {isActive ? 'Yes' : 'No'}
                </Tag>
            ),
        },
        { title: 'Orders Count', dataIndex: 'orders_count', key: 'orders_count', width: 120 },
        {
            title: 'Action',
            key: 'action',
            width: 120,
            render: (_, record) => (
                <Space>
                    <Tooltip title="Edit">
                        <Button
                            icon={<EditOutlined />}
                            type="link"
                            onClick={() => handleEditClick(record)}
                        />
                    </Tooltip>
                    <Popconfirm
                        title="Are you sure you want to delete this supermarket?"
                        onConfirm={() => handleDelete(record.id)}
                        okText="Yes"
                        cancelText="No"
                    >
                        <Tooltip title="Delete">
                            <Button
                                icon={<DeleteOutlined />}
                                type="link"
                                danger
                            />
                        </Tooltip>
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div className="bg-white p-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                {/* Title */}
                <h2 className="text-xl font-bold text-gray-800">Supermarket Management</h2>

                {/* Actions (Search + Create Button) */}
                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    <Input
                        placeholder="Search by name or address"
                        prefix={<SearchOutlined />}
                        value={searchText}
                        onChange={(e) => handleSearch(e.target.value)}
                        className="w-full sm:w-64"
                        allowClear
                    />
                    <Button
                        type="primary"
                        className="w-full sm:w-auto"
                        onClick={() => setIsCreateModalOpen(true)}
                    >
                        Create Supermarket
                    </Button>
                </div>
            </div>

            {loading ? (
                <div className="text-center">
                    <Spin size="large" />
                </div>
            ) : error ? (
                <div className="text-red-500 text-center">{error}</div>
            ) : (
                <Table
                    columns={columns}
                    dataSource={filteredData}
                    rowKey="id"
                    bordered
                    scroll={{ x: 1300 }}
                    locale={{ emptyText: 'No supermarkets found' }}
                />
            )}

            <CreateSuperMarketModal
                open={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onSuccess={fetchMarkets}
            />

            <EditSuperMarketModal
                open={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                marketData={selectedMarket}
                onSuccess={fetchMarkets}
            />
        </div>
    );
}

export default SuperMarket;
