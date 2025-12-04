import { Model } from "sequelize";
import Art from "../model/Art.js";
import User from "../model/user.js";

// Create a new art piece
export const createArt = async (req, res) => {
  const { title, description, imageUrl } = req.body;
  const userId = req.userId;

  try {
    const newArt = await Art.create({
      userId,
      title,
      description,
      imageUrl,
    });
    res.status(201).json({ message: "karya berhasil diunggah", art: newArt });
  } catch (error) {
    res
      .status(500)
      .json({ message: "gagal mengunggah karya", errorDetail: error.message });
  }
};

// Get all art pieces
export const getAllArts = async (req, res) => {
  try {
    const arts = await Art.findAll({
      include: [{ model: User, as: "user", attributes: ["id", "name", "email"] }],
    });
    res.status(200).json(arts);
  } catch (error) {
    res.status(500).json({
      message: "gagal mengambil data karya",
      errorDetail: error.message,
    });
  }
};

// Get a single art piece by ID
export const getArtById = async (req, res) => {
  const artId = req.params.id;
  try {
    const art = await Art.findByPk(artId, {
      include: [{ model: User, as: 'user',attributes: ["id", "name", "email"] }],
    });
    if (!art) {
      return res.status(404).json({ message: "karya tidak ditemukan" });
    }
    res.status(200).json(art);
  } catch (error) {
    res.status(500).json({
      message: "gagal mengambil data karya",
      errorDetail: error.message,
    });
  }
};

// Update an art piece by ID
export const updateArt = async (req, res) => {
  const { id } = req.params;
  const userId = req.userId;

  try {
    const art = await Art.findByPk(id);
    if (!art) {
      return res.status(404).json({ message: "karya tidak ditemukan" });
    }

    if (art.userId !== userId) {
      return res
        .status(403)
        .json({ message: "hanya pemilik yang bisa menguabah karya" });
    }

    const updatedAt = await art.update(req.body);
    res
      .status(200)
      .json({ message: "karya berhasil diperbarui", art: updatedAt });
  } catch (error) {
    res
      .status(500)
      .json({ message: "gagal memperbarui karya", errorDetail: error.message });
  }
};

// Delete an art piece by ID
export const deleteArt = async (req, res) => {
  const { id } = req.params;
  const userId = req.userId;

  try {
    const art = await Art.findByPk(id);
    if (!art) {
      return res.status(404).json({ message: "karya tidak ditemukan" });
    }
    if (art.userId !== userId) {
      return res
        .status(403)
        .json({ message: "hanya pemilik yang bisa menghapus karya" });
    }

    await art.destroy();
    res.status(200).json({ message: "karya berhasil dihapus" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "gagal menghapus karya", errorDetail: error.message });
  }
};
