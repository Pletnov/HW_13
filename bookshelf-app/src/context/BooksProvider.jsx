import { START_BOOKS, BOOK_STATUSES } from "../data/books";
import { BooksContext } from "./BooksContext";
import { useLocalStorage } from "../hooks/useLocalStorage";

export function BooksProvider({ children }) {
    const [books, setBooks] = useLocalStorage("books", START_BOOKS);

    function addBook(data) {
        setBooks((prev) => [...prev, { ...data, id: prev.length === 0 ? 1 : Math.max(...prev.map((b) => b.id)) + 1 }]);
    }

    function deleteBook(id) {
        setBooks((prev) => prev.filter((b) => b.id !== id));
    }

    function changeStatus(id, status) {
        setBooks((prev) => prev.map((book) => book.id === id ? { ...book, status: status } : book));
    }

    function changeRate(id, rate) {
        setBooks((prev) => prev.map((book) => book.id === id ? { ...book, rate: rate } : book));
    }

    function deleteBooks() {
        setBooks([]);
    }

    const countBooks = books.length;

    const value = {
        books,
        countBooks,
        addBook,
        deleteBook,
        changeStatus,
        changeRate,
        deleteBooks
    }
    return <BooksContext value={value}>{children}</BooksContext>
}