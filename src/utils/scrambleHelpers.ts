export const shuffleArray = <T>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5)
}

export const scrambleWord = (word: string = ""): string => {
  return word
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("")
}

export const getNextWordState = (words: string[]) => {
  if (words.length === 0) {
    return {
      currentWord: "",
      scrambledWord: "",
      isGameOver: true
    }
  }

  return {
    currentWord: words[0],
    scrambledWord: scrambleWord(words[0]),
    isGameOver: false
  }
}
