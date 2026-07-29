import axios from 'axios';

// Spring Boot API base URL
const API_BASE_URL = 'http://localhost:8080/books';

export const getAllBooks = () => axios.get(API_BASE_URL);

export const addBook = (bookData) => axios.post(`${API_BASE_URL}/add`, bookData);

export const updateBook = (bookData) => axios.put(`${API_BASE_URL}/update`, bookData);

export const deleteBook = (id) => axios.delete(`${API_BASE_URL}/${id}`);

export const searchByTitle = (title) => axios.get(`${API_BASE_URL}/title/${title}`);

export const searchByCategory = (category) => axios.get(`${API_BASE_URL}/category/${category}`);

export const searchByAuthor = (author) => axios.get(`${API_BASE_URL}/author/${author}`);
