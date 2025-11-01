export default function Button({
    id,
    type = 'button',
    variant = 'primary',
    className = '',
    disabled = false,
    onClick,
    children,
    ...rest
}) {
    return (
        <button
            id={id}
            type={type}
            className={`btn btn-${variant} ${className}`}
            disabled={disabled}
            onClick={onClick}
            {...rest}
        >
            {children}
        </button>
    )
}
