export type QuizScreen =
  | 'landing'
  | 'snow-photo'
  | 'joel-intro'
  | 'rob-intro'
  | 'q1-energy'
  | 'q2-nye'
  | 'q3-brunch'
  | 'q4-prophecy'
  | 'q5-acceptance'
  | 'verdict'
  | 'rsvp'
  | 'guest-list'
  | 'admin';

export interface QuizState {
  currentScreen: QuizScreen;
  answers: {
    energyLoadout: string;
    nyeArchetype: string;
    brunchAlignment: string;
    prophecy2026: string;
    acceptance: string;
  };
  tiles: string[];
}