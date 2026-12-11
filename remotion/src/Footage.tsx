import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';

/**
 * Eigener Clip (Datei in public/, z. B. "clips/training.mp4") oder – solange keiner da ist –
 * ein klar erkennbarer Platzhalter.
 */
export const Footage: React.FC<{src?: string; label: string}> = ({src, label}) => {
  const f = useCurrentFrame();
  if (src) {
    return (
      <AbsoluteFill>
        <OffthreadVideo src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} muted />
      </AbsoluteFill>
    );
  }
  const t = f / 30;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at ${50 + 20 * Math.sin(t * 0.5)}% ${40 + 15 * Math.cos(t * 0.4)}%, #5b6470 0%, #2c3138 45%, #15181c 100%)`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 1180,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: 'Outfit',
          fontWeight: 600,
          fontSize: 38,
          color: 'rgba(255,255,255,0.45)',
        }}
      >
        📹 {label}
      </div>
    </AbsoluteFill>
  );
};
