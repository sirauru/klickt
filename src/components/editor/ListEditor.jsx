import PropTypes from "prop-types";
import Icon from "@/components/ui/Icon";
import { parseListRows, serializeListRows } from "@/lib/parseList";
import "./ListEditor.css";

const MAX_ROWS = 20;
const MAX_LABEL = 60;
const MAX_DETAIL = 80;

function ListEditor({ value, onChange }) {
    const rows = parseListRows(value);

    const commit = (nextRows) => {
        onChange(serializeListRows(nextRows));
    };

    /*
     * DOCU: Update the label or detail of one row
     * The pipe and line break characters are removed because they split the stored rows.
     * @param {number} index - Row position
     * @param {string} field - "label" or "detail"
     * @param {string} text - New value
     *
     */
    const handleRowChange = (index, field, text) => {
        const cleaned = text.replace(/[|\r\n]/g, "");

        commit(rows.map((row, position) => (position === index ? { ...row, [field]: cleaned } : row)));
    };

    const handleAdd = () => {
        commit([...rows, { label: "", detail: "" }]);
    };

    const handleRemove = (index) => {
        commit(rows.filter((row, position) => position !== index));
    };

    const items = rows.map((row, index) => (
        <li key={index} className="list-editor__row">
            <input
                type="text"
                className="list-editor__input"
                aria-label={`Row ${index + 1} label`}
                placeholder="Label"
                maxLength={MAX_LABEL}
                value={row.label}
                onChange={(event) => handleRowChange(index, "label", event.target.value)}
            />
            <input
                type="text"
                className="list-editor__input"
                aria-label={`Row ${index + 1} detail`}
                placeholder="Detail"
                maxLength={MAX_DETAIL}
                value={row.detail}
                onChange={(event) => handleRowChange(index, "detail", event.target.value)}
            />
            <button
                type="button"
                className="list-editor__remove"
                aria-label={`Remove row ${index + 1}`}
                onClick={() => handleRemove(index)}
            >
                <Icon name="x" size={14} />
            </button>
        </li>
    ));

    return (
        <div className="list-editor">
            {rows.length === 0 && <p className="list-editor__empty">No rows yet.</p>}

            <ul className="list-editor__list">{items}</ul>

            <button
                type="button"
                className="list-editor__add"
                disabled={rows.length >= MAX_ROWS}
                onClick={handleAdd}
            >
                + Add row
            </button>
        </div>
    );
}

ListEditor.propTypes = {
    value: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
};

export default ListEditor;