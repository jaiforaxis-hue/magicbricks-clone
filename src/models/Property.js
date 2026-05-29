import mongoose from 'mongoose';

const PropertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: String, required: true },
  priceValue: { type: Number, default: 0 }, // Numerical value for filtering
  location: { type: String, required: true },
  city: { type: String, required: true },
  propertyType: { type: String, enum: ['Apartment', 'Villa', 'Plot', 'Farm Plots', 'Commercial'], required: true },
  beds: { type: Number, default: 0 },
  baths: { type: Number, default: 0 },
  area: { type: String },
  image: { type: String },
  images: [{ type: String }],
  isNewProperty: { type: Boolean, default: false },
  agent: { type: String },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  description: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Property || mongoose.model('Property', PropertySchema);
