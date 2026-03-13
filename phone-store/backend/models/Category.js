const mongoose = require("mongoose");
const categorySchema = new mongoose.Schema({
  tenDM: { type: String, required: true },
  trangThai: { type: Boolean, default: true },
});
module.exports = mongoose.model("Category", categorySchema);
