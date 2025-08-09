const db = require('./database');

class Product {
  // 获取所有产品
  static async findAll() {
    try {
      const [rows] = await db.pool.query('SELECT * FROM products');
      return rows;
    } catch (err) {
      throw new Error('Error fetching products: ' + err.message);
    }
  }

  // 根据ID获取产品
  static async findById(id) {
    try {
      const [rows] = await db.pool.query('SELECT * FROM products WHERE id = ?', [id]);
      return rows[0];
    } catch (err) {
      throw new Error('Error fetching product: ' + err.message);
    }
  }

  // 创建产品
  static async create(product) {
    try {
      const { name, description, img, price } = product;
      const [result] = await db.pool.query(
        'INSERT INTO products (name, description, img, price) VALUES (?, ?, ?, ?)',
        [name, description, img, price]
      );
      return result.insertId;
    } catch (err) {
      throw new Error('Error creating product: ' + err.message);
    }
  }

  // 更新产品
  static async update(id, product) {
    try {
      const { name, description, img, price } = product;
      await db.pool.query(
        'UPDATE products SET name = ?, description = ?, img = ?, price = ? WHERE id = ?',
        [name, description, img, price, id]
      );
      return true;
    } catch (err) {
      throw new Error('Error updating product: ' + err.message);
    }
  }

  // 删除产品
  static async delete(id) {
    try {
      await db.pool.query('DELETE FROM products WHERE id = ?', [id]);
      return true;
    } catch (err) {
      throw new Error('Error deleting product: ' + err.message);
    }
  }
}

module.exports = Product;