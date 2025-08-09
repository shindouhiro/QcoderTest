const Koa = require('koa');
const Router = require('koa-router');
const bodyParser = require('koa-bodyparser');
const productRoutes = require('./routes/products');

const app = new Koa();
const router = new Router();

app.use(bodyParser());

// Routes
router.use('/api/products', productRoutes.routes());

app.use(router.routes());
app.use(router.allowedMethods());

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});