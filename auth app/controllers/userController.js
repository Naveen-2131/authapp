const User = require('../models/User');

// @desc    Get user data
// @route   GET /api/users/profile
// @access  Private
const getProfile = async (req, res) => {
    // req.user is set by authMiddleware
    res.status(200).json(req.user);
};

// @desc    Update user profile (Example - basic update)
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        user.username = req.body.username || user.username;
        user.email = req.body.email || user.email;

        if (req.body.password) {
            user.password = req.body.password;
        }

        const updatedUser = await user.save();

        res.json({
            _id: updatedUser._id,
            username: updatedUser.username,
            email: updatedUser.email,
        });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
}

module.exports = {
    getProfile,
    updateProfile
};
