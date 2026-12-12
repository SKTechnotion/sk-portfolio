import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const readJson = (file) =>
  JSON.parse(readFileSync(path.join(root, 'src', 'data', file), 'utf8'))

const site = readJson('site.json')
const skillsData = readJson('skills.json')
const experience = readJson('experience.json')
const projects = readJson('projects.json')

const PAGE_W = 595.28
const PAGE_H = 841.89
const MARGIN = 48
const CONTENT_W = PAGE_W - MARGIN * 2
const BOTTOM = 54

const ink = rgb(0.06, 0.09, 0.16)
const muted = rgb(0.32, 0.36, 0.44)
const faint = rgb(0.48, 0.52, 0.58)
const accent = rgb(0.31, 0.27, 0.9)
const cyan = rgb(0.02, 0.55, 0.65)
const line = rgb(0.84, 0.87, 0.91)

const doc = await PDFDocument.create()
const bold = await doc.embedFont(StandardFonts.HelveticaBold)
const regular = await doc.embedFont(StandardFonts.Helvetica)

let page
let y

function newPage() {
  page = doc.addPage([PAGE_W, PAGE_H])
  y = PAGE_H - 54
}

function wrap(value, font, size, maxWidth) {
  const words = value.split(/\s+/).filter(Boolean)
  const lines = []
  let current = ''

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word
    if (font.widthOfTextAtSize(candidate, size) > maxWidth && current) {
      lines.push(current)
      current = word
    } else {
      current = candidate
    }
  }
  if (current) lines.push(current)
  return lines
}

function paragraph(value, { size = 8.8, font = regular, color = muted, lead = 1.5, gap = 0, indent = 0 } = {}) {
  const lineHeight = size * lead
  const lines = wrap(value, font, size, CONTENT_W - indent)
  for (const item of lines) {
    if (y - lineHeight < BOTTOM) newPage()
    page.drawText(item, { x: MARGIN + indent, y, size, font, color })
    y -= lineHeight
  }
  y -= gap
}

function sectionHeader(title) {
  if (y - 36 < BOTTOM) newPage()
  y -= 4
  page.drawText(title.toUpperCase(), { x: MARGIN, y, size: 8.5, font: bold, color: accent })
  y -= 7
  page.drawLine({
    start: { x: MARGIN, y },
    end: { x: PAGE_W - MARGIN, y },
    thickness: 0.7,
    color: line,
  })
  y -= 15
}

function bullet(value) {
  const size = 8.7
  const lineHeight = 11.6
  const indent = 11
  const lines = wrap(value, regular, size, CONTENT_W - indent)

  lines.forEach((item, index) => {
    if (y - lineHeight < BOTTOM) newPage()
    if (index === 0) {
      page.drawText('•', { x: MARGIN + 1, y, size, font: regular, color: accent })
    }
    page.drawText(item, { x: MARGIN + indent, y, size, font: regular, color: muted })
    y -= lineHeight
  })
}

function skillRow(label, values) {
  const size = 8.2
  const lineHeight = 11.2
  const labelText = `${label}`
  const labelWidth = bold.widthOfTextAtSize(labelText, size)
  const gap = 8
  const firstWidth = CONTENT_W - labelWidth - gap

  if (y - lineHeight < BOTTOM) newPage()

  page.drawText(labelText, { x: MARGIN, y, size, font: bold, color: ink })

  const words = values.split(/\s+/)
  const lines = []
  let current = ''
  let maxWidth = firstWidth

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word
    if (regular.widthOfTextAtSize(candidate, size) > maxWidth && current) {
      lines.push(current)
      current = word
      maxWidth = CONTENT_W - 12
    } else {
      current = candidate
    }
  }
  if (current) lines.push(current)

  page.drawText(lines[0] ?? '', {
    x: MARGIN + labelWidth + gap,
    y,
    size,
    font: regular,
    color: muted,
  })
  y -= lineHeight

  for (const remainder of lines.slice(1)) {
    if (y - lineHeight < BOTTOM) newPage()
    page.drawText(remainder, { x: MARGIN + 12, y, size, font: regular, color: muted })
    y -= lineHeight
  }
}

// ---------- Page 1 header ----------
newPage()
page.drawRectangle({ x: 0, y: PAGE_H - 7, width: PAGE_W, height: 7, color: accent })
page.drawRectangle({ x: 0, y: PAGE_H - 7, width: PAGE_W * 0.42, height: 7, color: cyan })

page.drawText(site.name.toUpperCase(), {
  x: MARGIN,
  y: PAGE_H - 62,
  size: 25,
  font: bold,
  color: ink,
})
y = PAGE_H - 80
page.drawText(site.title.toUpperCase(), {
  x: MARGIN,
  y,
  size: 9.5,
  font: bold,
  color: accent,
})
y -= 16

