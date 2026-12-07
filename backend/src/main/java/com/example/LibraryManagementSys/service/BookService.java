package com.example.LibraryManagementSys.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.example.LibraryManagementSys.entity.Book;
import com.example.LibraryManagementSys.exception.ResourseNotFound;
import com.example.LibraryManagementSys.repository.BookRepository;

@Service
public class BookService {

    @Autowired
    private BookRepository repo;

    public Book addBook(Book book) {
        return repo.save(book);
    }

    public List<Book> getAllBooks() {
        return repo.findAll();
    }

    public Book getBook(int id) {
        return repo.findById(id).orElseThrow(()->new ResourseNotFound("Book not found with id " + id));
    }

    public Book updateBook(Book book) {
        return repo.save(book);
    }

    public String deleteBook(int id) {
        repo.deleteById(id);
        return "Book Deleted Successfully";
    }

    public List<Book> searchByAuthor(String author) {
        return repo.findByAuthor(author);
    }

    public List<Book> searchByCategory(String category) {
        return repo.findByCategory(category);
    }

    public List<Book> searchByTitle(String title) {
        return repo.findByTitleContaining(title);
    }
    
    public Page<Book> getBooks(int page,int size){

        Pageable pageable = PageRequest.of(page,size);

        return repo.findAll(pageable);
    }
    public List<Book> sortBooks(String field){

        return repo.findAll(Sort.by(field));
    }
}