# 📚 Library Management System

A full-stack **Library Management Web Application** built using **Spring Boot 3**, **React (Vite)**, and **MySQL**. This application allows users to manage a catalog of books with full CRUD functionality, real-time search, field validation, and global exception handling.

---

## 🚀 Features

* **📖 Book Management (CRUD):** Add, view, search, and delete books easily.
* **🔍 Search & Filter:** Real-time search by book title, author, or category.
* **📄 Pagination & Sorting:** API endpoints for paginated responses (`Pageable`) and sorting by any field.
* **🛡️ Data Validation:** Strict input checks (e.g. title not blank, price $\ge$ 0, quantity $\ge$ 1) using Jakarta Validation annotations.
* **⚠️ Global Exception Handling:** Custom exception handling (`@RestControllerAdvice`) with structured HTTP error responses.
* **🎨 Modern Responsive UI:** Clean white-theme UI built with React + Vite and modern CSS.

---

## 🛠️ Tech Stack

### **Backend**
* **Language:** Java 21
* **Framework:** Spring Boot 3.2.5
* **REST API:** Spring Web (`@RestController`)
* **Database:** MySQL 8.x
* **ORM:** Spring Data JPA / Hibernate
* **Security:** Spring Security (PermitAll configured for REST testing)
* **Build Tool:** Maven

### **Frontend**
* **Framework:** React 18 (Vite)
* **HTTP Client:** Axios
* **Styling:** CSS3 (CSS Variables, Flexbox, CSS Grid)

---

## 📁 Project Structure

```text
LibraryManagementSys/
 ├── src/                               # Spring Boot Backend Source Code
 │    ├── main/
 │    │    ├── java/com/example/LibraryManagementSys/
 │    │    │    ├── config/             # Spring Security Configuration
 │    │    │    ├── controller/         # REST API Controllers (@CrossOrigin, @RequestMapping)
 │    │    │    ├── entity/             # JPA Entities (Book.java)
 │    │    │    ├── exception/          # Global Exception Handlers & Custom Exceptions
 │    │    │    ├── repository/         # Spring Data JPA Repository Interface
 │    │    │    └── service/            # Business Logic Layer
 │    │    └── resources/
 │    │         └── application.properties # DB Credentials & Hibernate config
 ├── frontend/                          # React Vite Frontend Application
 │    ├── src/
 │    │    ├── api.js                   # Axios API service
 │    │    ├── App.jsx                  # Main Dashboard UI Component
 │    │    ├── App.css                  # UI Styles
 │    │    └── main.jsx                 # React Entry Point
 │    ├── index.html
 │    └── package.json
 ├── pom.xml                            # Maven Dependencies
 └── README.md                          # Project Documentation
```

---

## ⚙️ Prerequisites & Setup

### **1. Prerequisites**
Make sure you have the following installed:
* **Java Development Kit (JDK 21+)**
* **Node.js (v18+) & npm**
* **MySQL Database Server (v8.0+)**

---

### **2. Database Configuration**

Create a database named `library` in MySQL:
```sql
CREATE DATABASE library;
```

Update database credentials in `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/library
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

---

### **3. Running the Backend (Spring Boot)**

In your terminal at the project root directory:
```bash
# Using Maven Wrapper (Windows)
.\mvnw.cmd spring-boot:run

# Using Maven Wrapper (Linux/Mac)
./mvnw spring-boot:run
```
The backend server will start at `http://localhost:8080`.

---

### **4. Running the Frontend (React)**

Open a new terminal window, navigate to the `frontend` folder, and start the development server:
```bash
cd frontend
npm install
npm run dev
```
The React frontend application will run at `http://localhost:5173`.

---

## 📡 REST API Endpoints

| HTTP Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/books/add` | Add a new book |
| `GET` | `/books` | Retrieve all books |
| `GET` | `/books/{id}` | Get book by ID |
| `PUT` | `/books/update` | Update existing book |
| `DELETE` | `/books/{id}` | Delete book by ID |
| `GET` | `/books/title/{title}` | Search books by title keyword |
| `GET` | `/books/author/{author}` | Search books by author name |
| `GET` | `/books/category/{category}` | Search books by category |
| `GET` | `/books/page?page=0&size=5` | Get paginated list of books |
| `GET` | `/books/sort/{field}` | Get books sorted by field (`price`, `title`, etc.) |

---

## 📝 Example JSON Request Body (`POST /books/add`)

```json
{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "category": "Software Engineering",
  "price": 799.00,
  "quantity": 5
}
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page or submit a Pull Request.

---

## 📜 License

This project is licensed under the MIT License.
