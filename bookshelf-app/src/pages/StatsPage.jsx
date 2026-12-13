import { useBooks } from "../hooks/useBooks";

function StatsPage() {
    const { books } = useBooks();

    const allBooks = books.length;
    const readed = books.filter((b) => b.status === 'done').length;
    const reading = books.filter((b) => b.status === 'reading').length;
    const pageReaded = books.filter((b) => b.status === 'done').reduce((total, book) => total + book.pages, 0);
    const genresStats = books.reduce((acc, book) => {
        acc[book.genre] = (acc[book.genre] || 0) + 1;
        return acc;
    }, {});
    const ratedBooks = books.filter((book) => book.status === "done" && book.rate != null);
    const averageRate = ratedBooks.length > 0 ? (ratedBooks.reduce((sum, book) => sum + Number(book.rate), 0) / ratedBooks.length).toFixed(1) : "—";

    return (
        <div className="box">

            <h1 className="title">Статистика</h1>
            <h1 className="title">Читаю: {reading}</h1>
            <p>Всього книг: {allBooks}</p>
            <p>Всього прочитано: {readed}</p>
            <p>Всього сторінок прочитано: {pageReaded}</p>
            <p>Середній рейтинг всіх книг: {averageRate}</p>
            <p>{`Прочитано ${readed} з ${allBooks} книжок`}</p>
            <progress value={readed} max={allBooks} />

            <h2 className="title is-4">Розподіл книг за жанрами</h2>

            {Object.entries(genresStats).map(([genre, count]) => (
                <div key={genre} className="mb-4">
                    <p>
                        {genre}: {count} книг
                    </p>
                    <progress
                        className="progress is-primary"
                        value={count}
                        max={books.length}
                    />
                </div>
            ))}
        </div>
    )
}
export default StatsPage;