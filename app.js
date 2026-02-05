const express = require('express');
const mongoose = require('mongoose');

const User = require('./models/User');
const Post = require('./models/Post');

const app = express();

mongoose.connect('mongodb://127.0.0.1:27017/populateCRUD')
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.log("MongoDB Connection Error: ", err));

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.get('/users', async (req, res) => {
  const users = await User.find();
  res.render('users', { users });
});

app.get('/users/new', (req, res) => {
  res.render('addUser');
});

app.post('/users', async (req, res) => {
  await User.create({ username: req.body.username });
  res.redirect('/users');
});

app.get('/posts', async (req, res) => {
  const posts = await Post.find()
    .populate('author', 'username'); // 👈 populate used here

  res.render('posts', { posts });
});

app.get('/posts/new', async (req, res) => {
  const users = await User.find();
  res.render('addPost', { users });
});

app.post('/posts', async (req, res) => {
  const { title, content, author } = req.body;

  await Post.create({
    title,
    content,
    author
  });

  res.redirect('/posts');
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
