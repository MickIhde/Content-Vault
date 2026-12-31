import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, staticFile} from 'remotion';
import {tween, easeInOut} from '../premium/kit';
import daten from '../../content/agentur-aufnahme-daten.json';
import {D, DEEP, F, GREEN, INK, Lines, PAPER, PW, Phone3D, Session, Status, abs, fill, useF, useSoft} from './Trainingszeit';

/* Reel aus einer echten Bildschirmaufnahme (demo/): Nachricht -> Stoppuhr -> Kamera folgt den Tipps -> Spin -> Ergebnis -> CTA.
   Die Stoppuhr läuft in Echtzeit mit der Aufnahme. Alle Zeitpunkte kommen aus content/agentur-aufnahme-daten.json. */
export type AufnahmeProps = {
  hook: string[]; von: string; nachricht: string; schritte: string[]; feld: string; alt: string;
  ergebnis: {team: string; tag: string; place: string}; fazit: string; cta: string[];
};
const ev = (name: string) => daten.events.find((e) => e.name === name) as {t: number; x: number; y: number};
const START = ev('studio').t * 30, GRUPPE = ev('gruppe').t * 30, FELD = ev('uhrzeit').t * 30, PUB = ev('publish').t * 30;
const WECHSEL = ev('website-nachher').t * 30, ZIEL = ev('neue-zeit').t * 30;
const TASTEN = daten.events.filter((e) => e.art === 'taste');
const CTA = ZIEL + 46;
export const AUFNAHME_SEK = (CTA + 70) / 30;

const SW = PW - 24, BAR = 62, VH = Math.round((SW * 2370) / 1170), H = VH + BAR + 24, LEFT = 250, TOP = 590;
const pt = (e: {x: number; y: number}) => ({x: 12 + e.x * SW, y: 12 + BAR + e.y * VH});

// Kamera: Zoom auf einen Punkt des Handys, der an (X, Y) im Bild landen soll
const cam = (f: number, s: number, x: number, y: number, X: number, Y: number) => ({f, s, tx: X - s * (LEFT + x), ty: Y - s * (TOP + y)});
const g = pt(ev('gruppe')), fe = pt(ev('uhrzeit')), pu = pt(ev('publish')), zi = pt(ev('neue-zeit'));
const KAMERA = [
  {f: -99, s: 1, tx: 0, ty: 0},
  cam(START - 5, 1.42, 290, g.y, 540, 1150),
  cam(FELD - 15, 1.5, 290, fe.y, 540, 1130),
  cam(PUB - 15, 1.62, pu.x, pu.y, 640, 1330),
  {f: WECHSEL - 16, s: 1, tx: 0, ty: 100},
  cam(ZIEL + 8, 1.1, zi.x + 120, zi.y, 540, 1370),
];
const DREH = [[-99, -15], [START - 5, -9], [FELD - 15, 8], [PUB - 15, -9], [WECHSEL - 16, -12], [ZIEL + 8, -7]];
const folge = (f: number, keys: number[][], dur = 15) => keys.slice(1).reduce((v, [k, z]) => v + (z - v) * tween(f, k, k + dur, 0, 1, easeInOut), keys[0][1]);

const Tipp: React.FC<{e: {t: number; x: number; y: number}}> = ({e}) => {
  const f = useF(), at = e.t * 30, p = pt(e);
  if (f < at - 9 || f > at + 14) return null;
  const a = tween(f, at - 9, at), r = tween(f, at, at + 14);
  return (
    <div style={{...abs, left: p.x, top: p.y, transform: `translateZ(${D + 6}px)`}}>
      <div style={{...abs, left: -90, top: -90, width: 180, height: 180, borderRadius: '50%', border: `7px solid ${GREEN}`, boxSizing: 'border-box', opacity: f >= at ? 1 - r : 0, transform: `scale(${0.3 + r * 1.1})`}} />
      <div style={{...abs, left: -36, top: -36, width: 72, height: 72, borderRadius: '50%', background: 'rgba(34,197,94,.55)', boxShadow: '0 0 0 4px rgba(255,255,255,.9), 0 14px 30px rgba(0,0,0,.35)', opacity: a * (1 - r), transform: `scale(${1.7 - 0.8 * a + r * 0.2})`}} />
    </div>
  );
};

