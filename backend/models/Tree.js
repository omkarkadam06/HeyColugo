const mongoose = require('mongoose');

const StageSchema = new mongoose.Schema({
  img: { type: String, default: null },   // Stores Base64 string or image URL
  label: { type: String, default: "" }
});

const TreeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  logo: { type: String, default: null },  // Stores Base64 string or image URL
  subtitle: { type: String, default: "" },
  stages: [StageSchema]                    // Array of 10 stages
}, { timestamps: true });

module.exports = mongoose.model('Tree', TreeSchema);