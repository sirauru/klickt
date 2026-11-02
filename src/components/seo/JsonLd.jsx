/*
 * DOCU: Add structured data that search engines read
 * The less-than sign is escaped so text from a user can never close the script tag.
 * @param {Object} data - Schema.org object
 *
 */
function JsonLd({ data }) {
    const json = JSON.stringify(data).replace(/</g, "\\u003c");

    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export default JsonLd;