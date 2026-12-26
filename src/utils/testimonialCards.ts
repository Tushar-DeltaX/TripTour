export interface TestimonialCardData {
  id: string
  image: string
  teaser: string
  fullQuote: string
  author: string
  journey: string
  year: string
}

const CARD_W = 1040
const CARD_H = 680

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ')
  const lines: string[] = []
  let line = ''

  for (const word of words) {
    const test = line ? `${line} ${word}` : word
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line)
      line = word
    } else {
      line = test
    }
  }
  if (line) lines.push(line)
  return lines
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

/**
 * Renders a photo with a subtle bottom dark scrim, short quote teaser, and
 * traveler name directly onto a crisp 2x canvas data URL for StackedCarousel.
 */
export async function renderTestimonialCard(
  item: TestimonialCardData
): Promise<string> {
  const img = await loadImage(item.image)
  const canvas = document.createElement('canvas')
  canvas.width = CARD_W
  canvas.height = CARD_H
  const ctx = canvas.getContext('2d')
  if (!ctx) return item.image

  // Cover-crop photo cleanly
  const imgRatio = img.width / img.height
  const boxRatio = CARD_W / CARD_H
  let sx = 0
  let sy = 0
  let sw = img.width
  let sh = img.height
  if (imgRatio > boxRatio) {
    sw = img.height * boxRatio
    sx = (img.width - sw) / 2
  } else {
    sh = img.width / boxRatio
    sy = (img.height - sh) / 2
  }
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, CARD_W, CARD_H)

  // Subtle dark bottom gradient scrim for effortless legibility
  const grad = ctx.createLinearGradient(0, CARD_H * 0.36, 0, CARD_H)
  grad.addColorStop(0, 'rgba(12, 11, 10, 0)')
  grad.addColorStop(0.55, 'rgba(12, 11, 10, 0.48)')
  grad.addColorStop(1, 'rgba(12, 11, 10, 0.86)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, CARD_W, CARD_H)

  // Delicate quote teaser
  const padX = 56
  ctx.fillStyle = '#ffffff'
  ctx.font = 'italic 46px "Instrument Serif", Georgia, serif'
  const lines = wrapText(ctx, `“${item.teaser}”`, CARD_W - padX * 2).slice(0, 2)

  const bottomMetaY = CARD_H - 52
  const lineHeight = 54
  const startY = bottomMetaY - 48 - (lines.length - 1) * lineHeight

  lines.forEach((line, i) => {
    ctx.fillText(line, padX, startY + i * lineHeight)
  })

  // Crisp traveler name + journey tag
  ctx.fillStyle = 'rgba(255, 255, 255, 0.94)'
  ctx.font = '500 23px "Inter", system-ui, sans-serif'
  ctx.fillText(item.author, padX, bottomMetaY)

  const nameWidth = ctx.measureText(item.author).width
  ctx.fillStyle = 'rgba(255, 255, 255, 0.68)'
  ctx.font = '400 20px "Inter", system-ui, sans-serif'
  ctx.fillText(`  ·  ${item.journey}`, padX + nameWidth, bottomMetaY)

  return canvas.toDataURL('image/jpeg', 0.9)
}
