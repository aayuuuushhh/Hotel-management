const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: {
      type: String,
      enum: ['Deluxe', 'Executive', 'Suite', 'Presidential'],
      required: true,
    },
    shortDescription: { type: String, required: true, maxlength: 200 },
    description: { type: String, required: true },
    pricePerNight: { type: Number, required: true, min: 0 },
    maxGuests: { type: Number, required: true, min: 1 },
    sizeSqm: { type: Number, required: true },
    bedType: { type: String, required: true },
    view: { type: String, required: true },
    amenities: [{ type: String }],
    images: [{ type: String }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

roomSchema.index({ category: 1, isActive: 1 });

module.exports = mongoose.model('Room', roomSchema);
