/**
 * ScoreCard
 *
 * Displays the headline "safety score" (0-100) with a color that reflects
 * how safe/risky the document is, along with the summary and estimated
 * reading time saved.
 */

// Picks a color band for the score: red (risky) -> yellow (mixed) -> green (safe).
function getScoreColor(score) {
  if (score >= 75) return '#1f9d55' // green
  if (score >= 50) return '#e0a800' // yellow/amber
  return '#d64545' // red
}

function getScoreLabel(score) {
  if (score >= 75) return 'Looks Good'
  if (score >= 50) return 'Use Caution'
  return 'High Risk'
}

export default function ScoreCard({
  companyName,
  score,
  verdict,
  readingTimeSaved,
}) {
  const color = getScoreColor(score)
  const label = getScoreLabel(score)

  return (
    <div className="score-card">
      <div className="score-circle" style={{ borderColor: color }}>
        <span className="score-number" style={{ color }}>
          {score}
        </span>
        <span className="score-out-of">/ 100</span>
      </div>

      <div className="score-details">
        {companyName && companyName !== 'Not mentioned' && (
          <span className="company-name">{companyName}</span>
        )}
        <span className="score-label" style={{ backgroundColor: color }}>
          {label}
        </span>
        <p className="score-verdict">{verdict}</p>
        {readingTimeSaved && readingTimeSaved !== 'Not mentioned' && (
          <p className="reading-time">
            ⏱️ Reading time saved: <strong>{readingTimeSaved}</strong>
          </p>
        )}
      </div>
    </div>
  )
}
