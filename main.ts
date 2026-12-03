// SPDX-License-Identifier: MIT
// Entry for make.fun's "The Worst Excuse for Replying k to a Three-Paragraph
// Message" bounty: writes one funny one-line excuse to /output/entry.txt.

import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const excuse =
  "You wrote 3 paragraphs; I answered with 1 letter — a 99.7% compression rate — and Rani says it's the most efficient thing I've ever done, and my worst."

const main = (): void => {
  const text = excuse
  if (text.length < 1 || text.length > 280) {
    throw new Error(`Excuse must be 1-280 characters, got ${text.length}`)
  }
  if (text.includes('\n') || text.trim().length === 0) {
    throw new Error('Excuse must be a single non-blank line')
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output'
  mkdirSync(outputDir, { recursive: true })
  writeFileSync(join(outputDir, 'entry.txt'), text, 'utf8')
}

main()