export const AgenturAufnahme: React.FC<AufnahmeProps> = (p) => {
  const f = useF();
  const s = folge(f, KAMERA.map((k) => [k.f, k.s])), tx = folge(f, KAMERA.map((k) => [k.f, k.tx])), ty = folge(f, KAMERA.map((k) => [k.f, k.ty]));
  const spin = tween(f, WECHSEL - 12, WECHSEL + 12, 0, 360, easeInOut);
  const neu = f >= WECHSEL;
  const tipps = [ev('gruppe'), ev('uhrzeit'), ev('publish')];
  const last = [...tipps].reverse().find((e) => f >= e.t * 30);
  const kick = last && !neu ? Math.exp(-(f - last.t * 30) / 4) * Math.min(1, (f - last.t * 30 + 1) / 2) : 0;
  const nIn = tween(f, 10, 22), nOut = tween(f, START - 9, START - 1, 0, 1, easeInOut);
  const nKick = f >= 14 ? Math.exp(-(f - 14) / 5) * Math.sin((f - 14) * 1.5) : 0;
  const wipe = tween(f, WECHSEL - 3, WECHSEL + 15, 0, 1, easeInOut);
  const hell = wipe > 0.42;
  const cta = tween(f, CTA - 5, CTA + 9, 0, 1, easeInOut);
  const enter = tween(f, -14, 12);
  // Stoppuhr
  const lauf = Math.max(0, Math.min((f - START) / 30, daten.sekunden));
  const fertig = f >= ZIEL;
  const uhrIn = tween(f, START - 6, START + 6), stopp = tween(f, ZIEL, ZIEL + 12);
  const puls = !fertig && f >= START ? Math.exp(-(((f - START) % 30) / 30) * 5) : 0;
  const schritt = f >= PUB - 12 ? 2 : f >= FELD - 12 ? 1 : 0;
  const sIn = tween(f, [START, FELD - 12, PUB - 12][schritt], [START, FELD - 12, PUB - 12][schritt] + 9);
  // Tipp-Karte
  const kIn = tween(f, FELD + 2, FELD + 13), kOut = tween(f, PUB - 15, PUB - 6, 0, 1, easeInOut), k = kIn * (1 - kOut);
  const taste = [...TASTEN].reverse().find((e) => f >= e.t * 30);
  const tk = taste ? Math.exp(-(f - taste.t * 30) / 3) : 0;
  const erg = tween(f, ZIEL + 8, ZIEL + 20);
  const scrim = Math.max(0, Math.min(1, (s - 1) / 0.35)) * (neu ? 0 : 1);
  const a = useSoft(CTA + 3), b = useSoft(CTA + 15), send = tween(f, CTA + 22, CTA + 36, 0, 1, easeInOut);
  const mask = `radial-gradient(circle at 540px 1150px, #000 ${wipe * 2250 - 420}px, transparent ${wipe * 2250}px)`;
  return (
    <AbsoluteFill style={{background: INK, overflow: 'hidden'}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 66% 42% at 50% 56%, #272b29 0%, #131514 50%, #090a0a 100%)'}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 30% at ${30 + f * 0.12}% 34%, rgba(120,235,165,.12), rgba(120,235,165,0))`}} />
      <AbsoluteFill style={{opacity: puls * 0.9, background: 'radial-gradient(ellipse 75% 62% at 50% 50%, rgba(255,106,91,0) 62%, rgba(255,106,91,.30) 100%)'}} />
      {wipe > 0 ? <AbsoluteFill style={{WebkitMaskImage: mask, maskImage: mask, background: 'radial-gradient(ellipse 80% 55% at 50% 52%, #ffffff 0%, #f3f4f1 45%, #dfe3de 100%)'}} /> : null}

      <div style={{...fill, opacity: 1 - cta * 0.9, filter: cta ? `blur(${cta * 26}px)` : undefined, transform: `scale(${1 - cta * 0.14})`}}>
        <div style={{...fill, transformOrigin: '0 0', transform: `translate(${tx + nKick * 7}px, ${ty}px) scale(${s})`}}>
          <div style={{...abs, left: 190, top: 1740, width: 720, height: 140, borderRadius: '50%', background: neu ? 'rgba(20,50,32,.40)' : 'rgba(0,0,0,.85)', filter: 'blur(44px)'}} />
          <div style={{...fill, perspective: 1900, perspectiveOrigin: '50% 58%'}}>
            <Phone3D left={LEFT} top={TOP} h={H} bg="#fff" rx={5 + kick * 3 + (1 - enter) * 14 + nKick * 1.5} ry={folge(f, DREH) + spin - kick * 2} rz={1.5 - tween(f, 0, CTA, 0, 1, (x) => x) * 1.5} scale={0.97 - Math.sin((spin * Math.PI) / 360) * 0.1 - kick * 0.012} y={(1 - enter) * 160 + Math.sin(f / 16) * 4}
              front={<>
                {tipps.map((e) => <Tipp key={e.t} e={e} />)}
                {k > 0 ? (
                  <div style={{...abs, left: 6, right: 6, top: fe.y - 104, height: 208, borderRadius: 40, opacity: Math.min(1, k * 1.5), transform: `translateZ(${D + 10 + k * 110}px) scale(${0.86 + 0.14 * k + tk * 0.02})`, backfaceVisibility: 'hidden', background: 'linear-gradient(180deg,#ffffff,#f4f6f3)', boxShadow: `0 0 0 ${4 + tk * 4}px ${GREEN}, 0 70px 90px -30px rgba(0,0,0,.6), 0 20px 40px rgba(0,0,0,.25)`, fontFamily: F, color: INK, padding: '20px 36px', boxSizing: 'border-box'}}>
                    <div style={{fontWeight: 600, fontSize: 30, letterSpacing: '-0.02em', opacity: 0.6}}>{p.feld}</div>
                    <div style={{display: 'flex', alignItems: 'center', height: 126, fontWeight: 800, fontSize: 132, letterSpacing: '-0.05em', lineHeight: 1}}>{taste ? taste.name : p.alt}<i style={{width: 8, height: 104, marginLeft: 10, borderRadius: 4, background: GREEN, opacity: Math.floor(f / 8) % 2 && !tk ? 0.15 : 1}} /></div>
                  </div>
                ) : null}
                {erg > 0 ? <div style={{...abs, left: 30 - erg * 34, right: 30 - erg * 34, top: zi.y - 112, transform: `translateZ(${D + 2 + erg * 100}px)`, opacity: Math.min(1, erg * 2), backfaceVisibility: 'hidden'}}><Session on s={{team: p.ergebnis.team, time: `${p.ergebnis.tag} ${daten.neueZeit}`, place: p.ergebnis.place}} /></div> : null}
              </>}>
              <div style={{...abs, top: 0, left: 0, right: 0, height: BAR, background: '#fff'}}><Status color={INK} /></div>
              <OffthreadVideo muted src={staticFile('aufnahme/trainingszeit.mp4')} style={{...abs, left: 0, top: BAR, width: SW, height: VH}} />
            </Phone3D>
          </div>
        </div>

        <div style={{...abs, top: 0, left: 0, right: 0, height: 760, opacity: scrim, background: 'linear-gradient(180deg,#0b0c0c 0%,#0b0c0c 66%,rgba(11,12,12,0) 100%)'}} />

        <div style={{...abs, top: 200, left: 66}}><Lines lines={p.hook} start={-16} out={START - 9} size={156} color={PAPER} accent="#ff6a5b" accentLine={1} /></div>
        <div style={{...abs, left: 70, right: 70, top: 640, opacity: nIn * (1 - nOut), transform: `translateY(${(1 - nIn) * -260 - nOut * 140}px) rotate(${nKick * 1.2}deg) scale(${0.92 + 0.08 * nIn})`, filter: nOut ? `blur(${nOut * 12}px)` : undefined, display: 'flex', alignItems: 'center', gap: 30, padding: '34px 38px', borderRadius: 52, background: 'linear-gradient(180deg,rgba(255,255,255,.97),rgba(238,240,237,.97))', boxShadow: '0 2px 0 rgba(255,255,255,.9) inset, 0 70px 90px -30px rgba(0,0,0,.75), 0 20px 50px rgba(0,0,0,.35)', fontFamily: F, color: INK}}>
          <div style={{width: 112, height: 112, flex: 'none', borderRadius: 30, background: 'linear-gradient(155deg,#34d36f,#15803d)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><svg width="62" height="62" viewBox="0 0 24 24" fill="#fff"><path d="M12 3C6.5 3 2 6.7 2 11.3c0 2.6 1.5 5 3.8 6.5L5 21.5l4-2c1 .2 2 .3 3 .3 5.500 0 10-3.700 10-8.500S17.500 3 12 3Z" /></svg></div>
          <div><div style={{fontWeight: 600, fontSize: 36, letterSpacing: '-0.02em', opacity: 0.6}}>{p.von}</div><div style={{marginTop: 4, fontWeight: 700, fontSize: 50, letterSpacing: '-0.04em', lineHeight: 1.08}}>{p.nachricht}</div></div>
        </div>

        {f >= START - 6 ? (
          <div style={{...abs, top: 190, left: 66, right: 66, fontFamily: F, opacity: uhrIn, transform: `translateY(${(1 - uhrIn) * 50}px)`, color: hell ? INK : PAPER}}>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 22, transformOrigin: '0% 70%', transform: `scale(${1 + puls * 0.025 + (fertig ? Math.sin(stopp * Math.PI) * 0.12 : 0)})`}}>
              <span style={{fontWeight: 800, fontSize: 270, lineHeight: 0.95, letterSpacing: '-0.05em', fontVariantNumeric: 'tabular-nums', color: fertig ? (hell ? DEEP : GREEN) : undefined}}>{lauf.toFixed(1).replace('.', ',')}</span>
              <span style={{fontWeight: 700, fontSize: 72, letterSpacing: '-0.04em', opacity: 0.8}}>Sekunden</span>
            </div>
            {fertig ? <div style={{marginTop: 14, fontWeight: 700, fontSize: 76, letterSpacing: '-0.045em', opacity: stopp, transform: `translateY(${(1 - stopp) * 30}px)`}}>{p.fazit}</div> : (
              <>
                <div style={{marginTop: 18, fontWeight: 700, fontSize: 68, letterSpacing: '-0.045em', opacity: sIn * (neu ? 0 : 1), transform: `translateY(${(1 - sIn) * 26}px)`}}>{p.schritte[schritt]}</div>
                <div style={{marginTop: 24, display: 'flex', gap: 14, opacity: neu ? 0 : 1}}>{tipps.map((e, i) => <div key={i} style={{flex: 1, height: 10, borderRadius: 5, background: 'rgba(244,243,239,.18)', overflow: 'hidden'}}><div style={{height: '100%', borderRadius: 5, background: GREEN, width: `${100 * tween(f, e.t * 30, e.t * 30 + 8)}%`}} /></div>)}</div>
              </>
            )}
          </div>
        ) : null}
      </div>

      {cta > 0 ? (
        <AbsoluteFill>
          <AbsoluteFill style={{opacity: cta * 0.97, background: 'radial-gradient(ellipse 72% 38% at 50% 30%, #12311f 0%, #0c1510 46%, #080909 100%)'}} />
          <div style={{...abs, top: 400, left: 0, right: 0, display: 'flex', justifyContent: 'center', perspective: 1000}}>
            <div style={{width: 260, height: 260, borderRadius: 74, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: a, transform: `translateY(${(1 - a) * 140}px) rotateX(${14 - 8 * a}deg) rotateY(${-60 + 46 * a + send * 10}deg) scale(${0.7 + 0.3 * a})`, background: 'linear-gradient(155deg,#2b302d,#141715 55%,#0d0f0e)', boxShadow: '0 2px 0 rgba(255,255,255,.28) inset, 0 0 0 1.5px rgba(255,255,255,.08) inset, 0 70px 90px -30px rgba(0,0,0,.9), 0 0 160px rgba(34,197,94,.22)'}}>
              <svg width="146" height="146" viewBox="0 0 24 24" fill={GREEN} style={{filter: 'drop-shadow(0 10px 26px rgba(34,197,94,.45))', transform: `translate(${-6 + Math.sin(send * Math.PI) * 26}px, ${6 - Math.sin(send * Math.PI) * 26}px)`}}><path d="M21.7 2.3a1 1 0 0 0-1-.24l-18 6a1 1 0 0 0-.08 1.870l7.200 3.200L14.900 8l1.100 1.100-5.130 5.080 3.200 7.200a1 1 0 0 0 1.870-.08l6-18a1 1 0 0 0-.24-1Z" /></svg>
            </div>
          </div>
          <div style={{...abs, top: 770, left: 0, right: 0}}><Lines lines={p.cta} start={CTA + 3} size={120} color={PAPER} accent={GREEN} accentLine={1} align="center" /></div>
          <div style={{...abs, top: 1130, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: b, transform: `translateY(${(1 - b) * 40}px)`}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '20px 50px 20px 20px', borderRadius: 99, background: 'linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.05))', boxShadow: '0 1.5px 0 rgba(255,255,255,.28) inset, 0 40px 60px -24px rgba(0,0,0,.8)', fontFamily: F, color: PAPER}}>
              <Img src={staticFile('mick.jpg')} style={{width: 136, height: 136, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 0 0 3px rgba(255,255,255,.22)'}} />
              <div><div style={{fontWeight: 700, fontSize: 44, letterSpacing: '-0.03em'}}>Mick Ihde</div><div style={{fontWeight: 500, fontSize: 32, letterSpacing: '-0.015em', opacity: 0.68}}>Webentwicklung, Kiel</div></div>
            </div>
          </div>
        </AbsoluteFill>
      ) : null}
      {cta < 0.5 ? <div style={{...abs, bottom: 60, left: 60, fontFamily: F, fontWeight: 600, fontSize: 22, letterSpacing: '0.12em', padding: '10px 18px', borderRadius: 30, color: 'rgba(255,255,255,.92)', background: 'rgba(11,12,12,.58)'}}>BEISPIELSZENE</div> : null}
      <Audio src={staticFile('sfx/aufnahme.wav')} />
    </AbsoluteFill>
  );
};
