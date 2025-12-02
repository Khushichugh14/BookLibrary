import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    image: { type: String, required: true },          // cover url
    title: { type: String, required: true },
    subtitle: { type: String },

    author: { type: String, required: true },
    genre: { type: String, required: true },

    publishedYear: {
      type: Number,
      required: true,
      min: 0, // simple validation
    },

    status: {
      type: String,
      enum: ["Reading", "Completed", "Wishlist"],
      default: "Reading",
      required: true,
    },

    link: { type: String, required: true },           // buy/read link
    review: { type: String },

    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // owner of the book in library
  },
  { timestamps: true }
);

const Book = mongoose.models.Book || mongoose.model("Book", bookSchema);

export default Book;
