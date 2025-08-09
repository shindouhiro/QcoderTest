const Router = require('koa-router');
const Product = require('../models/Product');

const router = new Router();

// 获取所有产品
router.get('/', async (ctx) => {
  try {
    const products = await Product.findAll();
    ctx.body = {
      success: true,
      data: products
    };
  } catch (err) {
    ctx.status = 500;
    ctx.body = {
      success: false,
      message: err.message
    };
  }
});

// 根据ID获取产品
router.get('/:id', async (ctx) => {
  try {
    const product = await Product.findById(ctx.params.id);
    if (!product) {
      ctx.status = 404;
      ctx.body = {
        success: false,
        message: 'Product not found'
      };
      return;
    }
    
    ctx.body = {
      success: true,
      data: product
    };
  } catch (err) {
    ctx.status = 500;
    ctx.body = {
      success: false,
      message: err.message
    };
  }
});

// 创建产品
router.post('/', async (ctx) => {
  try {
    const { name, description, img, price } = ctx.request.body;
    const productId = await Product.create({ name, description, img, price });
    
    ctx.status = 201;
    ctx.body = {
      success: true,
      data: { id: productId }
    };
  } catch (err) {
    ctx.status = 500;
    ctx.body = {
      success: false,
      message: err.message
    };
  }
});

// 更新产品
router.put('/:id', async (ctx) => {
  try {
    const { name, description, img, price } = ctx.request.body;
    const success = await Product.update(ctx.params.id, { name, description, img, price });
    
    if (!success) {
      ctx.status = 404;
      ctx.body = {
        success: false,
        message: 'Product not found'
      };
      return;
    }
    
    ctx.body = {
      success: true,
      message: 'Product updated successfully'
    };
  } catch (err) {
    ctx.status = 500;
    ctx.body = {
      success: false,
      message: err.message
    };
  }
});

// 删除产品
router.delete('/:id', async (ctx) => {
  try {
    const success = await Product.delete(ctx.params.id);
    
    if (!success) {
      ctx.status = 404;
      ctx.body = {
        success: false,
        message: 'Product not found'
      };
      return;
    }
    
    ctx.body = {
      success: true,
      message: 'Product deleted successfully'
    };
  } catch (err) {
    ctx.status = 500;
    ctx.body = {
      success: false,
      message: err.message
    };
  }
});

module.exports = router;