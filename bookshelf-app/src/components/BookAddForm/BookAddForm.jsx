import { BOOK_STATUSES, genres } from "../../data/books";

function BookAddForm({ books, form, error, handleSubmit, handleChange }) {
    return (
        <>
            <h1 className="title">Нова книга</h1>

            <p className="notification is-warning is-light">
                Додано на цій сторінці: <b>{books.length}</b>
            </p>

            <form className="box" onSubmit={handleSubmit} style={{ maxWidth: 520 }}>

                <div className="field">
                    <label className="label" htmlFor="title">Назва книги</label>
                    <input
                        id="title"
                        name="title"
                        className="input"
                        placeholder="Назва книги"
                        value={form.title}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="field">
                    <label className="label" htmlFor="author">Автор</label>
                    <input
                        id="author"
                        name="author"
                        className="input"
                        placeholder="Ім'я автора"
                        value={form.author}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="field">
                    <label className="label" htmlFor="genre">Жанр</label>
                    <div className="select is-fullwidth">
                        <select
                            id="genre"
                            name="genre"
                            value={form.genre}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Оберіть жанр</option>
                            {genres.map((genre) => (
                                <option key={genre} value={genre}>
                                    {genre}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="field">
                    <label className="label" htmlFor="pages">Кількість сторінок</label>
                    <input
                        id="pages"
                        name="pages"
                        type="number"
                        min="1"
                        className="input"
                        placeholder="Наприклад, 320"
                        value={form.pages}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="field">
                    <label className="label" htmlFor="rate">
                        рейтинг (1–5)
                    </label>
                    <input
                        id="rate"
                        name="rate"
                        type="number"
                        min="1"
                        max="5"
                        step="0.1"
                        className="input"
                        placeholder="Наприклад, 4.5"
                        value={form.rate}
                        onChange={handleChange}
                    />
                </div>

                <div className="field">
                    <label className="label" htmlFor="status">Статус</label>
                    <div className="select is-fullwidth">
                        <select
                            id="status"
                            name="status"
                            value={form.status}
                            onChange={handleChange}
                        >
                            {Object.entries(BOOK_STATUSES).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {error && (
                    <p className="notification is-danger is-light">
                        {error}
                    </p>
                )}

                <button type="submit" className="button is-primary">
                    Зберегти
                </button>
            </form>
        </>
    );
}

export default BookAddForm;
