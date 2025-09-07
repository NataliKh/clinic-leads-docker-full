import mongoose from 'mongoose';

const LeadSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true },
  phone:    { type: String, required: true, trim: true },
  problem:  { type: String, default: '', trim: true, maxlength: 2000 }
}, { timestamps: true });

export default mongoose.model('Lead', LeadSchema);
