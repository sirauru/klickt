import "./Toast.css";

function Toast({ message }) {
    if (!message) {
        return null;
    }

    return (
        <div className="toast">
            <span className="toast__dot"></span>
            {message}
        </div>
    );
}

export default Toast;