export function calculateStars(
  errors: number,
  skips: number,
  maxErrors = 3
): number {

  // ❌ PERDIÓ → 0 estrellas
  if (errors >= maxErrors) {
    return 0
  }

  // ⭐⭐⭐ Perfecto
  if (errors === 0 && skips === 0) {
    return 3
  }

  // ⭐⭐ Bien
  if (errors <= 1 && skips <= 1) {
    return 2
  }

  // ⭐ Justo
  return 1
}
