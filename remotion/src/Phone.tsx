import React from 'react';

/** Schlichter Smartphone-Rahmen, Innenmaß 600 x 1180 */
export const Phone: React.FC<{x?: number; y: number; scale?: number; rot?: number; children: React.ReactNode}> = ({
  x = 540,
  y,
  scale = 1,
  rot = 0,
  children,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x - 330,
      top: y,
      width: 660,
      height: 1240,
      borderRadius: 86,
      background: '#1c1c1f',
      padding: 30,
      boxShadow: '0 50px 100px -40px rgba(0,0,0,0.7), inset 0 0 0 3px #3a3a3f',
      transform: `scale(${scale}) rotate(${rot}deg)`,
      transformOrigin: 'center top',
    }}
  >
    <div style={{width: 600, height: 1180, borderRadius: 60, overflow: 'hidden', position: 'relative', background: '#fff'}}>
      {children}
      <div
        style={{position: 'absolute', top: 18, left: 225, width: 150, height: 42, borderRadius: 30, background: '#000'}}
      />
    </div>
  </div>
);
