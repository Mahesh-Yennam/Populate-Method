const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title: String,
  content: String,
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'   // 👈 populate reference
  }
});

module.exports = mongoose.model('Post', postSchema);
