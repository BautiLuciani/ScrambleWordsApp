import type { Theme } from "@/data/themes"
import { Card, CardContent } from "../ui/card"

interface Props {
  theme: Theme
  stars?: number // 0 a 3 (mock por ahora)
  onSelect: (theme: Theme) => void
}

const ThemeCard = ({ theme, stars = 0, onSelect }: Props) => {
  return (
    <Card
      onClick={() => onSelect(theme)}
      className="
        bg-linear-to-r 
      from-purple-300 
      to-indigo-200
        border-0
        shadow-md
        transition-all
        duration-300
        hover:-translate-y-2
        hover:scale-[1.02]
        hover:shadow-purple-400/40
        animate-fade-in
      "
    >
      <CardContent className="p-8 flex flex-col items-center justify-center text-center gap-4">

        {/* Icon */}
        <div className="text-5xl select-none">
          {theme.icon}
        </div>

        {/* Name */}
        <h2 className="text-gray-800 font-semibold">
          {theme.name}
        </h2>

        {/* Stars */}
        <div className="flex gap-1 text-yellow-400 text-lg">
          {Array.from({ length: 3 }).map((_, index) => (
            <span key={index} className={index < stars ? "opacity-100" : "opacity-30"}>
              ⭐
            </span>
          ))}
        </div>

      </CardContent>
    </Card>
  )
}

export default ThemeCard

