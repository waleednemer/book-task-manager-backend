const Book = require('../models/bookModel');

// إضافة كتاب
exports.addBook = async (req, res) => {
  try {
    const { title, author, description, publishedDate, status } = req.body;
    if (!title || !author || title.trim() === '' || author.trim() === '') {
      return res.status(400).json({ message: "Title and Author are required" });
    }

    const newBook = await Book.create({
      title: title.trim(),
      author: author.trim(),
      description: description || '',
      publishedDate: publishedDate ? new Date(publishedDate) : undefined,
      status: status || 'available'
    });

    res.status(201).json(newBook);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// عرض كل الكتب
exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// تعديل كتاب
exports.updateBook = async (req, res) => {
  try {
    const { title, author, description, publishedDate, status } = req.body;

    const updateData = {};
    if (title !== undefined) updateData.title = title.trim();
    if (author !== undefined) updateData.author = author.trim();
    if (description !== undefined) updateData.description = description.trim();
    if (publishedDate !== undefined) updateData.publishedDate = new Date(publishedDate);
    if (status !== undefined) updateData.status = status;

    const book = await Book.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });
    if (!book) return res.status(404).json({ message: 'Book not found' });

    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// حذف كتاب
exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
