import multer from "multer";
import path from "path";

// konfigurasi penyimpanan file
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9);

    cb(
      null,
      uniqueName +
        path.extname(file.originalname)
    );
  },
});

// filter file gambar
const fileFilter = (req, file, cb) => {
  const allowedTypes =
    /jpg|jpeg|png|webp/;

  const extname = allowedTypes.test(
    path
      .extname(file.originalname)
      .toLowerCase()
  );

  const mimetype = allowedTypes.test(
    file.mimetype
  );

  if (extname && mimetype) {
    return cb(null, true);
  }

  cb(
    new Error(
      "Hanya file gambar yang diperbolehkan"
    )
  );
};

const upload = multer({
  storage,
  fileFilter,
});

export default upload;
export const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "File tidak ditemukan",
      });
    }

    return res.status(200).json({
      message: "Upload berhasil",
      filename: req.file.filename,
      path: `/uploads/${req.file.filename}`,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};