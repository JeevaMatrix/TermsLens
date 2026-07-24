/**
 * ProsCons
 *
 * Side-by-side "Why use this" / "Why not" cards. This is the fastest way
 * for a user to get a verdict without reading anything else — each side
 * is a short bullet list with a check or cross icon per line.
 */
export default function ProsCons({ whyUse, whyNotUse }) {
  const hasUse = whyUse && whyUse.length > 0
  const hasAvoid = whyNotUse && whyNotUse.length > 0

  if (!hasUse && !hasAvoid) return null

  return (
    <div className="pros-cons-grid">
      <div className="pros-card">
        <h3 className="pros-cons-title">✅ Why you might use it</h3>
        {hasUse ? (
          <ul className="pros-cons-list">
            {whyUse.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        ) : (
          <p className="section-empty">No clear upsides found in the text.</p>
        )}
      </div>

      <div className="cons-card">
        <h3 className="pros-cons-title">❌ Why you might avoid it</h3>
        {hasAvoid ? (
          <ul className="pros-cons-list">
            {whyNotUse.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        ) : (
          <p className="section-empty">No major concerns found in the text.</p>
        )}
      </div>
    </div>
  )
}
