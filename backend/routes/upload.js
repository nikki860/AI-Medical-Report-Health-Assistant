import express from "express";
import multer from "multer";
import { uploadReport } from "../controllers/uploadController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("file"), uploadReport);
export default router;
