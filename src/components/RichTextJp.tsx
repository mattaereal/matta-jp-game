import React from 'react';
import type { ScriptLevel } from '../types/game';
import { INLINE_RUBY_RE, type RubySegment } from '../utils/jpText';
import { KanjiToken } from './KanjiPeek';

export interface RichTextJpProps {
  text: string;
  scriptLevel: ScriptLevel;
  className?: string;
  /** Enable interactive hover/click kanji inspector on kanji segments (default: true; set false inside <button>) */
  interactiveKanji?: boolean;
}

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
  interactiveKanji = true,
}) => {
  const segments = parseInlineRubySegments(text);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (!seg.reading) {
          return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
        }
        if (scriptLevel === 'kana') {
          return <React.Fragment key={idx}>{seg.reading}</React.Fragment>;
        }
        if (scriptLevel === 'kanji') {
          if (!interactiveKanji) {
            return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
          }
          return (
            <KanjiToken key={idx} kanji={seg.text} reading={seg.reading}>
              {seg.text}
            </KanjiToken>
          );
        }
        // 'furigana' and 'romaji': render furigana over kanji inside prose/grammar tags
        const rubyNode = (
          <ruby className="rich-jp-ruby">
            {seg.text}
            <rp>(</rp>
            <rt>{seg.reading}</rt>
            <rp>)</rp>
          </ruby>
        );
        if (!interactiveKanji) {
          return <React.Fragment key={idx}>{rubyNode}</React.Fragment>;
        }
        return (
          <KanjiToken key={idx} kanji={seg.text} reading={seg.reading}>
            {rubyNode}
          </KanjiToken>
        );
      })}
    </span>
  );
};
