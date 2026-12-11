import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {BRANDS} from '../brand';
import {Phone} from '../Phone';
import {Blobs, BrandTag, Captions, Check, CtaScene, HookText, Seg, clamp, shake, usePop} from '../ui';

export type Member = {name: string; status: 'ja' | 'nein' | 'vielleicht'};
export type ChatChaosProps = {
  hook: string[];
  group: string;
  messages: string[];
  unread: number;
  punch: string; // "Schluss damit."
  event: string; // "Training · Do 19:00"
  members: Member[];
  cta: string;
  ctaSub: string;
  captions?: Seg[];
};

export const CHAT_CHAOS_FRAMES = 330;
const T_PUNCH = 108; // 3,6 s
const T_APP = 126; // 4,2 s
const T_CTA = 258;

const SENDERS = ['Jonas', 'Lea', 'Trainer Mike', 'Sophie', 'Ben', 'Nina', 'Paul', 'Mama von Finn'];
const COLORS = ['#e06c75', '#61afef', '#c678dd', '#98c379', '#d19a66', '#56b6c2', '#e5c07b', '#be5046'];

export const ChatChaos: React.FC<ChatChaosProps> = (p) => {
  const b = BRANDS.safeslot;
  const frame = useCurrentFrame();
  const sx = shake(frame, T_PUNCH, 12, 22);
  const appOn = frame >= T_APP;
  const phoneScale = interpolate(frame, [T_APP - 6, T_APP + 6], [1, 0.96], clamp) * 0.9;

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `translateX(${sx}px)`}}>
        <Blobs bg={appOn ? b.light : b.dark} blob={appOn ? 'rgba(106,79,200,0.08)' : 'rgba(255,255,255,0.06)'} />
        <BrandTag brand={b} dark={!appOn} />
        {!appOn ? (
          <HookText lines={p.hook} brand={b} size={88} top={180} />
        ) : (
          <AppHeadline frame={frame} />
        )}
        <Phone y={appOn ? 560 : 600} scale={phoneScale}>
          {appOn ? <AppScreen p={p} /> : <ChatScreen p={p} />}
        </Phone>
        {frame >= T_PUNCH && frame < T_APP ? <Punch text={p.punch} start={T_PUNCH} /> : null}
      </AbsoluteFill>

      <CtaScene brand={b} start={T_CTA} cta={p.cta} sub={p.ctaSub} endFadeTo={b.dark} total={CHAT_CHAOS_FRAMES} />
      {p.captions ? <Captions segs={p.captions} brand={b} /> : null}
    </AbsoluteFill>
  );
};

