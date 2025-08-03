
import Post from '../models/post.js';

export const createPost = async (req, res) => {
  try {
    const post = new Post({
      text: req.body.text,
      userId: req.user.id,
      media: req.file ? `/uploads/${req.file.filename}` : "",
      mediaType: req.file ? req.file.mimetype : ""
    });
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate('userId', 'name profilePic').sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
