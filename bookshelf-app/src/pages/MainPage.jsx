import { Link } from "react-router";

function MainPage() {
    return (
        <div className="columns">
            <div className="column">
                <div className="box">
                    <div className="hero-body">
                        <p className="title">Книги</p>
                        <Link to="/books" className="button is-light">
                            Продивитись книги
                        </Link>
                    </div>
                </div>
            </div>

            <div className="column">
                <div className="box">
                    <p className="heading">Маршрути</p>
                    <div>
                        <p className="title is-5"><code>/add</code></p>
                        <p>Сторінка додавання книги</p>
                    </div>
                    <div>
                        <p className="title is-5"><code>/books</code></p>
                        <p>Сторінка книг</p>
                    </div>
                    <div>
                        <p className="title is-5"><code>/books/:id</code></p>
                        <p>Сторінка книги</p>
                    </div>
                    <div>
                        <p className="title is-5"><code>/stats</code></p>
                        <p>Статистика книг</p>
                    </div>
                </div>
            </div>

            <div className="column">
                <div className="box">
                    <div className="hero-body">
                        <p className="title">Додавання</p>
                        <Link to="/add" className="button is-light">
                            Додати книгу
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MainPage;