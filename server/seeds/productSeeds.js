const db = require('../models/database');

const sampleProducts = [
  {
    name: 'iPhone 15 Pro',
    description: '最新的iPhone旗舰机型，搭载A17 Pro芯片，钛金属机身设计，专业级摄影系统',
    img: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&h=500&fit=crop',
    price: 999.99
  },
  {
    name: 'MacBook Air M2',
    description: '轻薄便携的笔记本电脑，搭载M2芯片，13.6英寸Liquid Retina显示屏',
    img: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500&h=500&fit=crop',
    price: 1199.99
  },
  {
    name: 'AirPods Pro',
    description: '主动降噪无线耳机，空间音频技术，防水防汗设计',
    img: 'https://images.unsplash.com/photo-1606220945770-b5bb6385d5c5?w=500&h=500&fit=crop',
    price: 249.99
  },
  {
    name: 'iPad Air',
    description: '轻薄平板电脑，M1芯片，10.9英寸Liquid Retina显示屏，支持Apple Pencil',
    img: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&h=500&fit=crop',
    price: 599.99
  },
  {
    name: 'Apple Watch Series 9',
    description: '智能手表，健康监测，运动追踪，Always-On Retina显示屏',
    img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
    price: 399.99
  },
  {
    name: 'iMac 24"',
    description: '一体式台式电脑，M1芯片，24英寸4.5K Retina显示屏，多种颜色选择',
    img: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&h=500&fit=crop',
    price: 1299.99
  },
  {
    name: 'HomePod mini',
    description: '智能音箱，S5芯片，360度音频，支持Siri语音助手',
    img: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=500&h=500&fit=crop',
    price: 99.99
  },
  {
    name: 'Magic Keyboard',
    description: '无线键盘，剪刀式按键，内置电池，支持多种设备连接',
    img: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500&h=500&fit=crop',
    price: 99.99
  }
];

const run = async () => {
  try {
    console.log('开始创建产品数据...');
    
    // 清空现有数据（可选）
    await db.pool.query('DELETE FROM products');
    console.log('已清空现有产品数据');
    
    // 插入示例产品数据
    for (const product of sampleProducts) {
      const { name, description, img, price } = product;
      await db.pool.query(
        'INSERT INTO products (name, description, img, price) VALUES (?, ?, ?, ?)',
        [name, description, img, price]
      );
      console.log(`已创建产品: ${name}`);
    }
    
    // 验证插入的数据
    const [rows] = await db.pool.query('SELECT COUNT(*) as count FROM products');
    console.log(`成功创建 ${rows[0].count} 个产品`);
    
  } catch (error) {
    console.error('创建产品数据时发生错误:', error);
    throw error;
  }
};

module.exports = { run };
