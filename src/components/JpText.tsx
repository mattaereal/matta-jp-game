import React from 'react';
import type { JpPhrase, ScriptLevel } from '../types/game';
import { parseRubySegments, toNaturalKanji } from '../utils/jpText';

interface JpTextProps {
  phrase: JpPhrase;
  scriptLevel: ScriptLevel;
  className?: string;
}

export const JpText: React.FC<JpTextProps> = ({
  phrase,
  scriptLevel,
  className,
}) => {
  if (scriptLevel === 'romaji') {
    return <span className={className}>{phrase.romaji}</span>;
  }

  if (scriptLevel === 'kana') {
    return <span className={className}>{phrase.kana}</span>;
  }

  if (scriptLevel === 'kanji') {
    return <span className={className}>{toNaturalKanji(phrase.ruby)}</span>;
  }

  // 'furigana' mode: render semantic <ruby> annotations
  const segments = parseRubySegments(phrase.ruby);
  return (
    <span className={className}>
      {segments.map((seg, idx) =>
        seg.reading ? (
          <ruby key={idx}>
            {seg.text}
            <rp>(</rp>
            <rt>{seg.reading}</rt>
            <rp>)</rp>
          </ruby>
        ) : (
          <React.Fragment key={idx}>{seg.text}</React.Fragment>
        )
      )}
    </span>
  );
};
