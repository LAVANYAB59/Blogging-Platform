const mongoose = require("mongoose");
const PostSchema = new mongoose.Schema({
  title: String,
  content: String,
  image: String,
  published: Boolean,
  likes: { type: Number, default: 0 },
  comments: [
    {
      text: String,
      _id: { type: mongoose.Schema.Types.ObjectId, auto: true }
    }
  ]
});


module.exports = mongoose.model("Post", PostSchema);
