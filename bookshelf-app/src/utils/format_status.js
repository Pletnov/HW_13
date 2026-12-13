import { BOOK_STATUSES } from "../data/books";
function format_status(data) {
    return BOOK_STATUSES[data] || 'Невідомий статус';
}
export default format_status;