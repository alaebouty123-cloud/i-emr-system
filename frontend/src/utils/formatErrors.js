export function formatApiErrors(data) {
  if (!data) return 'Une erreur est survenue.'
  if (typeof data === 'string') return data
  if (data.detail) return String(data.detail)

  const lines = []
  Object.entries(data).forEach(([key, value]) => {
    const label = key.replace(/_/g, ' ')
    if (Array.isArray(value)) {
      lines.push(`${label}: ${value.join(', ')}`)
    } else if (typeof value === 'object') {
      lines.push(`${label}: ${formatApiErrors(value)}`)
    } else {
      lines.push(`${label}: ${value}`)
    }
  })
  return lines.length ? lines.join(' · ') : 'Une erreur est survenue.'
}
