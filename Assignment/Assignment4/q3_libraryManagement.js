"use strict";

// ============================================================
// Q3 – Library Management System (Classes + Objects)
// Run: node q3_libraryManagement.js            -> demo with ISBN 978-0-13-110362-7
//      node q3_libraryManagement.js 978-0-596-51774-8   -> user types an ISBN
// ============================================================

class Book {
  constructor(title, author, isbn) {
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.isIssued = false; // every new book starts as available
  }

  // Marks the book as issued. Fails if someone already has it.
  issueBook() {
    if (this.isIssued) {
      return `"${this.title}" is already issued.`;
    }
    this.isIssued = true;
    return `"${this.title}" has been issued successfully.`;
  }

  // Marks the book as returned. Fails if it was never issued.
  returnBook() {
    if (!this.isIssued) {
      return `"${this.title}" was not issued, so it cannot be returned.`;
    }
    this.isIssued = false;
    return `"${this.title}" has been returned. Thank you!`;
  }
}

// ---- Array of book objects ----
const library = [
  new Book("The C Programming Language", "Brian Kernighan & Dennis Ritchie", "978-0-13-110362-7"),
  new Book("JavaScript: The Good Parts", "Douglas Crockford", "978-0-596-51774-8"),
  new Book("Clean Code", "Robert C. Martin", "978-0-13-235088-4"),
  new Book("You Don't Know JS", "Kyle Simpson", "978-1-491-92446-4"),
  new Book("Eloquent JavaScript", "Marijn Haverbeke", "978-1-59327-950-9")
];

// Prints all books that are NOT issued.
function displayAvailableBooks() {
  const availableBooks = library.filter((book) => !book.isIssued);
  console.log(`Available books (${availableBooks.length}/${library.length}):`);
  if (availableBooks.length === 0) {
    console.log("  (no books available right now)");
  }
  availableBooks.forEach((book) => {
    console.log(`  - ${book.title} by ${book.author} [ISBN: ${book.isbn}]`);
  });
}

// Searches by ISBN and issues the book. Dashes and spaces in the input are ignored,
// so "9780131103627" and "978-0-13-110362-7" both work.
function issueBookByIsbn(searchedIsbn) {
  const normalise = (text) => String(text).replace(/[-\s]/g, "");
  const foundBook = library.find((book) => normalise(book.isbn) === normalise(searchedIsbn));

  if (!foundBook) {
    return `No book found with ISBN "${searchedIsbn}".`;
  }
  return foundBook.issueBook();
}

console.log("===== Q3: Library Management System =====\n");

console.log("--- Initial state ---");
displayAvailableBooks();

// The ISBN comes from the command line if given, otherwise a default for the demo.
const isbnFromUser = process.argv[2] || "978-0-13-110362-7";

console.log(`\n--- User searches ISBN: ${isbnFromUser} ---`);
console.log(issueBookByIsbn(isbnFromUser));

console.log("\n--- After issuing ---");
displayAvailableBooks();

console.log("\n--- Edge cases ---");
console.log(issueBookByIsbn(isbnFromUser));   // already issued
console.log(issueBookByIsbn("000-0-00-000000-0")); // not found
console.log(library[2].returnBook());        // never issued

console.log("\n--- Return the book ---");
const issuedBook = library.find((book) => book.isIssued);
if (issuedBook) {
  console.log(issuedBook.returnBook());
}
displayAvailableBooks();
