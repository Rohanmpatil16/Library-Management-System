import React, { useState, useEffect } from 'react';
import { getAllBooks, addBook, deleteBook, searchByTitle } from './api';
import './App.css';

function App() {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: '',
    price: '',
    quantity: 1
  });
  const [errorMsg, setErrorMsg] = useState('');

  // Fetch all books on component mount
  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await getAllBooks();
      setBooks(res.data);
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to connect to Spring Boot Backend.');
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      await addBook({
        ...formData,
        price: parseFloat(formData.price),
        quantity: parseInt(formData.quantity)
      });
      setFormData({ title: '', author: '', category: '', price: '', quantity: 1 });
      fetchBooks(); // Refresh table
    } catch (err) {
      setErrorMsg(err.response?.data || 'Failed to add book.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await deleteBook(id);
        fetchBooks();
      } catch (err) {
        alert('Failed to delete book');
      }
    }
  };

  const handleSearch = async (e) => {
    const query = e.target.value;
    setSearchTerm(query);
    if (query.trim() === '') {
      fetchBooks();
    } else {
      try {
        const res = await searchByTitle(query);
        setBooks(res.data);
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>📚 Library Management Dashboard</h1>
      </header>

      {errorMsg && <div className="error-banner">{errorMsg}</div>}

      <div className="main-grid">
        {/* Left Column: Form */}
        <div className="card">
          <h2>Add New Book</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Title</label>
              <input name="title" value={formData.title} onChange={handleInputChange} required />
            </div>
            <div className="form-group">
              <label>Author</label>
              <input name="author" value={formData.author} onChange={handleInputChange} required />
            </div>
            <div className="form-group">
              <label>Category</label>
              <input name="category" value={formData.category} onChange={handleInputChange} required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Price (₹)</label>
                <input type="number" step="0.01" name="price" value={formData.price} onChange={handleInputChange} required />
              </div>
              <div className="form-group">
                <label>Quantity</label>
                <input type="number" min="1" name="quantity" value={formData.quantity} onChange={handleInputChange} required />
              </div>
            </div>
            <button type="submit" className="btn-primary">Add Book</button>
          </form>
        </div>

        {/* Right Column: Table & Search */}
        <div className="card">
          <div className="table-header">
            <h2>Book Catalog ({books.length})</h2>
            <input
              type="text"
              placeholder="Search by title..."
              value={searchTerm}
              onChange={handleSearch}
              className="search-input"
            />
          </div>

          <table className="book-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {books.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center' }}>No books found.</td>
                </tr>
              ) : (
                books.map((b) => (
                  <tr key={b.id}>
                    <td>{b.id}</td>
                    <td><strong>{b.title}</strong></td>
                    <td>{b.author}</td>
                    <td><span className="badge">{b.category}</span></td>
                    <td>₹{b.price}</td>
                    <td>{b.quantity}</td>
                    <td>
                      <button onClick={() => handleDelete(b.id)} className="btn-delete">Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;
