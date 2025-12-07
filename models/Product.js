import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  name: String,
  price: Number,
  link: String
});

const Product = mongoose.model('Product', ProductSchema);
export default Product;  // ✅ ES module export
