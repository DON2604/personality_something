import { PersonalityProfile } from '@/lib/personalityTest';
import { useState } from 'react';

interface ResultsScreenProps {
  profile: PersonalityProfile;
  onRestart: () => void;
}

export default function ResultsScreen({ profile, onRestart }: ResultsScreenProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'dimensions' | 'social'>('overview');

  return (
    <div className="min-h-screen p-4 md:p-8 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-8 animate-glow">
          <div className="inline-block mb-4">
            <div className="w-20 h-20 mx-auto gradient-bg rounded-2xl flex items-center justify-center">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-4">
            Your Personality Profile
          </h1>
          <p className="text-xl text-gray-300 mb-2">{profile.type}</p>
        </div>

        {/* Tabs */}
        <div className="glass-strong rounded-2xl p-2 mb-8 flex gap-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === 'overview'
                ? 'gradient-bg text-white shadow-lg'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('dimensions')}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === 'dimensions'
                ? 'gradient-bg text-white shadow-lg'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Detailed Scores
          </button>
          <button
            onClick={() => setActiveTab('social')}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === 'social'
                ? 'gradient-bg text-white shadow-lg'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Social Insights
          </button>
        </div>

        {/* Content */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Description */}
            <div className="glass-strong rounded-3xl p-8 animate-glow">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                About You
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                {profile.description}
              </p>
            </div>

            {/* Strengths */}
            <div className="glass-strong rounded-3xl p-8 animate-glow">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Your Strengths
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {profile.strengths.map((strength, index) => (
                  <div
                    key={index}
                    className="glass rounded-2xl p-4 flex items-start gap-3 hover:scale-105 transition-transform duration-300"
                  >
                    <svg className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-200">{strength}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Big Five Overview */}
            <div className="glass-strong rounded-3xl p-8 animate-glow">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Big Five Personality Traits
              </h2>
              <div className="space-y-4">
                <TraitBar
                  label="Openness"
                  value={profile.scores.openness}
                  description="Imagination, curiosity, and openness to new experiences"
                />
                <TraitBar
                  label="Conscientiousness"
                  value={profile.scores.conscientiousness}
                  description="Organization, discipline, and goal-oriented behavior"
                />
                <TraitBar
                  label="Extraversion"
                  value={profile.scores.extraversion}
                  description="Social energy, assertiveness, and enthusiasm"
                />
                <TraitBar
                  label="Agreeableness"
                  value={profile.scores.agreeableness}
                  description="Empathy, cooperation, and harmony-seeking"
                />
                <TraitBar
                  label="Emotional Stability"
                  value={100 - profile.scores.neuroticism}
                  description="Calmness, resilience, and emotional regulation"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'dimensions' && (
          <div className="space-y-6">
            {/* Big Five Detailed */}
            <div className="glass-strong rounded-3xl p-8 animate-glow">
              <h2 className="text-2xl font-bold mb-6">Core Personality Dimensions</h2>
              <div className="space-y-6">
                <DimensionCard
                  title="Openness to Experience"
                  score={profile.scores.openness}
                  low="Practical, conventional, prefers routine"
                  high="Creative, curious, seeks novelty"
                />
                <DimensionCard
                  title="Conscientiousness"
                  score={profile.scores.conscientiousness}
                  low="Spontaneous, flexible, adaptive"
                  high="Organized, disciplined, goal-focused"
                />
                <DimensionCard
                  title="Extraversion"
                  score={profile.scores.extraversion}
                  low="Reserved, introspective, prefers solitude"
                  high="Outgoing, energetic, socially engaged"
                />
                <DimensionCard
                  title="Agreeableness"
                  score={profile.scores.agreeableness}
                  low="Direct, competitive, analytical"
                  high="Empathetic, cooperative, harmony-seeking"
                />
                <DimensionCard
                  title="Emotional Stability"
                  score={100 - profile.scores.neuroticism}
                  low="Sensitive, reactive to stress"
                  high="Calm, resilient, emotionally stable"
                />
              </div>
            </div>

            {/* MBTI-like Dimensions */}
            <div className="glass-strong rounded-3xl p-8 animate-glow">
              <h2 className="text-2xl font-bold mb-6">Cognitive & Decision Styles</h2>
              <div className="space-y-6">
                <DimensionCard
                  title="Thinking vs Feeling"
                  score={profile.scores.thinkingFeeling}
                  low="Logic-driven, objective analysis"
                  high="Values-driven, emotional consideration"
                />
                <DimensionCard
                  title="Judging vs Perceiving"
                  score={profile.scores.judgingPerceiving}
                  low="Planned, structured, decisive"
                  high="Flexible, spontaneous, adaptive"
                />
              </div>
            </div>

            {/* Attachment Styles */}
            <div className="glass-strong rounded-3xl p-8 animate-glow">
              <h2 className="text-2xl font-bold mb-6">Attachment Patterns</h2>
              <div className="space-y-4">
                <AttachmentBar
                  label="Secure Attachment"
                  value={profile.scores.attachmentSecure}
                  color="green"
                />
                <AttachmentBar
                  label="Anxious Attachment"
                  value={profile.scores.attachmentAnxious}
                  color="yellow"
                />
                <AttachmentBar
                  label="Avoidant Attachment"
                  value={profile.scores.attachmentAvoidant}
                  color="blue"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'social' && (
          <div className="space-y-6">
            {/* Ideal Social Circle */}
            <div className="glass-strong rounded-3xl p-8 animate-glow">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Your Ideal Social Circle
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                {profile.idealSocialCircle}
              </p>
            </div>

            {/* Social Preferences */}
            <div className="glass-strong rounded-3xl p-8 animate-glow">
              <h2 className="text-2xl font-bold mb-6">Social Preferences</h2>
              <div className="space-y-6">
                <DimensionCard
                  title="Social Activity Level"
                  score={profile.scores.socialActivity}
                  low="Few, meaningful activities"
                  high="Many diverse activities"
                />
                <DimensionCard
                  title="Relationship Depth"
                  score={profile.scores.socialDepth}
                  low="Broad, casual connections"
                  high="Deep, intimate relationships"
                />
              </div>
            </div>

            {/* Compatibility Factors */}
            <div className="glass-strong rounded-3xl p-8 animate-glow">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                Compatibility Factors
              </h2>
              <p className="text-gray-400 mb-6">
                These factors help determine your compatibility with others in forming meaningful relationships and social circles.
              </p>
              <div className="space-y-3">
                {profile.compatibilityFactors.map((factor, index) => (
                  <div
                    key={index}
                    className="glass rounded-2xl p-4 flex items-start gap-3 hover:scale-105 transition-transform duration-300"
                  >
                    <svg className="w-6 h-6 text-purple-400 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-200">{factor}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Implementation Guide */}
            <div className="glass-strong rounded-3xl p-8 animate-glow">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                Using This in Your App
              </h2>
              <div className="space-y-4 text-gray-300">
                <div className="glass rounded-xl p-4">
                  <h3 className="font-semibold text-white mb-2">💾 Data Export</h3>
                  <p className="text-sm">Store user personality scores in your database to enable matching algorithms</p>
                </div>
                <div className="glass rounded-xl p-4">
                  <h3 className="font-semibold text-white mb-2">🔍 Compatibility Matching</h3>
                  <p className="text-sm">Use the compatibility calculation function to suggest compatible social circles</p>
                </div>
                <div className="glass rounded-xl p-4">
                  <h3 className="font-semibold text-white mb-2">👥 Group Formation</h3>
                  <p className="text-sm">Create balanced groups by mixing complementary personality traits</p>
                </div>
                <div className="glass rounded-xl p-4">
                  <h3 className="font-semibold text-white mb-2">📊 Analytics</h3>
                  <p className="text-sm">Track personality distribution in your community to optimize social features</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onRestart}
            className="px-8 py-4 glass-strong rounded-2xl hover:scale-105 transition-all duration-300 font-semibold flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Retake Test
          </button>
          <button
            onClick={() => {
              const data = JSON.stringify(profile.scores, null, 2);
              const blob = new Blob([data], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'personality-scores.json';
              a.click();
            }}
            className="px-8 py-4 gradient-bg rounded-2xl hover:scale-105 transition-all duration-300 font-semibold text-white flex items-center justify-center gap-2 shadow-lg shadow-purple-500/50"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Export Results (JSON)
          </button>
        </div>
      </div>
    </div>
  );
}

// Helper Components
function TraitBar({ label, value, description }: { label: string; value: number; description: string }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold text-white">{label}</span>
        <span className="text-purple-400 font-bold">{Math.round(value)}%</span>
      </div>
      <div className="h-3 bg-gray-800 rounded-full overflow-hidden mb-1">
        <div
          className="h-full gradient-bg transition-all duration-1000 ease-out"
          style={{ width: `${value}%` }}
        />
      </div>
      <p className="text-sm text-gray-400">{description}</p>
    </div>
  );
}

function DimensionCard({ title, score, low, high }: { title: string; score: number; low: string; high: string }) {
  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="font-semibold text-xl mb-4 text-white">{title}</h3>
      <div className="mb-4">
        <div className="h-4 bg-gray-800 rounded-full overflow-hidden relative">
          <div
            className="h-full gradient-bg transition-all duration-1000 ease-out"
            style={{ width: `${score}%` }}
          />
          <div
            className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full border-2 border-purple-500 shadow-lg"
            style={{ left: `calc(${score}% - 6px)` }}
          />
        </div>
      </div>
      <div className="flex justify-between text-sm">
        <span className={`${score < 50 ? 'text-purple-400 font-semibold' : 'text-gray-500'}`}>{low}</span>
        <span className={`${score > 50 ? 'text-purple-400 font-semibold' : 'text-gray-500'}`}>{high}</span>
      </div>
    </div>
  );
}

function AttachmentBar({ label, value, color }: { label: string; value: number; color: string }) {
  const colorClasses = {
    green: 'bg-green-500',
    yellow: 'bg-yellow-500',
    blue: 'bg-blue-500'
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold text-white">{label}</span>
        <span className="text-gray-400">{Math.round(value)}%</span>
      </div>
      <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
        <div
          className={`h-full ${colorClasses[color as keyof typeof colorClasses]} transition-all duration-1000 ease-out`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
