const db = require('../models/database');
const productSeeds = require('./productSeeds');

const runSeeds = async () => {
  try {
    console.log('开始执行数据库seeds...');
    
    // 确保数据库表存在
    await db.createProductsTable();
    
    // 执行产品seeds
    await productSeeds.run();
    
    console.log('所有seeds执行完成！');
    process.exit(0);
  } catch (error) {
    console.error('执行seeds时发生错误:', error);
    process.exit(1);
  }
};

// 如果直接运行此文件，则执行seeds
if (require.main === module) {
  runSeeds();
}

module.exports = { runSeeds };
