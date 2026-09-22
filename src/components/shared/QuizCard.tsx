import { useState } from 'react';
import { motion } from 'framer-motion';
import type { LocalizedString } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';
import Button from './Button';

export interface QuizQuestion {
  question: LocalizedString;
  options: LocalizedString[];
  correctIndex: number;
  explanation: LocalizedString;
}

interface QuizCardProps {
  questions: QuizQuestion[];
  onPass?: (correctCount: number) => void;
}

/** Interactive quiz: pick an answer per question, get instant feedback and a score. */
const QuizCard = ({ questions, onPass }: QuizCardProps) => {
  const { t, L } = useLanguage();
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = answers.filter((a) => a !== null).length;
  const correctCount = questions.reduce(
    (sum, q, i) => sum + (answers[i] === q.correctIndex ? 1 : 0),
    0,
  );
  const allAnswered = answeredCount === questions.length;
  const passed = correctCount >= Math.ceil(questions.length * 0.66);

  const choose = (qi: number, oi: number) => {
    if (submitted) return;
    setAnswers((prev) => prev.map((a, i) => (i === qi ? oi : a)));
  };

  const submit = () => {
    setSubmitted(true);
    if (passed) onPass?.(correctCount);
  };

  const retry = () => {
    setAnswers(questions.map(() => null));
    setSubmitted(false);
  };

  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-400 mb-4">
        {L('Quick Concept Check', '快速概念检查')}
      </h3>
      <div className="space-y-5">
        {questions.map((q, qi) => (
          <div key={qi} className="border-b border-gray-800 last:border-0 pb-4 last:pb-0">
            <p className="text-sm text-gray-200 mb-3">
              {qi + 1}. {t(q.question)}
            </p>
            <div className="space-y-2">
              {q.options.map((opt, oi) => {
                const chosen = answers[qi] === oi;
                const isCorrect = oi === q.correctIndex;
                let cls = 'bg-gray-800/60 border-gray-700 text-gray-300 hover:border-blue-500/60';
                if (!submitted && chosen) {
                  cls = 'bg-blue-600/20 border-blue-500 text-blue-200';
                }
                if (submitted) {
                  if (isCorrect) cls = 'bg-green-600/20 border-green-500 text-green-300';
                  else if (chosen) cls = 'bg-red-600/20 border-red-500 text-red-300';
                  else cls = 'bg-gray-800/40 border-gray-800 text-gray-500';
                }
                return (
                  <button
                    key={oi}
                    onClick={() => choose(qi, oi)}
                    disabled={submitted}
                    className={`w-full text-left text-sm px-3 py-2 rounded-lg border transition-colors ${cls}`}
                  >
                    {t(opt)}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs mt-2 text-gray-400"
              >
                {answers[qi] === q.correctIndex ? '✓ ' : '✗ '}
                {t(q.explanation)}
              </motion.p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-4">
        {!submitted ? (
          <Button onClick={submit} disabled={!allAnswered} size="sm">
            {L('Submit Answers', '提交答案')} ({answeredCount}/{questions.length})
          </Button>
        ) : (
          <>
            <span
              className={`text-sm font-semibold ${passed ? 'text-green-400' : 'text-yellow-400'}`}
            >
              {L('Score', '得分')}: {correctCount}/{questions.length}
              {passed ? ` — ${L('Module passed!', '模块通过！')}` : ''}
            </span>
            <Button onClick={retry} variant="outline" size="sm">
              {L('Retry', '重试')}
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

export default QuizCard;
