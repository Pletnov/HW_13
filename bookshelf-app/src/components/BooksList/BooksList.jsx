import { Link } from "react-router";
import { useBooks } from "../../hooks/useBooks";
import BookItem from "../BookItem/BooksItem";
import { BOOK_STATUSES } from "../../data/books";
import { useState } from "react";

function BooksList() {
    const { countBooks, books, deleteBooks } = useBooks();
    const [statusFilter, setStatusFilter] = useState('all');
    const [authorFilter, setAuthorFilter] = useState('');

    const filteredBooks = books.filter((book) => {
        const matchesStatus = statusFilter === 'all' || book.status === statusFilter;
        const matchesAuthor = book.author.toLowerCase().includes(authorFilter.toLowerCase());
        return matchesStatus && matchesAuthor;
    });

    function handleDeleteBooks() {
        if (window.confirm(`Видалити всі книги?`)) {
            deleteBooks();
        }
    }

    if (countBooks === 0) {
        return (
            <>
                <div className="notification">
                    Книг поки що немає...
                </div>
                <div className="box">
                    <div className="hero-body">
                        <p className="title">Книги</p>
                        <Link to="/add" className="button is-light">
                            Додати книгу
                        </Link>
                    </div>
                </div>
            </>
        );
    }

    return (
        <div className="box p-0">
            <div className="column">
                <div className="box">
                    <div className="field mt-4">
                        <label className="label">Фільтрація по статусу</label>
                        <div className="select">
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="all">Всі</option>
                                {Object.entries(BOOK_STATUSES).map(([value, label]) => (
                                    <option key={value} value={value}>
                                        {label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div className="field">
                        <label className="label" htmlFor="author">
                            Фільтрація за автором
                        </label>
                        <input
                            id="author"
                            type="text"
                            className="input"
                            placeholder="Наприклад, Тарас"
                            value={authorFilter}
                            onChange={(e) => setAuthorFilter(e.target.value)}
                        />
                    </div>

                    <p className="mb-3">
                        Знайдено: {filteredBooks.length}
                    </p>
                    <button
                        className="button is-danger"
                        onClick={handleDeleteBooks}
                    >
                        Видалити всі книги
                    </button>
                </div>
            </div>
            {filteredBooks.length === 0 ? (
                <div className="notification">
                    Книг за заданими параметрами немає...
                </div>
            ) : (
                filteredBooks.map((item) => (
                    <BookItem key={item.id} item={item} />
                ))
            )}
        </div>
    );
}

export default BooksList;