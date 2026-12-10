'use client';

import React from 'react';
import { LetterMorph } from '@/components/ui/letter-morph';
import { MorphingText } from '@/components/ui/morphing-text';
import { TextStyleSettings } from '@/lib/types';
import FoldText from '@/components/core/FoldText';
import EchoText from '@/components/core/EchoText';
import FuzzyText from '@/components/core/FuzzyText';
import TrueFocus from '@/components/core/TrueFocus';
import ScrambledText from '@/components/core/ScrambledText';
import RotatingText from '@/components/core/RotatingText';
import SplitFlapText from '@/components/core/SplitFlapText';
import WarpText from '@/components/core/WarpText';
import StrokeText from '@/components/core/StrokeText';
import { TextEffect } from '@/components/core/text-effect';
import { TextRoll } from '@/components/core/text-roll';
import { TextScramble } from '@/components/core/text-scramble';
import { scrambleCharacterSets } from '@/components/core/text-scramble';
import { TextShimmer } from '@/components/core/text-shimmer';
import { TextShimmerWave } from '@/components/core/text-shimmer-wave';
import type { TextEffectPer, TextEffectPreset } from '@/components/core/text-effect';

interface AnimatedTextProps {
  text: string;
  style?: React.CSSProperties;
  textStyles?: TextStyleSettings;
  className?: string;
}

/**
 * Renders text with optional word-by-word color reveal animation.
 * When animationType is 'wordColorReveal', each word transitions from
 * animationFromColor to animationToColor with a stagger delay.
 */
