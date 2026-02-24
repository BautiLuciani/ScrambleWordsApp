import Background from "./components/layout/Background"
import { Button } from "./components/ui/button"
import type { GameResult } from "./types/game"

interface Props {
  result: GameResult
  onPlayAgain: () => void
  onBackHome: () => void
}

const Results = ({ result, onPlayAgain, onBackHome }: Props) => {
  return (
    <Background>
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md mx-auto bg-white/80 backdrop-blur-sm rounded-xl shadow-xl p-8 text-center">

          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            ¡Resultados!
          </h1>

          {/* Stars */}
          <div className="flex justify-center gap-2 text-3xl text-yellow-400 mb-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <span
                key={i}
                className={i < result.stars ? "opacity-100" : "opacity-30"}
              >
                ⭐
              </span>
            ))}
          </div>

          {/* Stats */}
          <div className="space-y-3 mb-8 text-gray-700">
            <p>✅ Palabras correctas: <strong>{result.points} / {result.totalWords}</strong></p>
            <p>❌ Errores: <strong>{result.errors}</strong></p>
            <p>⏭️ Skips: <strong>{result.skips}</strong></p>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3">
            <Button onClick={onPlayAgain}>
              Jugar de nuevo
            </Button>

            <Button variant="outline" onClick={onBackHome}>
              Volver a temáticas
            </Button>
          </div>

        </div>
      </div>
    </Background>
  )
}

export default Results