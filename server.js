const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const { addBook, getBooks, updateBook, deleteBook } = require('./controllers/bookController');

const app = express();

// اتصال قاعدة البيانات
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes مباشرة بدون Router منفصل
app.get('/api/books', getBooks);
app.post('/api/books', addBook);
app.put('/api/books/:id', updateBook);
app.delete('/api/books/:id', deleteBook);

// رسالة عند فتح المتصفح
app.get('/', (req, res) => {
  res.send('<h1>Book Library API يعمل بنجاح!</h1>');
});

// تشغيل السيرفر
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
