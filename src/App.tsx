import { useState } from "react"
import type { Theme } from "./data/themes"
import Home from "./Home"
import { ScrambleWords } from "./ScrambleWords"
import type { GameResult } from "./types/game"
import Results from "./Results"
import { saveThemeProgress } from "./utils/themeProgressStorage"

type GamePhase = "HOME" | "PLAYING" | "RESULTS"

const App = () => {
    const [phase, setPhase] = useState<GamePhase>("HOME")
    const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null)
    const [lastResult, setLastResult] = useState<GameResult | null>(null)

    const handleGameFinished = (result: GameResult) => {
        saveThemeProgress(result.themeId, result.stars)
        setLastResult(result)
        setPhase("RESULTS")
    }

    switch (phase) {
        case "HOME":
            return (
                <Home
                    onSelectTheme={(theme) => {
                        setSelectedTheme(theme)
                        setPhase("PLAYING")
                    }}
                />
            )

        case "PLAYING":
            return (
                <ScrambleWords
                    theme={selectedTheme!}
                    onExit={() => setPhase("HOME")}
                    onFinish={handleGameFinished}
                />
            )

        case "RESULTS":
            return (
                <Results
                    result={lastResult!}
                    onPlayAgain={() => setPhase("PLAYING")}
                    onBackHome={() => setPhase("HOME")}
                />
            )
    }

}

export default App
