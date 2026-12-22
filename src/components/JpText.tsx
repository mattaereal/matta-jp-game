import React from 'react';
import type { JpPhrase, ScriptLevel } from '../types/game';
import {
  compactKanjiSegments,
  parseRubySegments,
  toNaturalKanji,
} from '../utils/jpText';
import { KanjiToken } from './KanjiPeek';

export interface JpTextProps {
  phrase: JpPhrase;
  scriptLevel: ScriptLevel;
  className?: string;
  /** Enable interactive hover/click kanji inspector on kanji segments (default: true; set false inside <button>) */
  interactiveKanji?: boolean;
}

export const JpText: React.FC<JpTextProps> = ({
  phrase,
  scriptLevel,
  className,
  interactiveKanji = true,
}) => {
  if (scriptLevel === 'romaji') {
    return <span className={className}>{phrase.romaji}</span>;
  }

  if (scriptLevel === 'kana') {
    return <span className={className}>{phrase.kana}</span>;
  }

  if (scriptLevel === 'kanji') {
    if (!interactiveKanji) {
      return <span className={className}>{toNaturalKanji(phrase.ruby)}</span>;
    }
    const segments = compactKanjiSegments(parseRubySegments(phrase.ruby));
    return (
      <span className={className}>
        {segments.map((seg, idx) =>
          seg.reading ? (
            <KanjiToken key={idx} kanji={seg.text} reading={seg.reading}>
              {seg.text}
            </KanjiToken>
          ) : (
            <React.Fragment key={idx}>{seg.text}</React.Fragment>
          )
        )}
      </span>
    );
  }

  // 'furigana' mode: render semantic <ruby> annotations
  const segments = parseRubySegments(phrase.ruby);
  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (!seg.reading) {
          return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
        }
        const rubyNode = (
          <ruby>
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
