import { getNextWordState, shuffleArray } from "@/utils/scrambleHelpers";

export interface ScrambleWordState {
    words: string[];
    currentWord: string;
    scrambledWord: string;
    guess: string;
    points: number;
    errorCounter: number;
    maxAllowErrors: number;
    skipCounter: number;
    maxSkips: number;
    isGameOver: boolean;
    totalWords: number
}

export type ScrambleWordActions =
    | { type: "SET_GUESS", payload: string }
    | { type: "CHECK_ANSWER" }
    | { type: "SKIP_WORD" }
    | { type: "START_NEW_GAME", payload: { words: string[] } }

export const getInitialState = (words: string[]): ScrambleWordState => {
    const shuffledWords = shuffleArray(words)

    const { currentWord, scrambledWord, isGameOver } =
        getNextWordState(shuffledWords)

    return {
        words: shuffledWords,
        currentWord,
        scrambledWord,
        guess: "",
        points: 0,
        errorCounter: 0,
        maxAllowErrors: 3,
        skipCounter: 0,
        maxSkips: 3,
        isGameOver,
        totalWords: shuffledWords.length
    }
}

const scrambleWordReducer = (
    state: ScrambleWordState,
    action: ScrambleWordActions
): ScrambleWordState => {

    switch (action.type) {

        case "SET_GUESS":
            return {
                ...state,
                guess: action.payload.trim().toUpperCase()
            }

        case "CHECK_ANSWER": {
            if (state.guess === state.currentWord) {
                const remainingWords = state.words.slice(1)
                const next = getNextWordState(remainingWords)

                return {
                    ...state,
                    points: state.points + 1,
                    words: remainingWords,
                    guess: "",
                    ...next
                }
            }

            const errors = state.errorCounter + 1

            return {
                ...state,
                errorCounter: errors,
                guess: "",
                isGameOver: errors >= state.maxAllowErrors
            }
        }

        case "SKIP_WORD": {
            if (state.skipCounter >= state.maxSkips) return state

            const remainingWords = state.words.slice(1)
            const next = getNextWordState(remainingWords)

            return {
                ...state,
                skipCounter: state.skipCounter + 1,
                words: remainingWords,
                guess: "",
                ...next
            }
        }

        case "START_NEW_GAME":
            return getInitialState(action.payload.words)

        default:
            return state
    }
}

export default scrambleWordReducer