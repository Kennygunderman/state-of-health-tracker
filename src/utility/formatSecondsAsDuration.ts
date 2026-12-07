export const formatSecondsAsDuration = (totalSeconds: number): string => {
  // Round to the nearest whole second to avoid fractional seconds that could
  // cause a "seconds" value of 60 after modulo (e.g., 7:59.6 → 7:60).
  const roundedSeconds = Math.round(totalSeconds)
  const minutes = Math.floor(roundedSeconds / 60)
  const seconds = roundedSeconds % 60

  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}
