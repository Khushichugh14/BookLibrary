import Book from "../models/bookModel.js";
import { sendBookAddedEmail } from "../utils/emailService.js";

export const addBook = async (req, res) => {
  try {
    const { title, author, image, subtitle, link, review, status, genre } =
      req.body;

    // assuming you have req.user from auth middleware
    const userId = req.user._id;
    const userEmail = req.user.email;

    // 1. Save book
    const book = await Book.create({
      title,
      author,
      image,
      subtitle,
      link,
      review,
      status,
      genre,
      user: userId,
    });

    // 2. Send "book added" email
    sendBookAddedEmail(userEmail, book.title).catch((err) => {
      console.error("Error sending book-added email:", err);
    });

    // 3. Response to frontend
    res.status(201).json({
      success: true,
      message: "Book added successfully",
      book,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
