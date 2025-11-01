export default function Alert({ id, type = 'info', children }) {
    return (
        <div id={id} className={`alert alert-${type}`} role="status">
            {children}
        </div>
    )
}
