/** Numbered steps joined by a line. */
export default function JourneySteps({ steps }) {
  return (
    <ol className="journey">
      {steps.map(({ title, text }, i) => (
        <li key={title}>
          <span className="journey__dot">{String(i + 1).padStart(2, '0')}</span>
          <h3>{title}</h3>
          {text && <p>{text}</p>}
        </li>
      ))}
    </ol>
  );
}
