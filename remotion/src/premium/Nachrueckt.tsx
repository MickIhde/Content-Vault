import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ZoomBlur, easeInOut, tween} from './kit';
import {Frame, SS} from './common';
import {BrandMark, CORAL, Cta, GREEN, Word, pop, shake} from './baseline';

export const SS_NACHRUECKT_FRAMES = 300;
const T_CAN = 95; // 23:47: die Uhr bleibt stehen, Tim sagt ab
const T_NACH = 135; // Lena von der Warteliste rückt nach
const T_LAND = 150;
const T_OUT = 220;

const SLOT = 6; // Index von Tim
const dotPos = (i: number) => ({x: 135 + (i % 6) * 140 + 55, y: 1215 + Math.floor(i / 6) * 140 + 55});

const Dial: React.FC<{color: string; hands: number}> = ({color, hands}) => {
  const f = useCurrentFrame();
  const sec = Math.min(f, T_CAN) * 24;
  const min = 46 * 6 + tween(f, 0, T_CAN, 0, 6, easeInOut);
  const hour = (11 + 46.5 / 60) * 30;
  return (
    <svg width={440} height={440} viewBox="-260 -260 520 520" style={{position: 'absolute', left: 320, top: 650}}>
      <circle r={246} fill="#12111a" stroke={color} strokeWidth={14} />
      {Array.from({length: 12}).map((_, i) => (
        <rect key={i} x={-5} y={-226} width={10} height={i % 3 === 0 ? 40 : 20} rx={5} fill={i % 3 === 0 ? '#fff' : 'rgba(255,255,255,0.45)'} transform={`rotate(${i * 30})`} />
      ))}
      <rect x={-9} y={-120} width={18} height={130} rx={9} fill="#fff" transform={`rotate(${hour})`} />
      <rect x={-7} y={-185} width={14} height={195} rx={7} fill="#fff" transform={`rotate(${min})`} />
      <rect x={-3} y={-210} width={6} height={230} rx={3} fill={color} transform={`rotate(${sec * hands})`} />
      <circle r={16} fill={color} />
    </svg>
  );
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const cancelled = f >= T_CAN;
  const nach = f >= T_NACH;
  const hit = shake(f, T_CAN, 26);
  const drift = tween(f, 0, T_OUT, 0, 1, easeInOut);
  const flash = cancelled ? Math.max(0, 1 - (f - T_CAN) / 9) : 0;
  const shock = cancelled ? tween(f, T_CAN, T_CAN + 26, 0, 1, easeInOut) : 0;
  const land = f >= T_LAND;
  const ring2 = tween(f, T_LAND, T_LAND + 22, 0, 1, easeInOut);
  const toast = pop(f, T_CAN + 4, 11, 150);
  const fly = tween(f, T_NACH + 6, T_LAND, 0, 1, easeInOut);
  const cnt = !cancelled ? 12 : land ? 12 : 11;
  const dialColor = land ? GREEN : cancelled ? CORAL : '#fff';
  const tp = dotPos(SLOT);
  const dialPulse = pop(f, 20, 12, 120);
  return (
    <AbsoluteFill style={{transform: `translate(${hit.x}px, ${hit.y}px) scale(${1 + drift * 0.035})`}}>
      <div style={{position: 'absolute', top: 205, left: 0, right: 0, textAlign: 'center', lineHeight: 1.08, whiteSpace: 'nowrap'}}>
        {!cancelled ? (
          <>
            <div><Word t="23:47." s={-16} size={220} /></div>
            <div style={{marginTop: 14}}><Word t="Einer" s={-6} size={108} /><Word t="sagt" s={0} size={108} /><Word t="ab." s={6} size={108} color={CORAL} /></div>
          </>
        ) : !nach ? (
          <>
            <div><Word t="Platz" s={T_CAN + 4} size={190} /><Word t="frei." s={T_CAN + 10} size={190} color={CORAL} /></div>
            <div style={{marginTop: 14}}><Word t="Wer" s={T_CAN + 20} size={108} /><Word t="ist" s={T_CAN + 24} size={108} /><Word t="dran?" s={T_CAN + 28} size={108} /></div>
          </>
        ) : (
          <>
            <div><Word t="Lena" s={T_NACH + 2} size={160} color={GREEN} /><Word t="rückt" s={T_NACH + 8} size={160} /></div>
            <div style={{marginTop: 14}}><Word t="nach." s={T_NACH + 16} size={140} color={GREEN} /></div>
          </>
        )}
      </div>
      <BrandMark />
      <div style={{opacity: Math.min(1, dialPulse * 2), transform: `scale(${0.85 + 0.15 * dialPulse})`, transformOrigin: '540px 870px'}}>
        <Dial color={dialColor} hands={1} />
      </div>
      <div style={{position: 'absolute', left: 135, right: 135, top: 1120, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontFamily: SS.head, fontWeight: 700, fontSize: 52, color: '#fff'}}>
        <span>Do · 18:00 Training</span>
        <span style={{color: cnt === 12 ? GREEN : CORAL, display: 'inline-block', transform: `scale(${1 + (cancelled && !land ? pop(f, T_CAN, 8, 200) : land ? pop(f, T_LAND, 8, 200) : 0) * 0.0 + (f >= T_LAND && f < T_LAND + 8 ? 0.15 : 0)})`}}>{cnt} / 12</span>
      </div>
      {Array.from({length: 12}).map((_, i) => {
        const p = pop(f, 6 + i * 2, 12, 160);
        const {x, y} = dotPos(i);
        const isTim = i === SLOT;
        const color = isTim ? (land ? GREEN : cancelled ? CORAL : GREEN) : GREEN;
        const label = isTim ? (land ? 'L' : cancelled ? '✕' : '✓') : '✓';
        const scale = isTim && land ? 1 + (1 - Math.min(1, pop(f, T_LAND, 8, 200))) * -0.3 : 1;
        return (
          <div key={i} style={{position: 'absolute', left: x - 55, top: y - 55, width: 110, height: 110, borderRadius: 55, background: color, color: '#0b0a10', fontFamily: SS.head, fontWeight: 700, fontSize: 56,
            display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, p * 2), transform: `scale(${(0.5 + 0.5 * p) * scale})`, boxShadow: `0 0 36px ${color}66`}}>{label}</div>
        );
      })}
      {land && ring2 < 1 ? <div style={{position: 'absolute', left: tp.x - 55 - ring2 * 90, top: tp.y - 55 - ring2 * 90, width: 110 + ring2 * 180, height: 110 + ring2 * 180, borderRadius: '50%', border: `${12 * (1 - ring2)}px solid ${GREEN}`, opacity: 1 - ring2}} /> : null}
      {cancelled && !nach ? (
        <div style={{position: 'absolute', left: 120, right: 120, top: 1500, height: 140, borderRadius: 70, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22,
          fontFamily: SS.head, fontWeight: 700, fontSize: 56, color: '#16151c', opacity: Math.min(1, toast * 2), transform: `scale(${0.7 + 0.3 * toast})`, boxShadow: '0 30px 80px rgba(0,0,0,0.55)'}}>
          <span style={{width: 26, height: 26, borderRadius: 13, background: CORAL}} />Tim sagt ab
        </div>
      ) : null}
      {nach && !land ? (() => {
        const cx = 540 + (tp.x - 540) * fly;
        const cy = 1570 + (tp.y - 1570) * fly;
        const w = 840 - 730 * fly;
        const h = 140 - 30 * fly;
        return (
          <div style={{position: 'absolute', left: cx - w / 2, top: cy - h / 2, width: w, height: h, borderRadius: h / 2, background: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: SS.head, fontWeight: 700, fontSize: 56 - 4 * fly, color: '#0b0a10', whiteSpace: 'nowrap', overflow: 'hidden', boxShadow: '0 0 70px rgba(62,200,120,0.6)', opacity: Math.min(1, pop(f, T_NACH, 11, 160) * 2)}}>
            {fly < 0.5 ? 'Warteliste: Lena' : 'L'}
          </div>
        );
      })() : null}
      {land ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1500, textAlign: 'center', fontFamily: SS.head, fontWeight: 700, fontSize: 64, color: '#fff', opacity: Math.min(1, pop(f, T_LAND + 6) * 2), transform: `translateY(${(1 - pop(f, T_LAND + 6)) * 30}px)`}}>
          Automatisch. <span style={{color: GREEN}}>Wieder voll.</span>
        </div>
      ) : null}
      {cancelled && shock < 1 ? <div style={{position: 'absolute', left: 540 - shock * 950, top: 870 - shock * 950, width: shock * 1900, height: shock * 1900, borderRadius: '50%', border: `${14 * (1 - shock)}px solid rgba(255,138,128,${0.9 * (1 - shock)})`}} /> : null}
      <AbsoluteFill style={{background: 'rgba(255,120,110,0.45)', opacity: flash * 0.8, mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.4)'}}>BEISPIELSZENE</div>
    </AbsoluteFill>
  );
};

export const SafeSlotNachrueckt: React.FC = () => (
  <Frame dark total={SS_NACHRUECKT_FRAMES}>
    <ZoomBlur start={T_OUT} out={<Scene />} in={<Cta start={T_OUT} lines={[[{t: 'Der Platz'}], [{t: 'bleibt', color: GREEN}], [{t: 'voll.', color: GREEN}]]} button="Jetzt kostenlos testen" url="safeslot.de" sub="Kostenlos bis 25 Mitglieder" />} />
  </Frame>
);
