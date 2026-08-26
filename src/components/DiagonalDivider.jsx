/**
 * Thin diagonal "signal beam" strip echoing the yellow slash in the AICON'26
 * mark. Used between major sections instead of a plain hairline.
 */
export default function DiagonalDivider({ tone = 'light' }) {
  const bg = tone === 'dark' ? 'bg-ink' : 'bg-bone'
  return (
    <div className={bg}>
      <div className="beam-divider" />
    </div>
  )
}
