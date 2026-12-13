import { Link } from "react-router";
import { useBooks } from "../../hooks/useBooks";
import format_status from "../../utils/format_status";
import color_status from "../../utils/color_status";


function BookItem({ item }) {
    const { deleteBook } = useBooks();

    function handleDelete() {
        if (window.confirm(`Видалити «${item.title}»?`)) {
            deleteBook(item.id)
        }
    }
    return (
        <div className="box is-flex is-justify-content-space-between is-align-items-center">
            <div className="transaction-info">
                <p className="has-text-weight-semibold">
                    <Link to={`/books/${item.id}`}>
                        {item.title}
                    </Link>
                </p>
                <p className="is-size-7 mt-2">
                    <span className={`tag is-light mr-2 ${color_status(item.status)}`}>
                        {format_status(item.status)}
                    </span>
                </p>
            </div>
            <Link to={`/books/${item.id}`} className="button is-light">
                На сторінку книги
            </Link>
            <button
                type="button"
                className="delete"
                aria-label="Видалити"
                onClick={handleDelete}
            />
        </div>
    )
}
export default BookItem;