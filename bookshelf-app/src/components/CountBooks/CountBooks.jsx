import { useBooks } from "../../hooks/useBooks";

function CountBooks() {
    const {countBooks} = useBooks();
    const color = countBooks >= 0 ? 'is-success' : 'is-danger';

    return (
        <span className={`tag is-medium ${color}`}>
            Книг: {countBooks > 0 ? countBooks : 0}
        </span>
    )
}

export default CountBooks;