'use client';

import React, { useEffect, useState } from 'react';
import { Modal, Form, Input, InputNumber, Button, message } from 'antd';

const ProductForm = ({ visible, onCancel, onSubmit, product = null, isEdit = false }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (visible && product) {
      form.setFieldsValue(product);
    } else if (visible && !isEdit) {
      form.resetFields();
    }
  }, [visible, product, form, isEdit]);

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const values = await form.validateFields();
      
      // 格式化价格
      const formattedValues = {
        ...values,
        price: parseFloat(values.price)
      };
      
      await onSubmit(formattedValues);
      form.resetFields();
      message.success(isEdit ? '产品更新成功！' : '产品创建成功！');
    } catch (error) {
      console.error('表单提交失败:', error);
      message.error('操作失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  return (
    <Modal
      title={isEdit ? '编辑产品' : '添加产品'}
      open={visible}
      onCancel={handleCancel}
      footer={[
        <Button key="cancel" onClick={handleCancel}>
          取消
        </Button>,
        <Button key="submit" type="primary" loading={loading} onClick={handleSubmit}>
          {isEdit ? '更新' : '创建'}
        </Button>,
      ]}
      width={600}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          name: '',
          description: '',
          img: '',
          price: 0
        }}
      >
        <Form.Item
          name="name"
          label="产品名称"
          rules={[{ required: true, message: '请输入产品名称' }]}
        >
          <Input placeholder="请输入产品名称" />
        </Form.Item>

        <Form.Item
          name="description"
          label="产品描述"
          rules={[{ required: true, message: '请输入产品描述' }]}
        >
          <Input.TextArea 
            rows={4} 
            placeholder="请输入产品描述"
          />
        </Form.Item>

        <Form.Item
          name="img"
          label="产品图片URL"
          rules={[
            { required: true, message: '请输入产品图片URL' },
            { type: 'url', message: '请输入有效的URL地址' }
          ]}
        >
          <Input placeholder="请输入产品图片URL" />
        </Form.Item>

        <Form.Item
          name="price"
          label="产品价格"
          rules={[
            { required: true, message: '请输入产品价格' },
            { type: 'number', min: 0, message: '价格必须大于等于0' }
          ]}
        >
          <InputNumber
            placeholder="请输入产品价格"
            min={0}
            step={0.01}
            precision={2}
            style={{ width: '100%' }}
            addonAfter="$"
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ProductForm;
