/**
 * InputBox
 *
 * Renders the large textarea where the user pastes a Terms & Conditions
 * or Privacy Policy document, plus the "Analyze" button.
 *
 * This component is fully controlled: the text value and change handler
 * are passed down from App.jsx, keeping this component a simple, dumb
 * presentation layer.
 */
export default function InputBox({ text, onTextChange, onAnalyze, loading }) {
  const isDisabled = loading || text.trim().length === 0

  return (
    <div className="input-box">
      <textarea
        className="input-textarea"
        placeholder="Paste a Terms & Conditions or Privacy Policy here..."
        value={text}
        onChange={(e) => onTextChange(e.target.value)}
        disabled={loading}
        rows={14}
      />

      <button
        className="analyze-button"
        onClick={onAnalyze}
        disabled={isDisabled}
      >
        {loading ? (
          <>
            <span className="spinner" />
            Analyzing...
          </>
        ) : (
          'Analyze'
        )}
      </button>
    </div>
  )
}
