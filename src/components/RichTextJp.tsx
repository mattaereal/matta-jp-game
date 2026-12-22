import React from 'react';
import type { ScriptLevel } from '../types/game';
import type { RubySegment } from '../utils/jpText';

export interface RichTextJpProps {
  text: string;
  scriptLevel: ScriptLevel;
  className?: string;
}

/**
 * Targeted inline ruby matcher for mixed prose (EN/ES + Japanese).
 * Matches kanji compounds (optionally preceded or interleaved with digits and 々/ヶ/ヵ)
 * followed immediately by `[reading]`, while leaving Latin text, quotes, punctuation,
 * and normal prose brackets untouched.
 */
const INLINE_RUBY_RE =
  /([0-9０-９]*[\u4e00-\u9faf々ヶヵ][0-9０-９\u4e00-\u9faf々ヶヵ]*)\[([^\]]+)\]/g;

function parseInlineRubySegments(text: string): RubySegment[] {
  if (!text.includes('[')) {
    return [{ text }];
  }

  const segments: RubySegment[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(INLINE_RUBY_RE)) {
    const matchIndex = match.index ?? 0;
    if (matchIndex > lastIndex) {
      segments.push({ text: text.slice(lastIndex, matchIndex) });
    }
    segments.push({ text: match[1], reading: match[2] });
    lastIndex = matchIndex + match[0].length;
  }

  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex) });
  }
  return segments;
}

export const RichTextJp: React.FC<RichTextJpProps> = ({
  text,
  scriptLevel,
  className,
}) => {
  const segments = parseInlineRubySegments(text);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (!seg.reading) {
          return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
        }
        if (scriptLevel === 'kanji') {
          return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
        }
        if (scriptLevel === 'kana') {
          return <React.Fragment key={idx}>{seg.reading}</React.Fragment>;
        }
        // 'furigana' and 'romaji': render furigana over kanji inside prose notes
        return (
          <ruby key={idx} className="rich-jp-ruby">
            {seg.text}
            <rp>(</rp>
            <rt>{seg.reading}</rt>
            <rp>)</rp>
          </ruby>
        );
      })}
    </span>
  );
};
