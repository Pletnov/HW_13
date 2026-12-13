import { useBooks } from "../hooks/useBooks";
import { useParams, useNavigate, Link } from "react-router";
import { BOOK_STATUSES } from "../data/books";
import format_status from "../utils/format_status";
import color_status from "../utils/color_status";
import format_rate from "../utils/format_rate";

function BookPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { deleteBook, changeStatus, books, changeRate } = useBooks();
    const item = books.find((b) => b.id === Number(id));
    if (!item) {
        return (
            <div className="notification is-danger">
                Книгу не знайдено
            </div>
        );
    }

    function handleDelete() {
        if (window.confirm(`Видалити «${item.title}»?`)) {
            deleteBook(item.id);
            navigate('/books');
        }
    }

    function handleChangeStatus(status) {
        if (window.confirm(`Змінити статус книги «${item.title}»?`)) {
            changeStatus(item.id, status);
        }
    }
    function handleChangeRate(rate) {
        if (rate === "") {
            changeRate(item.id, null);
            return;
        }
    
        const value = Number(rate);
    
        if (value < 1 || value > 5 || !Number.isFinite(value)) {
            return;
        }
    
        changeRate(item.id, value);
    }

    return (
        <div className="box">
            <div className="is-flex is-justify-content-space-between is-align-items-center">
                <div>
                    <p className="title is-4">{item.title}</p>

                    <p className="mt-2">
                        <span className="tag is-light mr-2">{item.author}</span>
                        <span className="tag is-light mr-2">{item.genre}</span>
                        <span className="tag is-light mr-2">{item.pages} стор.</span>
                    </p>
                    <p className="mt-3">
                        Рейтинг:
                        <span className="tag ml-2">
                            {format_rate(item.rate)}
                        </span>
                    </p>
                    <p className="mt-3">
                        Статус:
                        <span className={`tag ml-2 ${color_status(item.status)}`}>
                            {format_status(item.status)}
                        </span>
                    </p>
                    <div className="field mt-4">
                        <label className="label">Змінити статус</label>
                        <div className="select">
                            <select
                                value={item.status}
                                onChange={(e) => handleChangeStatus(e.target.value)}
                            >
                                {Object.entries(BOOK_STATUSES).map(([value, label]) => (
                                    <option key={value} value={value}>
                                        {label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div className="field">
                        <label className="label" htmlFor="rate">
                            Змінити рейтинг (1–5)
                        </label>
                        <input
                            id="rate"
                            name="rate"
                            type="number"
                            min="0"
                            max="5"
                            step="0.1"
                            className="input"
                            placeholder="Наприклад, 4.5"
                            value={item.rate ?? ""}
                            onChange={(e) => handleChangeRate(e.target.value)}
                        />
                    </div>

                    <button
                        className="button is-light"
                        onClick={() => navigate(-1)}
                    >
                        Назад
                    </button>
                </div>

                <button
                    type="button"
                    className="delete"
                    aria-label="Видалити"
                    onClick={handleDelete}
                />
            </div>
        </div>
    );
}

export default BookPage;
