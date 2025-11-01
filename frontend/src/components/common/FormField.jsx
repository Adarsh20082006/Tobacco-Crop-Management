export default function FormField({
    id,
    label,
    htmlFor,
    helper,
    error,
    children,
}) {
    return (
        <div className="form-row" id={`${id || htmlFor}-row`}>
            {label && (
                <label className="form-label" htmlFor={htmlFor} id={`${htmlFor}-label`}>
                    {label}
                </label>
            )}
            {children}
            {helper && !error && (
                <div className="form-helper" id={`${htmlFor}-helper`}>{helper}</div>
            )}
            {error && (
                <div className="form-error" id={`${htmlFor}-error`} role="alert">
                    {error}
                </div>
            )}
        </div>
    )
}
