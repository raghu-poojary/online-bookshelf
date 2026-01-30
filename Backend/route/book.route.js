import express from "express";
import { bookDetails, buyBooks, deleteBook, getBook, updateBook, uploadBook } from "../controller/book.controller.js";
import userMiddleware from "../middlewares/user.mid.js";

const router = express.Router();

router.get("/", getBook);
router.post("/upload",userMiddleware, uploadBook);
router.put("/update/:bookId",userMiddleware, updateBook);
router.delete("/delete/:bookId",userMiddleware, deleteBook)
router.get("/:bookId", bookDetails);
router.post("/buy/:bookId",userMiddleware, buyBooks);

export default router;