page.drawText(`${site.email}   •   ${site.phone}   •   ${site.location}`, {
  x: MARGIN,
  y,
  size: 8.6,
  font: regular,
  color: muted,
})
y -= 12
page.drawText(`${site.linkedin}   •   ${site.experience} of experience`, {
  x: MARGIN,
  y,
  size: 8,
  font: regular,
  color: faint,
})
y -= 12

page.drawLine({
  start: { x: MARGIN, y },
  end: { x: PAGE_W - MARGIN, y },
  thickness: 0.8,
  color: line,
})
y -= 20

sectionHeader('Professional Summary')
paragraph(
  'Senior Full Stack Developer with 10+ years of experience transforming ideas into scalable digital products across web, mobile, enterprise, and AI-powered applications. Experienced in Angular, Ionic, React, React Native, Node.js, TypeScript, and ASP.NET Core — with end-to-end ownership of frontend engineering, backend architecture, databases, payments, cloud integrations, and production delivery.',
  { color: ink, gap: 4 },
)

sectionHeader('Core Skills')
for (const group of skillsData.groups) {
  skillRow(group.label, group.skills.map((skill) => skill.name).join(' · '))
}
if (y - 13 < BOTTOM) newPage()
page.drawText('Additional Expertise', { x: MARGIN, y, size: 8.2, font: bold, color: ink })
y -= 11.2
paragraph(skillsData.expertise.join(' · '), { size: 8.2, color: muted })

// ---------- Experience ----------
sectionHeader('Professional Experience')
experience.forEach((job, index) => {
  if (y - 50 < BOTTOM) newPage()

  const durationWidth = regular.widthOfTextAtSize(job.duration, 8)
  page.drawText(job.role, { x: MARGIN, y, size: 10.2, font: bold, color: ink })
  page.drawText(job.duration, {
    x: PAGE_W - MARGIN - durationWidth,
    y: y + 1,
    size: 8,
    font: regular,
    color: faint,
  })
  y -= 12.5

  page.drawText(job.company, { x: MARGIN, y, size: 8.8, font: bold, color: accent })
  const locationWidth = regular.widthOfTextAtSize(job.location, 7.8)
  page.drawText(job.location, {
    x: PAGE_W - MARGIN - locationWidth,
    y,
    size: 7.8,
    font: regular,
    color: faint,
  })
  y -= 13

  if (job.summary) {
    paragraph(job.summary, { size: 8.4, color: muted, gap: 2 })
  }

  for (const item of job.responsibilities) {
    bullet(item)
  }

  if (job.stack.length > 0) {
    if (y - 12 < BOTTOM) newPage()
    paragraph(`Tools: ${job.stack.join(', ')}`, { size: 7.6, color: faint, gap: 2 })
  }

  if (index < experience.length - 1) y -= 7
})

// ---------- Selected work ----------
sectionHeader('Selected Project Experience')
for (const project of projects.filter((item) => item.featured)) {
  if (y - 34 < BOTTOM) newPage()
  page.drawText(project.title, { x: MARGIN, y, size: 9, font: bold, color: ink })
  y -= 11
  paragraph(project.description, { size: 8.2, color: muted, gap: 4 })
}

sectionHeader('Availability')
paragraph(
  `${site.availability}. Based in ${site.location}, open to remote and international collaboration. References and detailed project walkthroughs available on request.`,
  { size: 8.4, color: muted },
)

// ---------- Footers ----------
const pages = doc.getPages()
pages.forEach((currentPage, index) => {
  const footer = 'Shilpesh K. Patel  ·  Senior Full Stack Developer'
  currentPage.drawLine({
    start: { x: MARGIN, y: 44 },
    end: { x: PAGE_W - MARGIN, y: 44 },
    thickness: 0.5,
    color: line,
  })
  currentPage.drawText(footer, {
    x: MARGIN,
    y: 32,
    size: 7,
    font: regular,
    color: faint,
  })
  const label = `${index + 1} / ${pages.length}`
  currentPage.drawText(label, {
    x: PAGE_W - MARGIN - regular.widthOfTextAtSize(label, 7),
    y: 32,
    size: 7,
    font: regular,
    color: faint,
  })
})

const bytes = await doc.save()
const output = path.join(root, 'public', 'Shilpesh-K-Patel-Resume.pdf')
writeFileSync(output, bytes)
console.log(`Resume generated: ${output} (${pages.length} page${pages.length > 1 ? 's' : ''})`)
