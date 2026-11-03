import { useEffect, useRef } from "react";
import "./ConfirmDialog.css";

/*
 * DOCU: Modal that asks the user to confirm an action
 * Mount it to open it and unmount it to close it. Esc cancels.
 * Focus starts on the cancel button, so pressing Enter by accident never confirms.
 * @param {string} title - Question shown as the heading
 * @param {string} message - Details shown under the heading
 * @param {string} confirmLabel - Text of the confirm button
 * @param {string} cancelLabel - Text of the cancel button
 * @param {boolean} isDanger - True to color the confirm button red
 * @param {Function} onConfirm - Called when the user confirms
 * @param {Function} onCancel - Called when the user cancels
 *
 */
function ConfirmDialog({
    title,
    message,
    confirmLabel,
    cancelLabel = "Cancel",
    isDanger = false,
    isWarning = false,
    names = [],
    moreText = "",
    onConfirm,
    onCancel,
}) {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog.open) {
            dialog.showModal();
        }

        return () => {
            if (dialog.open) {
                dialog.close();
            }
        };
    }, []);

    const handleCancelEvent = (event) => {
        event.preventDefault();
        onCancel();
    };

    return (
        <dialog
            ref={dialogRef}
            className={`confirm ${isWarning ? "confirm--warning" : ""}`}
            aria-labelledby="confirm-title"
            aria-describedby="confirm-message"
            onCancel={handleCancelEvent}
        >
            <div className="confirm__box">
                <h2 id="confirm-title" className="confirm__title">
                    {title}
                </h2>
                <p id="confirm-message" className="confirm__message">
                    {names.map((name, index) => (
                        <span key={`${name}-${index}`}>
                            <span className="confirm__chip">{name}</span>
                            {index < names.length - 1 && ", "}
                        </span>
                    ))}
                    {moreText && (
                        <>
                            {" and "}
                            <span className="confirm__chip">{moreText}</span>
                        </>
                    )}{" "}
                    {message}
                </p>

                <div className="confirm__actions">
                    <button type="button" className="confirm__button" onClick={onCancel}>
                        {cancelLabel}
                    </button>
                    <button
                        type="button"
                        className={`confirm__button confirm__button--primary ${isDanger ? "confirm__button--danger" : ""} ${isWarning ? "confirm__button--warning" : ""}`}
                        onClick={onConfirm}
                    >
                        {confirmLabel}
                    </button>
                </div>
            </div>
        </dialog>
    );
}

export default ConfirmDialog;