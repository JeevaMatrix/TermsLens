/**
 * Section
 *
 * A generic, reusable card used to display one field of the analysis
 * result (e.g. "Cancellation Policy", "Red Flags"). Handles both plain
 * string content and list content (rendered as bullet points).
 *
 * `tone` optionally applies a visual accent (e.g. "warning" for red flags).
 */
export default function Section({ icon, title, content, tone = 'default' }) {
  const isList = Array.isArray(content)
  const isEmpty =
    content === undefined ||
    content === null ||
    (isList && content.length === 0) ||
    (!isList && (content === '' || content === 'Not mentioned'))

  return (
    <div className={`section-card section-${tone}`}>
      <h3 className="section-title">
        <span className="section-icon">{icon}</span>
        {title}
      </h3>

      {isEmpty ? (
        <p className="section-empty">Not mentioned</p>
      ) : isList ? (
        <ul className="section-list">
          {content.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="section-text">{content}</p>
      )}
    </div>
  )
}
