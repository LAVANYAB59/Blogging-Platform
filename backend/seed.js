const mongoose = require('mongoose');
const Blog = require('./models/blog'); // Adjust path as needed
const blogs = require('./data/blogs'); // Your static blog array

mongoose.connect('mongodb://localhost:27017/blogs', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const seedDB = async () => {
  await Blog.deleteMany({});
  await Blog.insertMany(blogs.map(blog => ({
    ...blog,
    likes: 0,
    comments: [],
  })));
  console.log('Database seeded!');
  mongoose.connection.close();
};

seedDB();
