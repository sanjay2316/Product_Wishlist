import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bodyParser from 'body-parser';
import path from 'path';
import { fileURLToPath } from 'url';
import Product from './models/Product.js'; // ✅ Import Product model

const app = express();
app.use(cors());
app.use(bodyParser.json());

// static setup
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB connect
mongoose.connect('mongodb://127.0.0.1:27017/pw', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB connected to pw'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Routes
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const { name, price, link } = req.body;
    const product = new Product({ name, price, link });
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add product' });
  }
});

// start server
app.listen(3000, () => console.log('🚀 Server running at http://localhost:3000'));
