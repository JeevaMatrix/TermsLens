import ScoreCard from './ScoreCard.jsx'
import ProsCons from './ProsCons.jsx'
import Section from './Section.jsx'

/**
 * Results
 *
 * Takes the structured JSON returned by the backend and lays it out
 * scannable-first: score + verdict, then the pros/cons verdict grid,
 * then key points, then the supporting detail cards — all as bullets,
 * never paragraphs.
 */
export default function Results({ data }) {
  if (!data) return null

  return (
    <div className="results">
      <ScoreCard
        companyName={data.company_name}
        score={data.overall_score}
        verdict={data.verdict}
        readingTimeSaved={data.reading_time_saved}
      />

      <ProsCons whyUse={data.why_use} whyNotUse={data.why_not_use} />

      <Section
        icon="📌"
        title="Key Points"
        content={data.key_points}
        tone="highlight"
      />

      <div className="section-grid">
        <Section
          icon="🔒"
          title="Data Collected"
          content={data.data_collected}
        />
        <Section
          icon="💸"
          title="Hidden Fees"
          content={data.hidden_fees}
          tone="warning"
        />
        <Section
          icon="🚫"
          title="Cancellation Policy"
          content={data.cancellation_policy}
        />
        <Section
          icon="💰"
          title="Refund Policy"
          content={data.refund_policy}
        />
        <Section
          icon="🚩"
          title="Red Flags"
          content={data.red_flags}
          tone="danger"
        />
      </div>
    </div>
  )
}
