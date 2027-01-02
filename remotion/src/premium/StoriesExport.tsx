import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Grain, Vignette} from './kit';
import {SafeSlotBg, SS} from './common';
import {BrandMark, CORAL, GREEN} from './baseline';
import {Icon} from '../safeslot/Flat';

/* 4 Story-Standbilder (Frame 0..3), Thema "Export". Oben/unten ca. 200 px frei. */
const center: React.CSSProperties = {position: 'absolute', left: 0, right: 0, textAlign: 'center'};
const head = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: SS.head, fontWeight: 700, fontSize: size, letterSpacing: -4, lineHeight: 1.06, color, whiteSpace: 'nowrap'});
const glass: React.CSSProperties = {background: 'linear-gradient(160deg, rgba(255,255,255,0.14), rgba(255,255,255,0.05))', border: '2px solid rgba(255,255,255,0.18)', boxShadow: '0 30px 80px rgba(0,0,0,0.45)'};
const card: React.CSSProperties = {position: 'absolute', background: '#fff', borderRadius: 52, boxShadow: '0 50px 110px rgba(0,0,0,0.6)', boxSizing: 'border-box'};

const Pill: React.FC<{t: string; top?: number}> = ({t, top = 1590}) => (
  <div style={{...center, top, display: 'flex', justifyContent: 'center'}}>
    <div style={{padding: '30px 54px', borderRadius: 60, background: '#fff', color: '#5b3fc0', fontFamily: SS.head, fontWeight: 600, fontSize: 44, boxShadow: '0 0 70px rgba(124,92,255,0.7)'}}>{t}</div>
  </div>
);

const Tray: React.FC<{size: number; color?: string}> = ({size, color = '#fff'}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M24 8 V29" /><path d="M15 21 L24 30 L33 21" /><path d="M9 31 V38 H39 V31" />
  </svg>
);

