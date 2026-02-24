import type { ThemeProgress } from "@/types/progress"

const STORAGE_KEY = "scramble_words_progress"

export const getThemeProgress = (): ThemeProgress => {
    const data = localStorage.getItem(STORAGE_KEY)
    if (!data) return {}
    return JSON.parse(data)
}

export const saveThemeProgress = (
    themeId: string,
    stars: number
) => {
    const progress = getThemeProgress()

    const previousStars = progress[themeId] ?? 0

    // Solo guardamos si es mejor resultado
    if (stars > previousStars) {
        progress[themeId] = stars
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    }
}
