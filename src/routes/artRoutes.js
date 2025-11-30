import express from "express";
import {
  createArt,
  getAllArts,
  getArtById,
  updateArt,
  deleteArt,
} from "../controllers/artController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";
import { uploadCloudinary } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post("/", authenticateToken, uploadCloudinary("imageUrl"), createArt);
router.get("/", getAllArts);
router.get("/:id", getArtById);
router.put("/:id", authenticateToken, updateArt);
router.delete("/:id", authenticateToken, deleteArt);

export default router;
