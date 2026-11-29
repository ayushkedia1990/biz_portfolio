export function mix(first: string, second: string, weight: number): string {
  const left = parseColor(first)
  const right = parseColor(second)
  const ratio = Math.min(1, Math.max(0, weight))
  const channels = left.channels.map((channel, index) =>
    Math.round(channel * (1 - ratio) + (right.channels[index] ?? channel) * ratio),
  )
  return `rgb(${channels.join(' ')})`
}

export function luminance(color: string): number {
  const parsed = parseColor(color)
  const channels = parsed.channels.map((channel) => {
    const composited = channel * parsed.opacity + 255 * (1 - parsed.opacity)
    const normalized = composited / 255
    return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * (channels[0] ?? 0) + 0.7152 * (channels[1] ?? 0) + 0.0722 * (channels[2] ?? 0)
}

export function contrastRatio(first: string, second: string): number {
  const background = parseColor(second)
  const foreground = parseColor(first)
  const opaqueBackground = background.channels.map(
    (channel) => channel * background.opacity + 255 * (1 - background.opacity),
  )
  const compositedForeground = foreground.channels.map(
    (channel, index) =>
      channel * foreground.opacity + (opaqueBackground[index] ?? 255) * (1 - foreground.opacity),
  )
  const values = [
    luminanceFromChannels(compositedForeground),
    luminanceFromChannels(opaqueBackground),
  ].sort((a, b) => b - a)
  return ((values[0] ?? 0) + 0.05) / ((values[1] ?? 0) + 0.05)
}

function luminanceFromChannels(channels: number[]): number {
  const linear = channels.map((channel) => {
    const normalized = channel / 255
    return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * (linear[0] ?? 0) + 0.7152 * (linear[1] ?? 0) + 0.0722 * (linear[2] ?? 0)
}

function parseColor(color: string): { channels: [number, number, number]; opacity: number } {
  const match = color.trim().match(/^#?([\da-f]{3}|[\da-f]{6})$/i)
  if (match?.[1]) {
    const value = match[1].length === 3 ? [...match[1]].map((digit) => digit + digit).join('') : match[1]
    return {
      channels: [
        Number.parseInt(value.slice(0, 2), 16),
        Number.parseInt(value.slice(2, 4), 16),
        Number.parseInt(value.slice(4, 6), 16),
      ],
      opacity: 1,
    }
  }
  const rgb = color.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)$/i)
  if (!rgb) throw new Error(`Unsupported color format: ${color}`)
  return {
    channels: [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])],
    opacity: rgb[4] === undefined ? 1 : Number(rgb[4]),
  }
}
