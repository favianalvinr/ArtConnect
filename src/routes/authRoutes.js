import express from "express";
import { register, login, logout, getMyprofile} from "../controllers/AuthController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

// NOTE: jangan buat `app` di file route — gunakan `router` dan pasang CORS di `app.js` utama.
const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

router.get("/me", authenticateToken, getMyprofile);
router.get("/verify", authenticateToken, (req, res) => {
  res.status(200).json({ message: "Token valid", userId: req.userId });
});

export default router;
