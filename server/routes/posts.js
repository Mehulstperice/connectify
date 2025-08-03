import express from 'express';
import multer from 'multer';
import Post from '../models/post.js';

const router = express.Router();

// File storage config (uploads/)
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});

const upload = multer({ storage });

// 🔽 Create post with optional file
router.post('/', upload.single('file'), async (req, res) => {
  try {
    const { text } = req.body;
    const fileUrl = req.file ? req.file.filename : null;

    if (!req.session?.userId) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    const post = new Post({
      user: req.session.userId,
      text,
      file: fileUrl
    });

    await post.save();
    res.status(201).json({ success: true });
  } catch (error) {
    console.error("❌ Post creation failed:", error.message);
    res.status(500).json({ message: 'Error creating post' });
  }
});

// 🔽 Get all posts
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('user', 'username email') // include name/email only
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (err) {
    console.error("❌ Error fetching posts:", err.message);
    res.status(500).json({ message: 'Server error while fetching posts' });
  }
});

export default router;
