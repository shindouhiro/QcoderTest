'use client';

import React, { useState, useEffect } from 'react';
import { Table, Button, Space, Image, Popconfirm, message, Spin } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import ProductForm from './components/ProductForm';
import { 
  fetchProducts, 
  createProduct, 
  updateProduct, 
  deleteProduct 
} from './services/api';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isEdit, setIsEdit] = useState(false);

  // 获取产品列表
  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await fetchProducts();
      setProducts(data);
    } catch (error) {
      message.error('获取产品列表失败');
      console.error('加载产品失败:', error);
    } finally {
      setLoading(false);
    }
  };

  // 创建产品
  const handleCreateProduct = async (productData) => {
    try {
      await createProduct(productData);
      setFormVisible(false);
      loadProducts(); // 重新加载产品列表
    } catch (error) {
      message.error('创建产品失败');
      throw error;
    }
  };

  // 编辑产品
  const handleEditProduct = async (productData) => {
    try {
      await updateProduct(editingProduct.id, productData);
      setFormVisible(false);
      setEditingProduct(null);
      setIsEdit(false);
      loadProducts(); // 重新加载产品列表
    } catch (error) {
      message.error('更新产品失败');
      throw error;
    }
  };

  // 删除产品
  const handleDeleteProduct = async (id) => {
    try {
      await deleteProduct(id);
      message.success('产品删除成功');
      loadProducts(); // 重新加载产品列表
    } catch (error) {
      message.error('删除产品失败');
      console.error('删除产品失败:', error);
    }
  };

  // 打开编辑表单
  const openEditForm = (product) => {
    setEditingProduct(product);
    setIsEdit(true);
    setFormVisible(true);
  };

  // 打开创建表单
  const openCreateForm = () => {
    setEditingProduct(null);
    setIsEdit(false);
    setFormVisible(true);
  };

  // 关闭表单
  const closeForm = () => {
    setFormVisible(false);
    setEditingProduct(null);
    setIsEdit(false);
  };

  // 表单提交处理
  const handleFormSubmit = (values) => {
    if (isEdit) {
      return handleEditProduct(values);
    } else {
      return handleCreateProduct(values);
    }
  };

  // 页面加载时获取产品列表
  useEffect(() => {
    loadProducts();
  }, []);

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: '产品名称',
      dataIndex: 'name',
      key: 'name',
      width: 200,
    },
    {
      title: '产品描述',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
      width: 300,
    },
    {
      title: '产品图片',
      dataIndex: 'img',
      key: 'img',
      width: 120,
      render: (imgUrl) => (
        <Image 
          src={imgUrl} 
          alt="Product" 
          width={60} 
          height={60}
          fallback="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMIAAADDCAYAAADQvc6UAAABRWlDQ1BJQ0MgUHJvZmlsZQAAKJFjYGASSSwoyGFhYGDIzSspCnJ3UoiIjFJgf8LAwSDCIMogwMCcmFxc4BgQ4ANUwgCjUcG3awyMIPqyLsis7PPOq3QdDFcvjV3jOD1boQVTPQrgSkktTgbSf4A4LbmgqISBgTEFyFYuLykAsTuAbJEioKOA7DkgdjqEvQHEToKwj4DVhAQ5A9k3gGyB5IxEoBmML4BsnSQk8XQkNtReEOBxcfXxUQg1Mjc0dyHgXNJBSWpFCYh2zi+oLMpMzyhRcASGUqqCZ16yno6CkYGRAQMDKMwhqj/fAIcloxgHQqxAjIHBEugw5sUIsSQpBobtQPdLciLEVJYzMPBHMDBsayhILEqEO4DxG0txmrERhM29nYGBddr//5/DGRjYNRkY/l7////39v///y4Dmn+LgeHANwDrkl1AuO+pmgAAADhlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAAqACAAQAAAABAAAAwqADAAQAAAABAAAAwwAAAAD9b/HnAAAHlklEQVR4Ae3dP3Ik1RnG4W+FgYxN"
        />
      ),
    },
    {
      title: '价格',
      dataIndex: 'price',
      key: 'price',
      width: 120,
      render: (price) => `$${parseFloat(price).toFixed(2)}`,
    },
    {
      title: '创建时间',
      dataIndex: 'created_at',
      key: 'created_at',
      width: 180,
      render: (date) => new Date(date).toLocaleString('zh-CN'),
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: (_, record) => (
        <Space size="middle">
          <Button 
            type="link" 
            icon={<EditOutlined />}
            onClick={() => openEditForm(record)}
          >
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这个产品吗？"
            description="删除后无法恢复"
            onConfirm={() => handleDeleteProduct(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button 
              type="link" 
              danger 
              icon={<DeleteOutlined />}
            >
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">产品管理系统</h1>
        <Button 
          type="primary" 
          icon={<PlusOutlined />}
          onClick={openCreateForm}
        >
          添加产品
        </Button>
      </div>
      
      <Spin spinning={loading}>
        <Table 
          columns={columns} 
          dataSource={products}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => 
              `第 ${range[0]}-${range[1]} 条，共 ${total} 条`,
          }}
        />
      </Spin>

      <ProductForm
        visible={formVisible}
        onCancel={closeForm}
        onSubmit={handleFormSubmit}
        product={editingProduct}
        isEdit={isEdit}
      />
    </div>
  );
};

export default HomePage;
