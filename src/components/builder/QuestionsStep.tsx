import { Check } from 'lucide-react';
import { SCOPE_QUESTIONS, type BuildKind } from '../../data/builder';

export default function QuestionsStep({
  kind,
  answers,
  onAnswer,
}: {
  kind: BuildKind;
  answers: Record<string, string>;
  onAnswer: (id: string, value: string) => void;
}) {
  const questions = SCOPE_QUESTIONS[kind];
  if (!questions.length) return null;

  return (
    <div className="bd-questions">
      {questions.map((q) => (
        <div className="bd-question" key={q.id}>
          <span className="bd-question__label">{q.label}</span>
          <div className="bd-question__opts" role="radiogroup" aria-label={q.label}>
            {q.options.map((opt, i) => {
              const on = answers[q.id] === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  role="radio"
                  tabIndex={on || (!answers[q.id] && i === 0) ? 0 : -1}
                  aria-checked={on}
                  onClick={() => onAnswer(q.id, on ? '' : opt)}
                  className={`bd-opt ${on ? 'is-on' : ''}`}
                >
                  {on && <Check size={12} strokeWidth={3} aria-hidden />}
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <p className="bd-hint">
        Skip any questions you are unsure about. We can confirm the details together.
      </p>
    </div>
  );
}
