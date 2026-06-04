import { useState } from 'react';
import { saveOnboarding } from '../store';
import { getTheme } from '../themes';

const QUESTIONS = [
  {
    key: 'age',
    question: 'How old are you?',
    options: ['Under 16', '16-18', '19-22', '23+'],
    emojis: ['🧒', '👦', '🧑', '👤'],
  },
  {
    key: 'gender',
    question: 'How do you identify?',
    options: ['Male', 'Female', 'Non-binary', 'Prefer not to say'],
    emojis: ['♂️', '♀️', '⚧', '✨'],
  },
  {
    key: 'style',
    question: "What's your style?",
    options: ['Streetwear', 'Minimalist', 'Preppy', 'Y2K', 'Luxury', 'Casual'],
    emojis: ['🏙️', '◽', '🎓', '💿', '💎', '☀️'],
    hasSkip: true,
  },
];

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [exiting, setExiting] = useState(false);
  const [entering, setEntering] = useState(false);

  const q = QUESTIONS[step];
  const isLast = step === QUESTIONS.length - 1;

  function select(value) {
    const newAnswers = { ...answers, [q.key]: value };
    setAnswers(newAnswers);
    setExiting(true);
    setTimeout(() => {
      if (isLast) {
        const finalAnswers = value === 'skip' ? { ...newAnswers, style: 'skip' } : newAnswers;
        saveOnboarding(finalAnswers);
        onComplete(finalAnswers);
      } else {
        setStep(s => s + 1);
        setExiting(false);
        setEntering(true);
        setTimeout(() => setEntering(false), 400);
      }
    }, 200);
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #0f0f0f 0%, #1a1a1a 100%)',
      display: 'flex',
      flexDirection: 'column',
      padding: '0 24px',
    }}>
      {/* Header */}
      <div style={{ paddingTop: '60px', paddingBottom: '40px', textAlign: 'center' }}>
        <div style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: '800',
          fontSize: '26px',
          letterSpacing: '0.15em',
          color: '#ffffff',
          marginBottom: '4px',
        }}>SAVEDIT</div>
        <div style={{ color: '#555', fontSize: '13px', letterSpacing: '0.05em' }}>
          LET'S PERSONALIZE YOUR EXPERIENCE
        </div>
      </div>

      {/* Progress dots */}
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginBottom: '48px' }}>
        {QUESTIONS.map((_, i) => (
          <div key={i} style={{
            width: i === step ? '24px' : '8px',
            height: '8px',
            borderRadius: '4px',
            background: i <= step ? '#ffffff' : '#333',
            transition: 'all 0.3s ease',
          }} />
        ))}
      </div>

      {/* Question */}
      <div style={{
        opacity: exiting ? 0 : 1,
        transform: exiting ? 'translateY(-10px)' : 'translateY(0)',
        transition: 'all 0.2s ease',
        flex: 1,
      }}>
        <h2 style={{
          color: '#ffffff',
          fontFamily: "'Inter', sans-serif",
          fontWeight: '700',
          fontSize: '28px',
          marginBottom: '32px',
          lineHeight: 1.2,
          textAlign: 'center',
        }}>{q.question}</h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {q.options.map((opt, i) => (
            <button
              key={opt}
              onClick={() => select(opt)}
              style={{
                background: '#1e1e1e',
                border: '1px solid #2a2a2a',
                borderRadius: '16px',
                padding: '20px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                color: '#ffffff',
                fontSize: '17px',
                fontWeight: '600',
                fontFamily: "'Inter', sans-serif",
                textAlign: 'left',
                transition: 'all 0.15s ease',
                animationDelay: `${i * 0.06}s`,
                animation: entering ? 'fadeIn 0.4s ease both' : undefined,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#2a2a2a';
                e.currentTarget.style.borderColor = '#444';
                e.currentTarget.style.transform = 'scale(1.01)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = '#1e1e1e';
                e.currentTarget.style.borderColor = '#2a2a2a';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <span style={{ fontSize: '22px' }}>{q.emojis[i]}</span>
              <span>{opt}</span>
            </button>
          ))}

          {q.hasSkip && (
            <button
              onClick={() => select('skip')}
              style={{
                background: 'transparent',
                padding: '16px',
                color: '#555',
                fontSize: '14px',
                fontFamily: "'Inter', sans-serif",
                letterSpacing: '0.05em',
                textDecoration: 'underline',
                textDecorationColor: '#333',
              }}
            >
              Skip — show me the classic theme
            </button>
          )}
        </div>
      </div>

      <div style={{ height: '40px' }} />
    </div>
  );
}
