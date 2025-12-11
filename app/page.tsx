'use client';

import { useState } from 'react';
import { questions, calculatePersonalityScore, generatePersonalityProfile, PersonalityProfile } from '@/lib/personalityTest';
import WelcomeScreen from '@/components/WelcomeScreen';
import QuestionScreen from '@/components/QuestionScreen';
import ResultsScreen from '@/components/ResultsScreen';

export default function Home() {
  const [stage, setStage] = useState<'welcome' | 'test' | 'results'>('welcome');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState<Record<string, number>>({});
  const [profile, setProfile] = useState<PersonalityProfile | null>(null);

  const handleStart = () => {
    setStage('test');
    setCurrentQuestion(0);
    setResponses({});
  };

  const handleAnswer = (questionId: string, value: number) => {
    const newResponses = { ...responses, [questionId]: value };
    setResponses(newResponses);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate results
      const scores = calculatePersonalityScore(newResponses);
      const personalityProfile = generatePersonalityProfile(scores);
      setProfile(personalityProfile);
      setStage('results');
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleRestart = () => {
    setStage('welcome');
    setCurrentQuestion(0);
    setResponses({});
    setProfile(null);
  };

  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      {stage === 'welcome' && <WelcomeScreen onStart={handleStart} />}
      
      {stage === 'test' && (
        <QuestionScreen
          question={questions[currentQuestion]}
          questionNumber={currentQuestion + 1}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
          onPrevious={handlePrevious}
          currentResponse={responses[questions[currentQuestion].id]}
        />
      )}
      
      {stage === 'results' && profile && (
        <ResultsScreen profile={profile} onRestart={handleRestart} />
      )}
    </main>
  );
}
