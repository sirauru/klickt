import PropTypes from "prop-types";
import Icon from "@/components/ui/Icon";
import { guessLabel } from "@/lib/linkLabel";
import { parseLinkRows, serializeLinkRows } from "@/lib/parseLinks";
import "./LinksEditor.css";

const MAX_LINKS = 12;

function LinksEditor({ value, onChange }) {
    const rows = parseLinkRows(value);

    const commit = (nextRows) => {
        onChange(serializeLinkRows(nextRows));
    };

    /*
     * DOCU: Update the url or label of one row
     * The pipe and line break characters are removed because they split the stored rows.
     * @param {number} index - Row position
     * @param {string} field - "url" or "label"
     * @param {string} text - New value
     *
     */
    const handleRowChange = (index, field, text) => {
        const cleaned = text.replace(/[|\r\n]/g, "");

        commit(rows.map((row, position) => (position === index ? { ...row, [field]: cleaned } : row)));
    };

    const handleAdd = () => {
        commit([...rows, { label: "", url: "" }]);
    };

    const handleRemove = (index) => {
        commit(rows.filter((row, position) => position !== index));
    };

    const items = rows.map((row, index) => (
        <li key={index} className="links-editor__row">
            <div className="links-editor__fields">
                <input
                    type="text"
                    className="links-editor__input"
                    aria-label={`Link ${index + 1} address`}
                    placeholder="Paste a link or email"
                    value={row.url}
                    onChange={(event) => handleRowChange(index, "url", event.target.value)}
                />
                <input
                    type="text"
                    className="links-editor__input links-editor__input--label"
                    aria-label={`Link ${index + 1} label`}
                    placeholder={guessLabel(row.url) || "Label (auto)"}
                    value={row.label}
                    onChange={(event) => handleRowChange(index, "label", event.target.value)}
                />
            </div>

            <button
                type="button"
                className="links-editor__remove"
                aria-label={`Remove link ${index + 1}`}
                onClick={() => handleRemove(index)}
            >
                <Icon name="x" size={14} />
            </button>
        </li>
    ));

    return (
        <div className="links-editor">
            {rows.length === 0 && <p className="links-editor__empty">No links yet.</p>}

            <ul className="links-editor__list">{items}</ul>

            <button
                type="button"
                className="links-editor__add"
                disabled={rows.length >= MAX_LINKS}
                onClick={handleAdd}
            >
                + Add link
            </button>
        </div>
    );
}

LinksEditor.propTypes = {
    value: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
};

export default LinksEditor;