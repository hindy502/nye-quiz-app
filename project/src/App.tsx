import { useState, useEffect } from 'react';
import LandingScreen from './components/LandingScreen';
import SnowPhoto from './components/SnowPhoto';
import CharacterIntro from './components/CharacterIntro';
import QuizQuestion from './components/QuizQuestion';
import VerdictCard from './components/VerdictCard';
import RsvpForm from './components/RsvpForm';
import GuestList from './components/GuestList';
import AdminPanel from './components/AdminPanel';
import { questions } from './data/questions';
import { QuizScreen } from './types/quiz';
import { QuizAnswers } from './lib/supabase';

const ADMIN_SECRET = 'rejuvenation2026';

function App() {
  const [currentScreen, setCurrentScreen] = useState<QuizScreen>('landing');
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({});

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const adminParam = params.get('admin');

    if (adminParam === ADMIN_SECRET) {
      setCurrentScreen('admin');
    }
  }, []);

  const handleAnswer = (key: keyof QuizAnswers, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentScreen('landing');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'landing':
        return <LandingScreen onBegin={() => setCurrentScreen('snow-photo')} />;

      case 'snow-photo':
        return <SnowPhoto onNext={() => setCurrentScreen('joel-intro')} />;

      case 'joel-intro':
        return (
          <CharacterIntro
            character="joel"
            onNext={() => setCurrentScreen('rob-intro')}
          />
        );

      case 'rob-intro':
        return (
          <CharacterIntro
            character="rob"
            onNext={() => setCurrentScreen('q1-energy')}
          />
        );

      case 'q1-energy':
        return (
          <QuizQuestion
            {...questions.q1}
            onAnswer={(value) => {
              handleAnswer('energy_loadout', value);
              setCurrentScreen('q2-nye');
            }}
          />
        );

      case 'q2-nye':
        return (
          <QuizQuestion
            {...questions.q2}
            onAnswer={(value) => {
              handleAnswer('nye_archetype', value);
              setCurrentScreen('q3-brunch');
            }}
          />
        );

      case 'q3-brunch':
        return (
          <QuizQuestion
            {...questions.q3}
            onAnswer={(value) => {
              handleAnswer('brunch_alignment', value);
              setCurrentScreen('q4-prophecy');
            }}
          />
        );

      case 'q4-prophecy':
        return (
          <QuizQuestion
            {...questions.q4}
            onAnswer={(value) => {
              handleAnswer('prophecy_2026', value);
              setCurrentScreen('q5-acceptance');
            }}
          />
        );

      case 'q5-acceptance':
        return (
          <QuizQuestion
            {...questions.q5}
            onAnswer={() => {
              setCurrentScreen('verdict');
            }}
          />
        );

      case 'verdict':
        return <VerdictCard onContinue={() => setCurrentScreen('rsvp')} />;

      case 'rsvp':
        return (
          <RsvpForm
            answers={answers as QuizAnswers}
            onSuccess={() => setCurrentScreen('guest-list')}
          />
        );

      case 'guest-list':
        return <GuestList onTakeQuiz={handleReset} />;

      case 'admin':
        return <AdminPanel onBack={() => setCurrentScreen('guest-list')} />;

      default:
        return <LandingScreen onBegin={() => setCurrentScreen('snow-photo')} />;
    }
  };

  return <div className="antialiased">{renderScreen()}</div>;
}

export default App;