const ChatScreen: React.FC<{p: ChatChaosProps}> = ({p}) => {
  const frame = useCurrentFrame();
  // Nachrichten kommen immer schneller (beschleunigtes Scrollen)
  const scroll = interpolate(frame, [0, T_PUNCH], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
  const offset = scroll * Math.max(0, p.messages.length * 118 - 700);
  const count = Math.round(interpolate(frame, [0, T_PUNCH], [3, p.unread], {...clamp, easing: Easing.in(Easing.quad)}));
  return (
    <AbsoluteFill style={{background: '#ece5dd'}}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 170,
          background: '#2f3136',
          display: 'flex',
          alignItems: 'flex-end',
          padding: '0 30px 24px',
          gap: 20,
          zIndex: 2,
        }}
      >
        <div style={{width: 70, height: 70, borderRadius: '50%', background: '#8a8f98'}} />
        <div style={{flex: 1}}>
          <div style={{fontFamily: 'Outfit', fontWeight: 600, fontSize: 34, color: '#fff'}}>{p.group}</div>
          <div style={{fontFamily: 'Outfit', fontSize: 24, color: '#b9bbbe'}}>Jonas, Lea, Mike, Sophie, Ben …</div>
        </div>
        <div
          style={{
            minWidth: 70,
            height: 54,
            borderRadius: 27,
            background: '#e53935',
            color: '#fff',
            fontFamily: 'Outfit',
            fontWeight: 700,
            fontSize: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 14px',
          }}
        >
          {count}
        </div>
      </div>
      <div style={{position: 'absolute', top: 190, left: 0, right: 0, transform: `translateY(${-offset}px)`}}>
        {p.messages.map((m, i) => {
          const s = i % SENDERS.length;
          return (
            <div key={i} style={{padding: '8px 24px', display: 'flex'}}>
              <div
                style={{
                  maxWidth: 470,
                  background: '#fff',
                  borderRadius: 22,
                  padding: '12px 20px',
                  boxShadow: '0 1px 1px rgba(0,0,0,0.1)',
                }}
              >
                <div style={{fontFamily: 'Outfit', fontWeight: 600, fontSize: 22, color: COLORS[s]}}>{SENDERS[s]}</div>
                <div style={{fontFamily: 'Outfit', fontSize: 30, color: '#111', lineHeight: 1.2}}>{m}</div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Punch: React.FC<{text: string; start: number}> = ({text, start}) => {
  const p = usePop(start, 9);
  return (
    <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(20,19,23,0.55)'}}>
      <div
        style={{
          fontFamily: 'Lexend',
          fontWeight: 700,
          fontSize: 140,
          color: '#fff',
          transform: `scale(${1.6 - 0.6 * p}) rotate(-4deg)`,
          background: '#f2786b',
          padding: '20px 50px',
          borderRadius: 30,
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

const AppHeadline: React.FC<{frame: number}> = ({frame}) => {
  const p = usePop(T_APP, 12);
  return (
    <div
      style={{
        position: 'absolute',
        top: 210,
        left: 70,
        right: 70,
        textAlign: 'center',
        fontFamily: 'Lexend',
        fontWeight: 700,
        fontSize: 96,
        color: '#4f3a9e',
        transform: `scale(${0.8 + 0.2 * p})`,
        opacity: p,
      }}
    >
      Mit SafeSlot:
      <div style={{fontSize: 56, color: '#2b2b2f', fontFamily: 'Outfit', fontWeight: 600, marginTop: 10}}>
        Ein Blick. Jeder weiß Bescheid.
      </div>
    </div>
  );
};

const STATUS = {
  ja: {bg: '#1b6b3a', label: 'Dabei'},
  nein: {bg: '#c0392b', label: 'Fehlt'},
  vielleicht: {bg: '#d97706', label: '?'},
};

const AppScreen: React.FC<{p: ChatChaosProps}> = ({p}) => {
  const frame = useCurrentFrame();
  const shownN = Math.max(0, Math.min(p.members.length, Math.floor((frame - T_APP - 10) / 9) + 1));
  const yes = p.members.slice(0, shownN).filter((m) => m.status === 'ja').length;
  return (
    <AbsoluteFill style={{background: '#f6f5fb'}}>
      <div
        style={{
          height: 170,
          background: '#6a4fc8',
          display: 'flex',
          alignItems: 'flex-end',
          padding: '0 34px 26px',
          fontFamily: 'Lexend',
          fontWeight: 700,
          fontSize: 40,
          color: '#fff',
        }}
      >
        SafeSlot
      </div>
      <div
        style={{
          margin: 26,
          background: '#fff',
          borderRadius: 28,
          padding: '26px 30px',
          boxShadow: '0 10px 30px -18px rgba(79,58,158,0.5)',
        }}
      >
        <div style={{fontFamily: 'Lexend', fontWeight: 600, fontSize: 36, color: '#2b2b2f'}}>{p.event}</div>
        <div style={{marginTop: 14, height: 18, borderRadius: 9, background: '#e4dff6', overflow: 'hidden'}}>
          <div style={{width: `${(yes / p.members.length) * 100}%`, height: '100%', background: '#1b6b3a'}} />
        </div>
        <div style={{marginTop: 12, fontFamily: 'Outfit', fontWeight: 600, fontSize: 30, color: '#1b6b3a'}}>
          {yes} von {p.members.length} dabei
        </div>
      </div>
      {p.members.slice(0, shownN).map((m, i) => (
        <MemberRow key={i} m={m} start={T_APP + 10 + i * 9} />
      ))}
    </AbsoluteFill>
  );
};

const MemberRow: React.FC<{m: Member; start: number}> = ({m, start}) => {
  const p = usePop(start, 12);
  const s = STATUS[m.status];
  return (
    <div
      style={{
        margin: '0 26px 14px',
        height: 92,
        background: '#fff',
        borderRadius: 22,
        display: 'flex',
        alignItems: 'center',
        padding: '0 22px',
        gap: 20,
        transform: `translateX(${(1 - p) * 80}px)`,
        opacity: Math.min(1, p * 1.5),
      }}
    >
      {m.status === 'ja' ? (
        <Check size={56} bg={s.bg} color="#fff" p={p} />
      ) : (
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: '50%',
            background: s.bg,
            color: '#fff',
            fontFamily: 'Lexend',
            fontWeight: 700,
            fontSize: 30,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {m.status === 'nein' ? '–' : '?'}
        </div>
      )}
      <div style={{flex: 1, fontFamily: 'Outfit', fontWeight: 600, fontSize: 32, color: '#2b2b2f'}}>{m.name}</div>
      <div style={{fontFamily: 'Outfit', fontWeight: 600, fontSize: 26, color: s.bg}}>{s.label}</div>
    </div>
  );
};
