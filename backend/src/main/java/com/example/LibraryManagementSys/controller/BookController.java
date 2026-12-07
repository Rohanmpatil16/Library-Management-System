package com.example.LibraryManagementSys.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import com.example.LibraryManagementSys.entity.Book;
import com.example.LibraryManagementSys.service.BookService;

import jakarta.validation.Valid;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/books")
public class BookController {

    @Autowired
    private BookService service;

    @PostMapping("/add")
    public Book addBook(@Valid@RequestBody Book book) {
        return service.addBook(book);
    }

    @GetMapping
    public List<Book> getAllBooks() {
        return service.getAllBooks();
    }

    @GetMapping("/{id}")
    public Book getBook(@PathVariable int id) {
        return service.getBook(id);
    }

    @PutMapping("/update")
    public Book updateBook(@Valid @RequestBody Book book) {
        return service.updateBook(book);
    }

    @DeleteMapping("/{id}")
    public String deleteBook(@PathVariable int id) {
        return service.deleteBook(id);
    }

    @GetMapping("/author/{author}")
    public List<Book> getByAuthor(@PathVariable String author) {
        return service.searchByAuthor(author);
    }

    @GetMapping("/category/{category}")
    public List<Book> getByCategory(@PathVariable String category) {
        return service.searchByCategory(category);
    }

    @GetMapping("/title/{title}")
    public List<Book> getByTitle(@PathVariable String title) {
        return service.searchByTitle(title);
    }
    
    @GetMapping("/page")
    public Page<Book> getBooks(
            @RequestParam int page,
            @RequestParam int size){

        return service.getBooks(page,size);
    }
    
    @GetMapping("/sort/{field}")
    public List<Book> sortBooks(@PathVariable String field){

        return service.sortBooks(field);
    }
}