const Question: React.FC = () => (
  <>
    <div style={{...center, top: 330}}>
      <div style={head(140)}>Liste fürs</div>
      <div style={head(140)}>Vorstands<span style={{color: CORAL}}>-</span></div>
      <div style={head(140)}>treffen?</div>
      <div style={{...head(74), marginTop: 40, letterSpacing: -2}}>Noch selbst abtippen?</div>
    </div>
    {[['Zettel. Excel. Chat.', 90, 1000, -3], ['Wer war nochmal dabei?', 420, 1130, 4]].map(([t, x, y, r], i) => (
      <div key={i} style={{position: 'absolute', left: x as number, top: y as number, transform: `rotate(${r}deg)`, padding: '30px 42px', borderRadius: 46, whiteSpace: 'nowrap',
        background: i === 0 ? '#fff' : '#2b2937', color: i === 0 ? '#16151c' : '#fff', fontFamily: SS.body, fontWeight: 700, fontSize: 50, boxShadow: '0 30px 70px rgba(0,0,0,0.55)'}}>{t}</div>
    ))}
    <div style={{position: 'absolute', left: 120, right: 120, top: 1310, display: 'flex', gap: 40}}>
      {['Ja 😩', 'Nein 😎'].map((t) => (
        <div key={t} style={{...glass, flex: 1, height: 150, borderRadius: 75, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(68), letterSpacing: -1}}>{t}</div>
      ))}
    </div>
    <div style={{...center, top: 1490, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.75)'}}>Antwort per DM</div>
    <Pill t="Morgen, 11 Uhr: neues Video" top={1560} />
    <div style={{...center, top: 1700, fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.45)'}}>BEISPIELSZENE</div>
  </>
);

const App: React.FC = () => (
  <>
    <div style={{...center, top: 330}}>
      <div style={head(150)}>Ein Tipp.</div>
      <div style={head(100, GREEN)}>Liste raus.</div>
    </div>
    <div style={{...card, left: 70, right: 70, top: 700, padding: '46px 54px 50px', transform: 'rotate(-1.5deg)'}}>
      <div style={{fontFamily: SS.body, fontWeight: 700, fontSize: 36, color: '#6a4fc8', letterSpacing: 4}}>TEILNEHMER</div>
      <div style={{marginTop: 6, ...head(66, '#16151c'), letterSpacing: -1}}>Training Sonntag</div>
      {[['Tim', true], ['Sarah', true], ['Jonas', false]].map(([n, ok]) => (
        <div key={n as string} style={{marginTop: 18, height: 96, borderTop: '3px solid #eeeaf8', display: 'flex', alignItems: 'center', justifyContent: 'space-between', ...head(56, '#16151c'), letterSpacing: -1}}>
          <span>{n}</span>
          <span style={{width: 52, height: 52, borderRadius: 26, boxSizing: 'border-box', background: ok ? GREEN : '#fff', border: `5px solid ${ok ? GREEN : CORAL}`}} />
        </div>
      ))}
      <div style={{marginTop: 30, display: 'flex', gap: 28}}>
        {[['PDF', '#ece8fb', '#5b3fc0'], ['CSV', GREEN, '#0b0a10']].map(([t, bg, c]) => (
          <div key={t} style={{flex: 1, height: 130, borderRadius: 65, background: bg, color: c, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, ...head(58, c), letterSpacing: 0}}><Tray size={50} color={c} />{t}</div>
        ))}
      </div>
    </div>
    <div style={{...center, top: 1470, fontFamily: SS.body, fontWeight: 600, fontSize: 46, color: 'rgba(255,255,255,0.85)'}}>Export als PDF oder CSV für den Vorstand.</div>
    <div style={{...center, top: 1640, fontFamily: SS.body, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.45)'}}>BEISPIELSZENE</div>
  </>
);

const STEPS = [['Verein anlegen', 'kostenlos bis 25 Mitglieder'], ['Link teilen', 'Mitglieder treten per Handy bei'], ['Training anlegen', 'Zusagen kommen per Tipp']];

const Steps: React.FC = () => (
  <>
    <div style={{...center, top: 340}}>
      <div style={head(112)}>In 2 Minuten</div>
      <div style={head(150, SS.lilac)}>startklar.</div>
    </div>
    <div style={{position: 'absolute', left: 179, top: 820, width: 8, height: 600, borderRadius: 4, background: `linear-gradient(${SS.purple}, ${GREEN})`, boxShadow: '0 0 40px rgba(124,92,255,0.9)'}} />
    {STEPS.map(([t, s], i) => (
      <div key={t} style={{...glass, position: 'absolute', left: 70, right: 70, top: 720 + i * 300, height: 220, borderRadius: 56, display: 'flex', alignItems: 'center', gap: 36, padding: '0 50px', boxSizing: 'border-box'}}>
        <div style={{width: 130, height: 130, borderRadius: 65, flexShrink: 0, background: i === 2 ? GREEN : SS.purple, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(66), letterSpacing: 0, boxShadow: `0 0 50px ${i === 2 ? 'rgba(62,200,120,0.7)' : 'rgba(124,92,255,0.8)'}`}}>{i + 1}</div>
        <div>
          <div style={{...head(60), letterSpacing: -1}}>{t}</div>
          <div style={{marginTop: 8, fontFamily: SS.body, fontWeight: 500, fontSize: 40, color: 'rgba(255,255,255,0.72)', whiteSpace: 'nowrap'}}>{s}</div>
        </div>
      </div>
    ))}
  </>
);

const Call: React.FC = () => (
  <>
    {[760, 1040, 1320].map((d, i) => <div key={d} style={{position: 'absolute', left: 540 - d / 2, top: 570 - d / 2, width: d, height: d, borderRadius: '50%', border: `2px solid rgba(201,188,255,${0.22 - i * 0.06})`}} />)}
    <div style={{...center, top: 420, display: 'flex', justifyContent: 'center', filter: 'drop-shadow(0 20px 80px rgba(124,92,255,0.95))'}}><Icon size={300} /></div>
    <div style={{...center, top: 790}}><div style={head(150)}>Safeslot</div></div>
    <div style={{...center, top: 1030}}>
      <div style={head(96)}>Liste raus.</div>
      <div style={head(96, GREEN)}>Abend frei.</div>
    </div>
    <div style={{position: 'absolute', left: 130, right: 130, top: 1330, height: 170, borderRadius: 85, background: `linear-gradient(135deg, ${SS.purple}, #9b7bff)`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...head(76), letterSpacing: -1, boxShadow: '0 30px 90px rgba(124,92,255,0.75)'}}>safeslot.de</div>
    <div style={{...center, top: 1535, fontFamily: SS.body, fontWeight: 600, fontSize: 42, color: 'rgba(255,255,255,0.75)'}}>Kostenlos bis 25 Mitglieder</div>
    <Pill t="Link in der Bio" top={1610} />
  </>
);

export const StoriesExport: React.FC = () => {
  const i = useCurrentFrame();
  const Slide = [Question, App, Steps, Call][i] ?? Question;
  return (
    <AbsoluteFill style={{background: SS.base}}>
      <SafeSlotBg total={4} />
      <Slide />
      {i < 3 ? <div style={{position: 'absolute', inset: 0, transform: 'translateY(130px)'}}><BrandMark /></div> : null}
      <Vignette strength={0.5} />
      <Grain opacity={0.06} />
    </AbsoluteFill>
  );
};
