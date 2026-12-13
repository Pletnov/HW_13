import BookAddForm from "../components/BookAddForm/BookAddForm";
import { useState } from "react";
import { useNavigate } from "react-router";
import { BOOK_STATUSES } from "../data/books";
import { useBooks } from "../hooks/useBooks";

const emptyForm = () => ({
    title: '',
    author: '',
    genre: '',
    pages: '',
    status: 'want',
    rate: 0
})

function AddPage() {
    const [form, setForm] = useState(emptyForm);
    const [error, setError] = useState('');
    const { addBook } = useBooks();
    const navigate = useNavigate();

    const [books, setBooks] = useState([])
    function handleChange(e) {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
    }

    function handleSubmit(e) {
        e.preventDefault()
        const pages = Number(form.pages)

        if (!pages || pages <= 5) {
            setError('Вкажіть сторінки, більше за 5')
            return
        }

        addBook({...form, pages});
        setForm(emptyForm())
        setError('');
        navigate('/books');
    }
    return (
        <BookAddForm books={books} handleSubmit={handleSubmit} handleChange={handleChange} form={form} />
    )
}

export default AddPage;