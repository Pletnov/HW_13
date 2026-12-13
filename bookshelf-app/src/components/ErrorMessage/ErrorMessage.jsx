function ErrorMessage({ text }) {
    return (
        <div className="notification is-danger is-light" role="alert">
            ⚠️ {text.message}
        </div>
    )
}

export default ErrorMessage;