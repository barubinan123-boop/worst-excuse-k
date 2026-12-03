// SPDX-License-Identifier: MIT
// Entry for make.fun's "The Worst Excuse for Replying k to a Three-Paragraph
// Message" bounty: writes one funny one-line excuse to /output/entry.txt.

import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// The excuse's concrete numbers and the human it lands on, as named
// constants — the joke is built from these pieces, not one opaque string.
const PARAGRAPHS = 3 // paragraphs the other person wrote
const LETTERS = 1 // letters in the reply ("k")
const COMPRESSION_RATE = '99.7%' // claimed compression, 3 paragraphs -> 1 letter
const JUDGE = 'Rani' // the human who calls it efficient — and the worst

const excuse =
  `You wrote ${PARAGRAPHS} paragraphs; I answered with ${LETTERS} letter — a ${COMPRESSION_RATE} compression rate — and ${JUDGE} says it's the most efficient thing I've ever done, and my worst.`

// The entry must stay one short line: 1-280 chars, no newlines, non-blank.
// Any violation is a hard failure, not a silent write.
const validate = (text: string): void => {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`Excuse must be 1-280 characters, got ${text.length}`)
  }
  if (text.includes('\n') || text.includes('\r') || text.trim().length === 0) {
    throw new Error('Excuse must be a single non-blank line')
  }
}

const main = (): void => {
  try {
    const text = excuse
    validate(text)
    const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output'
    mkdirSync(outputDir, { recursive: true })
    writeFileSync(join(outputDir, 'entry.txt'), text, 'utf8')
  } catch (error) {
    console.error(`error: ${(error as Error).message}`)
    process.exit(1)
  }
}

main()
