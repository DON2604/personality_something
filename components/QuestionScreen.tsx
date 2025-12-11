import { Question } from '@/lib/personalityTest';

interface QuestionScreenProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (questionId: string, value: number) => void;
  onPrevious: () => void;
  currentResponse?: number;
}

export default function QuestionScreen({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
  onPrevious,
  currentResponse
}: QuestionScreenProps) {
  const progress = (questionNumber / totalQuestions) * 100;
  
  const options = [
    { value: 1, label: 'Strongly Disagree', emoji: '😐' },
    { value: 2, label: 'Disagree', emoji: '🙁' },
    { value: 3, label: 'Neutral', emoji: '😶' },
    { value: 4, label: 'Agree', emoji: '🙂' },
    { value: 5, label: 'Strongly Agree', emoji: '😊' }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 right-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-4xl w-full relative z-10">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-400">
              Question {questionNumber} of {totalQuestions}
            </span>
            <span className="text-sm text-gray-400">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full gradient-bg transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question card */}
        <div className="glass-strong rounded-3xl p-8 md:p-12 mb-6 animate-glow">
          <div className="mb-8">
            <div className="inline-block px-4 py-2 glass rounded-full mb-4">
              <span className="text-sm text-purple-400 font-medium">
                {getCategoryLabel(question.category)}
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {question.text}
            </h2>
            <p className="text-gray-400">
              Rate how much you agree with this statement
            </p>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => onAnswer(question.id, option.value)}
                className={`w-full p-4 rounded-2xl text-left transition-all duration-300 flex items-center gap-4 group ${
                  currentResponse === option.value
                    ? 'gradient-bg text-white shadow-lg shadow-purple-500/50 scale-105'
                    : 'glass hover:glass-strong hover:scale-102'
                }`}
              >
                <div className={`text-3xl transition-transform duration-300 ${
                  currentResponse === option.value ? 'scale-125' : 'group-hover:scale-110'
                }`}>
                  {option.emoji}
                </div>
                <div className="flex-1">
                  <div className={`font-semibold text-lg ${
                    currentResponse === option.value ? 'text-white' : 'text-gray-200'
                  }`}>
                    {option.label}
                  </div>
                </div>
                {currentResponse === option.value && (
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={onPrevious}
            disabled={questionNumber === 1}
            className="px-6 py-3 glass rounded-xl hover:glass-strong transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Previous
          </button>

          <div className="text-center">
            <p className="text-sm text-gray-500">
              {currentResponse ? 'Click to continue or change your answer' : 'Select an option to continue'}
            </p>
          </div>

          <div className="w-24" /> {/* Spacer for alignment */}
        </div>
      </div>
    </div>
  );
}

function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    openness: 'Openness to Experience',
    conscientiousness: 'Conscientiousness',
    extraversion: 'Extraversion',
    agreeableness: 'Agreeableness',
    neuroticism: 'Emotional Stability',
    thinking_feeling: 'Thinking vs Feeling',
    judging_perceiving: 'Judging vs Perceiving',
    attachment_secure: 'Attachment Style',
    attachment_anxious: 'Attachment Style',
    attachment_avoidant: 'Attachment Style',
    social_activity: 'Social Preferences',
    social_depth: 'Social Preferences'
  };
  return labels[category] || category;
}