export function AnimatedText({ text, style, textStyles, className }: AnimatedTextProps) {
  // If no animation or no text, just render plain
  if (!textStyles?.animationType || textStyles.animationType === 'none' || !text) {
    return <span className={className} style={style}>{text}</span>;
  }

  if (textStyles.animationType === 'splitFlapText') return <span className={className} style={style}><SplitFlapText text={text} padTo={Math.max(1, text.length)} loop={false} fontSize="clamp(14px, 2.5vw, 32px)" gap={2} /></span>;
  if (textStyles.animationType === 'warpText') return <span className={className} style={{ ...style, position: 'relative', display: 'inline-block', maxWidth: '100%' }}><span aria-hidden="true" style={{ visibility: 'hidden', whiteSpace: 'pre-wrap' }}>{text}</span><WarpText text={text} fontSize="inherit" fontWeight="inherit" letterSpacing="normal" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', minHeight: 0 }} /></span>;
  if (textStyles.animationType === 'strokeText') return <span className={className} style={style}><StrokeText text={text} fontSize={72} strokeColor="currentColor" /></span>;

  if (textStyles.animationType === 'foldText') return <span className={className} style={style}><FoldText text={text} fontSize="inherit" fontWeight="inherit" trigger="scroll" /></span>;
  if (textStyles.animationType === 'echoText') return <span className={className} style={style}><EchoText text={text} fontSize="inherit" fontWeight="inherit" /></span>;
  if (textStyles.animationType === 'fuzzyText') return <span className={className} style={style}><FuzzyText fontSize="1em" fontWeight="inherit">{text}</FuzzyText></span>;
  if (textStyles.animationType === 'trueFocus') return <span className={className} style={style}><TrueFocus sentence={text} borderColor="currentColor" /></span>;
  if (textStyles.animationType === 'scrambledText') return <span className={className} style={style}><ScrambledText style={{ margin: 0, fontSize: 'inherit', fontFamily: 'inherit' }}>{text}</ScrambledText></span>;
  if (textStyles.animationType === 'letterMorph') return <span className={className} style={style}><LetterMorph words={[text, ...(textStyles.animationWords || []).filter(word => word !== text)]} /></span>;
  if (textStyles.animationType === 'morphingText') return <span className={className} style={style}><MorphingText texts={[text, ...(textStyles.animationWords || []).filter(word => word !== text)]} /></span>;
  if (textStyles.animationType === 'rotatingText') return <span className={className} style={style}><RotatingText texts={textStyles.animationWords?.length ? textStyles.animationWords : [text]} /></span>;

  if (textStyles.animationType === 'wordColorReveal') {
    const fromColor = textStyles.animationFromColor || '#808080';
    const toColor = textStyles.animationToColor || '#ffffff';
    const duration = typeof textStyles.animationDuration === 'string'
      ? parseFloat(textStyles.animationDuration) || 0.8
      : textStyles.animationDuration ?? 0.8;
    const stagger = typeof textStyles.animationStagger === 'string'
      ? parseFloat(textStyles.animationStagger) || 0.15
      : textStyles.animationStagger ?? 0.15;

    const words = text.split(' ');

    return (
      <span className={className} style={style}>
        {words.map((word, i) => (
          <React.Fragment key={i}>
            <span
              className="word-reveal-word"
              style={{
                // CSS custom properties for the keyframe animation
                ['--word-from-color' as string]: fromColor,
                ['--word-to-color' as string]: toColor,
                ['--word-duration' as string]: `${duration}s`,
                ['--word-delay' as string]: `${i * stagger}s`,
                // Start at the from-color so there's no flash of wrong color
                color: fromColor,
              }}
            >
              {word}
            </span>
            {i < words.length - 1 && ' '}
          </React.Fragment>
        ))}
      </span>
    );
  }

  // Segment reveal effects rendered through the TextEffect component.
  // animationStagger is the delay per segment (character or word) in seconds.
  const revealConfigs = {
    charFadeReveal: { per: 'char', preset: 'fade', stagger: 0.03, duration: 0.35, loop: false, speed: false, roll: false, scramble: false, shimmer: false, wave: false },
    wordBlurReveal: { per: 'word', preset: 'blur', stagger: 0.1, duration: 0.6, loop: false, speed: false, roll: false, scramble: false, shimmer: false, wave: false },
    wordSlideReveal: { per: 'word', preset: 'slide', stagger: 0.08, duration: 0.5, loop: false, speed: false, roll: false, scramble: false, shimmer: false, wave: false },
    charFlipReveal: { per: 'char', preset: 'flip', stagger: 0.04, duration: 0.3, loop: false, speed: false, roll: false, scramble: false, shimmer: false, wave: false },
    lineSlideReveal: { per: 'line', preset: 'slide', stagger: 0.2, duration: 0.4, loop: false, speed: false, roll: false, scramble: false, shimmer: false, wave: false },
    charBlurPulse: { per: 'char', preset: 'glow', stagger: 0.02, duration: 0.4, loop: true, speed: false, roll: false, scramble: false, shimmer: false, wave: false },
    wordSpeedBlurReveal: { per: 'word', preset: 'fade-in-blur', stagger: 1.2, duration: 0.3, loop: false, speed: true, roll: false, scramble: false, shimmer: false, wave: false },
    charRollReveal: { per: 'char', preset: 'fade', stagger: 0.03, duration: 0.6, loop: false, speed: false, roll: true, scramble: false, shimmer: false, wave: false },
    textScrambleReveal: { per: 'char', preset: 'fade', stagger: 0.012, duration: 0.7, loop: false, speed: false, roll: false, scramble: true, shimmer: false, wave: false },
    textShimmer: { per: 'char', preset: 'fade', stagger: 0.4, duration: 1.2, loop: false, speed: false, roll: false, scramble: false, shimmer: true, wave: false },
    textShimmerWave: { per: 'char', preset: 'fade', stagger: 0.6, duration: 1.2, loop: false, speed: false, roll: false, scramble: false, shimmer: false, wave: true },
  } as const;
  const reveal = revealConfigs[textStyles.animationType as keyof typeof revealConfigs];
  if (reveal) {
    const duration = typeof textStyles.animationDuration === 'string'
      ? parseFloat(textStyles.animationDuration) || reveal.duration
      : textStyles.animationDuration ?? reveal.duration;
    const stagger = typeof textStyles.animationStagger === 'string'
      ? parseFloat(textStyles.animationStagger) || reveal.stagger
      : textStyles.animationStagger ?? reveal.stagger;
    const startOffset = typeof textStyles.animationDelay === 'string'
      ? parseFloat(textStyles.animationDelay) || 0
      : textStyles.animationDelay ?? 0;

    // Shimmer Wave mode pulses each character's color with a phase offset,
    // sending a crest of color through the text forever (own primitive).
    if (reveal.wave) {
      return (
        <span className={className} style={style}>
          <TextShimmerWave
            duration={duration}
            spread={stagger}
            delay={startOffset}
            shimmerColor={textStyles.animationShimmerColor}
          >
            {text}
          </TextShimmerWave>
        </span>
      );
    }

    // Shimmer mode loops a highlight across the text (own primitive, repeating
    // forever once the text is in view).
    if (reveal.shimmer) {
      return (
        <span className={className} style={style}>
          <TextShimmer
            duration={duration}
            repeatPause={stagger}
            startDelay={startOffset}
            shimmerColor={textStyles.animationShimmerColor}
          >
            {text}
          </TextShimmer>
        </span>
      );
    }

    // Scramble mode decodes the text out of random glyphs (own primitive,
    // triggered on scroll-in by default).
    if (reveal.scramble) {
      return (
        <span className={className} style={style}>
          <TextScramble
            speed={stagger}
            minDuration={duration}
            characterSet={scrambleCharacterSets[textStyles.animationCharacterSet ?? 'symbols']}
          >
            {text}
          </TextScramble>
        </span>
      );
    }

    // Roll mode uses the separate TextRoll primitive (per-character 3D flip
    // with two backface-hidden faces), which TextEffect cannot express.
    if (reveal.roll) {
      return (
        <span className={className} style={style}>
          <TextRoll
            duration={duration * 1000}
            delay={stagger * 1000}
            startDelay={startOffset * 1000}
            transition={
              textStyles.animationEase === 'smooth'
                ? { ease: 'easeOut' }
                : textStyles.animationEase === 'snappy'
                  ? { ease: [0.175, 0.885, 0.32, 1.1] }
                  : undefined // bounce: TextRoll's springy spring default
            }
          >
            {text}
          </TextRoll>
        </span>
      );
    }

    // Speed mode: the user picks a total reveal duration (stored in
    // animationStagger) and a per-word duration (animationDuration); the core
    // derives the per-word stagger from the text length.
    if (reveal.speed) {
      return (
        <span className={className} style={style}>
          <TextEffect
            as="span"
            per={reveal.per}
            preset={reveal.preset}
            speedReveal={stagger}
            speedSegment={duration}
            startOffset={startOffset}
          >
            {text}
          </TextEffect>
        </span>
      );
    }

    // Loop modes flip a trigger boolean so the text pulses in and back out,
    // like the motion-primitives TextEffectWithExit demo.
    if (reveal.loop) {
      return (
        <span className={className} style={style}>
          <LoopingRevealText
            text={text}
            per={reveal.per}
            preset={reveal.preset}
            stagger={stagger}
            duration={duration}
            pauseMs={startOffset > 0 ? startOffset * 1000 : 1200}
          />
        </span>
      );
    }

    return (
      <span className={className} style={style}>
        <TextEffect
          as="span"
          per={reveal.per}
          preset={reveal.preset}
          delay={stagger}
          startOffset={startOffset}
          transition={{ duration, ease: 'easeOut' }}
        >
          {text}
        </TextEffect>
      </span>
    );
  }

  return <span className={className} style={style}>{text}</span>;
}

/**
 * Loops a TextEffect trigger boolean: the text reveals, holds, animates out
 * (exit variant), holds, and repeats — the TextEffectWithExit pattern.
 */
function LoopingRevealText({
  text,
  per,
  preset,
  stagger,
  duration,
  pauseMs,
}: {
  text: string;
  per: TextEffectPer;
  preset: TextEffectPreset;
  stagger: number;
  duration: number;
  pauseMs: number;
}) {
  const [visible, setVisible] = React.useState(true);

  React.useEffect(() => {
    // Long enough for the full staggered animation plus the configured pause.
    const halfPeriod = Math.max(pauseMs + (duration + stagger * Math.max(text.length, 1)) * 1000, 1500);
    const interval = setInterval(() => setVisible((previous) => !previous), halfPeriod);
    return () => clearInterval(interval);
  }, [text, stagger, duration, pauseMs]);

  return (
    <TextEffect
      as="span"
      per={per}
      preset={preset}
      delay={stagger}
      transition={{ duration, ease: 'easeOut' }}
      trigger={visible}
    >
      {text}
    </TextEffect>
  );
}
