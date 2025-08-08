export default function Question({ question, value, onChange }) {
  return (
    <div className="question-container">
      <h3 className="question-text">{question.question}</h3>
      <div className="options-container">
        {question.options.map((option, index) => (
          <label key={`${question.id}-option-${index}-${option.value}`} className="option-label">
            <input
              type="radio"
              name={`question-${question.id}`}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="option-input"
            />
            <span className="option-text">{option.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
