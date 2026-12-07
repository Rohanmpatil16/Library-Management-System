package com.example.LibraryManagementSys.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

	@ExceptionHandler(ResourseNotFound.class)
	public ResponseEntity<String> handleException(ResourseNotFound ex)
	{
		 return new ResponseEntity<>(ex.getMessage(), HttpStatus.NOT_FOUND);
	}
}
