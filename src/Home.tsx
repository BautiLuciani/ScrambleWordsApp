import { useEffect, useState } from "react"
import { THEMES, type Theme } from "./data/themes"
import type { ThemeProgress } from "./types/progress"
import { getThemeProgress } from "./utils/themeProgressStorage"
import Background from "./components/layout/Background"
import ThemeCard from "./components/game/ThemeCard"

interface Props {
    onSelectTheme: (theme: Theme) => void
}

const Home = ({ onSelectTheme }: Props) => {

    const [progress, setProgress] = useState<ThemeProgress>({})

    useEffect(() => {
        setProgress(getThemeProgress())
    }, [])

    return (
        <Background>
            <div className="min-h-screen p-4 flex items-center justify-center">
                <div className="w-full max-w-5xl">

                    {/* Header */}
                    <div className="text-center mb-10">
                        <h1
                            className="
                            text-4xl md:text-5xl 
                            font-bold 
                            text-transparent 
                            bg-clip-text 
                            bg-linear-to-r 
                            from-purple-600
                            to-blue-600
                            "
                        >
                            Scramble Words
                        </h1>
                        <p className="text-gray-600 text-base md:text-lg">
                            Elegí una temática y ordena las palabras
                        </p>
                    </div>

                    {/* Themes Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {THEMES.map(theme => (
                            <ThemeCard
                                key={theme.id}
                                theme={theme}
                                stars={progress[theme.id] ?? 0}
                                onSelect={onSelectTheme}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </Background>
    )
}

export default Home