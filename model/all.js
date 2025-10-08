const mongoose = require('mongoose');

// ✅ Define schema correctly
const allSchema = new mongoose.Schema({
  name: String,
  age: Number
});

// ✅ Create model from schema
const AllModel = mongoose.model('All', allSchema);

// ✅ Export the model
module.exports = AllModel;
