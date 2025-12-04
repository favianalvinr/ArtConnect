import User from "../model/user.js";
import Art from "../model/Art.js";

export const getUserProfile = async (req, res) => {
    const { userId } = req.params;
    try {
        const user = await User.findByPk(userId, {
            attributes: ["id", "name", "email", "avatar", "bio", "createdAt"],
            include: [{ model: Art, as: "arts", attributes: ['id', 'title', 'description', 'imageUrl', 'createdAt'] }],
        });
        if (!user) {
            return res.status(404).json({ message: "User tidak ditemukan" });
        }
        res.status(200).json(user);
    } catch (error) {
            console.error('Error fetching user profile:', error);
            res.status(500).json({ 
            message: "Gagal mengambil profil pengguna lain.", 
            errorDetail: error.message 
        });
    }
};