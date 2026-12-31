export interface ScrambleWordsState {
  currentWord: string | null;
  errorCounter: number;
  guess: string;
  isGameOver: boolean;
  maxAllowErrors: number;
  maxSkips: number;
  points: number;
  scrambledWord: string;
  skipCounter: number;
  totalWords: number;
  words: string[];
}

const GAME_WORDS = [
  'REACT',
  'JAVASCRIPT',
  'TYPESCRIPT',
  'HTML',
  'ANGULAR',
  'SOLID',
  'NODE',
  'VUEJS',
  'SVELTE',
  'EXPRESS',
  'MONGODB',
  'POSTGRES',
  'DOCKER',
  'KUBERNETES',
  'WEBPACK',
  'VITE',
  'TAILWIND',
];

export type ScrambleWordsAction =
| { type: "SET_GUESS", payload: string }
| { type: "CHECK_ANSWER" }
| { type: "SKIP_WORD"}
| { type: "NOT_IMPLEMENTED_YET"}

// Esta función mezcla el arreglo para que siempre sea aleatorio
const shuffleArray = (array: string[]) => {
  return array.sort(() => Math.random() - 0.5);
};

// Esta función mezcla las letras de la palabra
const scrambleWord = (word: string = '') => {
  return word
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('');
};

const nextWord = (words: string[], currentWord: string): string | null => {
  const currentWordIndex = words.findIndex(word => word === currentWord);
  const numberOfWords = words.length

  if (currentWordIndex > numberOfWords) return null;

  const newIndex = currentWordIndex + 1;
  if (newIndex >= numberOfWords) return null;

  const newWord = words[newIndex]
  return newWord;
  }

export const getInitialState = (): ScrambleWordsState => {
  const shuffledWords = shuffleArray([...GAME_WORDS]);

  return {
    currentWord: shuffledWords[0],
    errorCounter: 0,
    guess: '',
    isGameOver: false,
    maxAllowErrors: 3,
    maxSkips: 3,
    points: 0,
    scrambledWord: scrambleWord(shuffledWords[0]),
    skipCounter: 0,
    words: shuffledWords,
    totalWords: shuffledWords.length
  }
}

export const scrambleWordReducer = (state: ScrambleWordsState, action: ScrambleWordsAction): ScrambleWordsState => {
  switch(action.type) {
    case 'SET_GUESS':
      return {
        ...state,
        guess: action.payload.trim().toUpperCase()
      }
    case 'CHECK_ANSWER':
      if (state.guess === state.currentWord) {
        const newWord = nextWord(state.words, state.currentWord);

        return {
          ...state,
          points: state.points + 1,
          guess: '',
          currentWord:  nextWord(state.words, state.currentWord),
          scrambledWord: scrambleWord( nextWord(state.words, state.currentWord)?.toString())
        }
      }

      return {
        ...state,
        guess: '',
        errorCounter: state.errorCounter + 1,
        isGameOver: (state.errorCounter + 1) >= state.maxAllowErrors,
        currentWord: nextWord(state.words, state.currentWord || ''),
        scrambledWord: scrambleWord(nextWord(state.words, state.currentWord || '')?.toString())
      }
    
    case 'SKIP_WORD':
      const newWord = nextWord(state.words, state.currentWord || '');

      return {
        ...state,
        guess: '',
        skipCounter: state.skipCounter + 1,
        currentWord: newWord,
        scrambledWord: scrambleWord(newWord?.toString())
      }

    default:
      return state;
  }
}