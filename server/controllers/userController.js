
import User from '../models/user.js';
import Post from '../models/post.js';

export const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        const posts = await Post.find({ userId: user._id }).sort({ createdAt: -1 });
        res.json({ user, posts });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
