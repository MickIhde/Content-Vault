import {SafeSlotFerien, SS_FERIEN_FRAMES} from './premium/Ferien';
import {StoriesFerien} from './premium/StoriesFerien';
import {SafeSlotDoppel, SS_DOPPEL_FRAMES} from './premium/Doppel';
import {StoriesDoppel} from './premium/StoriesDoppel';
import {SafeSlotFreigabe, SS_FREIGABE_FRAMES} from './premium/Freigabe';
import {StoriesFreigabe} from './premium/StoriesFreigabe';
import {SafeSlotAdressat, SS_ADRESSAT_FRAMES} from './premium/Adressat';
import {StoriesAdressat} from './premium/StoriesAdressat';
import {SafeSlotBierdeckel, SS_BIERDECKEL_FRAMES} from './premium/Bierdeckel';
import {StoriesStunden} from './premium/StoriesStunden';
import {SafeSlotRuhe, SS_RUHE_FRAMES} from './premium/Ruhe';
import {StoriesRuhe} from './premium/StoriesRuhe';
import {SafeSlotKalender, SS_KALENDER_FRAMES} from './premium/Kalender';
import {StoriesKalender} from './premium/StoriesKalender';
import {SafeSlotOffen, SS_OFFEN_FRAMES} from './premium/Offen';
import {StoriesOffen} from './premium/StoriesOffen';
import {SafeSlotWirrwarr, SS_WIRRWARR_FRAMES} from './premium/Wirrwarr';
import {StoriesWirrwarr} from './premium/StoriesWirrwarr';
import {SafeSlotLink, SS_LINK_FRAMES} from './premium/Link';
import {StoriesLink} from './premium/StoriesLink';
import {SafeSlotVorsatz, SS_VORSATZ_FRAMES} from './premium/Vorsatz';
import {StoriesVorsatz} from './premium/StoriesVorsatz';
import {SafeSlotFrist, SS_FRIST_FRAMES} from './premium/Frist';
import {StoriesFrist} from './premium/StoriesFrist';
import {SafeSlotExport, SS_EXPORT_FRAMES} from './premium/Export';
import {StoriesExport} from './premium/StoriesExport';
import {SafeSlotTermin, SS_TERMIN_FRAMES} from './premium/Termin';
import {StoriesTermin} from './premium/StoriesTermin';
import {AgenturTrainingszeit, TRAININGSZEIT_FRAMES} from './agentur/Trainingszeit';
import agenturTrainingszeit from '../content/agentur-trainingszeit.json';
import {AgenturAufnahme, AUFNAHME_SEK} from './agentur/Aufnahme';
import agenturAufnahme from '../content/agentur-aufnahme.json';
import React from 'react';
import {Composition} from 'remotion';
import './fonts';
import {HookShort, HOOK_SHORT_FRAMES, HookShortProps} from './templates/HookShort';
import {ChatChaos, CHAT_CHAOS_FRAMES, ChatChaosProps} from './templates/ChatChaos';
import {BeforeAfter, BEFORE_AFTER_FRAMES, BeforeAfterProps} from './templates/BeforeAfter';
import {DreiFehler, DREI_FEHLER_FRAMES, DreiFehlerProps} from './templates/DreiFehler';
import {Pov, POV_FRAMES, PovProps} from './templates/Pov';
import {ScreenDemo, SCREEN_DEMO_FRAMES, ScreenDemoProps} from './templates/ScreenDemo';
import {TalkingHead, TalkingHeadProps} from './templates/TalkingHead';
import agentur3Fehler from '../content/agentur-3fehler.json';
import safeslotPov from '../content/safeslot-pov.json';
import safeslotDemo from '../content/safeslot-demo.json';
import agenturTalking from '../content/agentur-talking.json';
import {OpenerReel, OPENER_FRAMES, OpenerReelProps} from './templates/Openers';
import openerReel from '../content/opener-reel.json';
import {SafeSlotPremium, SAFESLOT_PREMIUM_FRAMES, SafeSlotPremiumProps} from './premium/SafeSlotPremium';
import {AgenturPremium, AGENTUR_PREMIUM_FRAMES, AgenturPremiumProps} from './premium/AgenturPremium';
import premiumSafeslot from '../content/premium-safeslot.json';
import premiumAgentur from '../content/premium-agentur.json';
import {SafeSlotStundenPremium, SS_STUNDEN_FRAMES, AgenturSonntagPremium, AG_SONNTAG_FRAMES, AgenturDetailPremium, AG_DETAIL_FRAMES, SafeSlotSplitPremium, SS_SPLIT_FRAMES} from './premium/Examples';
import {FlatZaehler, FLAT_ZAEHLER_FRAMES, FlatVier, FLAT_VIER_FRAMES, FlatTabelle, FLAT_TABELLE_FRAMES, FlatTap, FLAT_TAP_FRAMES} from './safeslot/Flat';
import {SafeSlotFahrtPremium, SS_FAHRT_FRAMES} from './premium/Fahrt';
import {SafeSlotLottoPremium, SS_LOTTO_FRAMES} from './premium/Lotto';
import {SafeSlotStillePremium, SS_STILLE_FRAMES} from './premium/Stille';
import {SafeSlotHallePremium, SS_HALLE_FRAMES} from './premium/Halle';
import {StoriesHalle} from './premium/StoriesHalle';
import {StoriesGelesen} from './premium/StoriesGelesen';
import {SafeSlotGelesenPremium, SS_GELESEN_FRAMES} from './premium/Gelesen';
import {SafeSlotNachrueckt, SS_NACHRUECKT_FRAMES} from './premium/Nachrueckt';
import {StoriesNachrueckt} from './premium/StoriesNachrueckt';
import {SafeSlotGast, SS_GAST_FRAMES} from './premium/Gast';
import {StoriesGast} from './premium/StoriesGast';
import {SafeSlotStand, SS_STAND_FRAMES} from './premium/Stand';
import {StoriesStand} from './premium/StoriesStand';
import {AgenturDrei, AG_DREI_FRAMES, AgenturDetail, AG_DETAIL_FRAMES as AG_DETAIL_FLAT_FRAMES, AgenturUhr, AG_UHR_FRAMES} from './agentur/Flat';
import safeslotStunden from '../content/safeslot-stunden.json';
import agenturPflege from '../content/agentur-pflege.json';
import safeslotChat from '../content/safeslot-chat.json';
import agenturRestaurant from '../content/agentur-restaurant.json';

const base = {fps: 30, width: 1080, height: 1920};

export const Root: React.FC = () => (
  <>
    <Composition id="HookShort" component={HookShort} durationInFrames={HOOK_SHORT_FRAMES} {...base}
      defaultProps={safeslotStunden as HookShortProps} />
    <Composition id="HookShortAgentur" component={HookShort} durationInFrames={HOOK_SHORT_FRAMES} {...base}
      defaultProps={agenturPflege as HookShortProps} />
    <Composition id="ChatChaos" component={ChatChaos} durationInFrames={CHAT_CHAOS_FRAMES} {...base}
      defaultProps={safeslotChat as ChatChaosProps} />
    <Composition id="BeforeAfter" component={BeforeAfter} durationInFrames={BEFORE_AFTER_FRAMES} {...base}
      defaultProps={agenturRestaurant as BeforeAfterProps} />
    <Composition id="DreiFehler" component={DreiFehler} durationInFrames={DREI_FEHLER_FRAMES} {...base}
      defaultProps={agentur3Fehler as DreiFehlerProps} />
    <Composition id="Pov" component={Pov} durationInFrames={POV_FRAMES} {...base}
      defaultProps={safeslotPov as PovProps} />
    <Composition id="ScreenDemo" component={ScreenDemo} durationInFrames={SCREEN_DEMO_FRAMES} {...base}
      defaultProps={safeslotDemo as ScreenDemoProps} />
    <Composition id="TalkingHead" component={TalkingHead} durationInFrames={360} {...base}
      defaultProps={agenturTalking as TalkingHeadProps}
      calculateMetadata={({props}) => ({durationInFrames: Math.round(props.durationSec * 30)})} />
    <Composition id="OpenerReel" component={OpenerReel} durationInFrames={OPENER_FRAMES * 8} {...base}
      defaultProps={openerReel as OpenerReelProps}
      calculateMetadata={({props}) => ({durationInFrames: OPENER_FRAMES * props.openers.length})} />
    <Composition id="SafeSlotPremium" component={SafeSlotPremium} durationInFrames={SAFESLOT_PREMIUM_FRAMES} {...base}
      defaultProps={premiumSafeslot as SafeSlotPremiumProps} />
    <Composition id="AgenturPremium" component={AgenturPremium} durationInFrames={AGENTUR_PREMIUM_FRAMES} {...base}
      defaultProps={premiumAgentur as AgenturPremiumProps} />
    <Composition id="PremiumStunden" component={SafeSlotStundenPremium} durationInFrames={SS_STUNDEN_FRAMES} {...base} />
    <Composition id="PremiumSonntag" component={AgenturSonntagPremium} durationInFrames={AG_SONNTAG_FRAMES} {...base} />
    <Composition id="PremiumDetail" component={AgenturDetailPremium} durationInFrames={AG_DETAIL_FRAMES} {...base} />
    <Composition id="SafeSlotFahrt" component={SafeSlotFahrtPremium} durationInFrames={SS_FAHRT_FRAMES} {...base} />
    <Composition id="SafeSlotLotto" component={SafeSlotLottoPremium} durationInFrames={SS_LOTTO_FRAMES} {...base} />
    <Composition id="SafeSlotStille" component={SafeSlotStillePremium} durationInFrames={SS_STILLE_FRAMES} {...base} />
    <Composition id="SafeSlotHalle" component={SafeSlotHallePremium} durationInFrames={SS_HALLE_FRAMES} {...base} />
    <Composition id="SafeSlotStoriesHalle" component={StoriesHalle} durationInFrames={4} {...base} />
    <Composition id="SafeSlotStoriesGelesen" component={StoriesGelesen} durationInFrames={4} {...base} />
    <Composition id="SafeSlotNachrueckt" component={SafeSlotNachrueckt} durationInFrames={SS_NACHRUECKT_FRAMES} {...base} />
    <Composition id="SafeSlotStoriesNachrueckt" component={StoriesNachrueckt} durationInFrames={4} {...base} />
    <Composition id="SafeSlotGast" component={SafeSlotGast} durationInFrames={SS_GAST_FRAMES} {...base} />
    <Composition id="SafeSlotStoriesGast" component={StoriesGast} durationInFrames={4} {...base} />
    <Composition id="SafeSlotStand" component={SafeSlotStand} durationInFrames={SS_STAND_FRAMES} {...base} />
    <Composition id="SafeSlotStoriesStand" component={StoriesStand} durationInFrames={4} {...base} />
    <Composition id="SafeSlotFerien" component={SafeSlotFerien} durationInFrames={SS_FERIEN_FRAMES} {...base} />
    <Composition id="SafeSlotStoriesFerien" component={StoriesFerien} durationInFrames={4} {...base} />
    <Composition id="SafeSlotDoppel" component={SafeSlotDoppel} durationInFrames={SS_DOPPEL_FRAMES} {...base} />
    <Composition id="SafeSlotStoriesDoppel" component={StoriesDoppel} durationInFrames={4} {...base} />
    <Composition id="SafeSlotFreigabe" component={SafeSlotFreigabe} durationInFrames={SS_FREIGABE_FRAMES} {...base} />
    <Composition id="SafeSlotStoriesFreigabe" component={StoriesFreigabe} durationInFrames={4} {...base} />
    <Composition id="SafeSlotAdressat" component={SafeSlotAdressat} durationInFrames={SS_ADRESSAT_FRAMES} {...base} />
    <Composition id="SafeSlotStoriesAdressat" component={StoriesAdressat} durationInFrames={4} {...base} />
    <Composition id="SafeSlotBierdeckel" component={SafeSlotBierdeckel} durationInFrames={SS_BIERDECKEL_FRAMES} {...base} />
    <Composition id="SafeSlotStoriesStunden" component={StoriesStunden} durationInFrames={4} {...base} />
    <Composition id="SafeSlotRuhe" component={SafeSlotRuhe} durationInFrames={SS_RUHE_FRAMES} {...base} />
    <Composition id="SafeSlotStoriesRuhe" component={StoriesRuhe} durationInFrames={4} {...base} />
    <Composition id="SafeSlotKalender" component={SafeSlotKalender} durationInFrames={SS_KALENDER_FRAMES} {...base} />
    <Composition id="SafeSlotStoriesKalender" component={StoriesKalender} durationInFrames={4} {...base} />
    <Composition id="SafeSlotOffen" component={SafeSlotOffen} durationInFrames={SS_OFFEN_FRAMES} {...base} />
    <Composition id="SafeSlotStoriesOffen" component={StoriesOffen} durationInFrames={4} {...base} />
    <Composition id="SafeSlotWirrwarr" component={SafeSlotWirrwarr} durationInFrames={SS_WIRRWARR_FRAMES} {...base} />
    <Composition id="SafeSlotStoriesWirrwarr" component={StoriesWirrwarr} durationInFrames={4} {...base} />
    <Composition id="SafeSlotTermin" component={SafeSlotTermin} durationInFrames={SS_TERMIN_FRAMES} {...base} />
    <Composition id="SafeSlotStoriesTermin" component={StoriesTermin} durationInFrames={4} {...base} />
    <Composition id="SafeSlotLink" component={SafeSlotLink} durationInFrames={SS_LINK_FRAMES} {...base} />
    <Composition id="SafeSlotStoriesLink" component={StoriesLink} durationInFrames={4} {...base} />
    <Composition id="SafeSlotVorsatz" component={SafeSlotVorsatz} durationInFrames={SS_VORSATZ_FRAMES} {...base} />
    <Composition id="SafeSlotStoriesVorsatz" component={StoriesVorsatz} durationInFrames={4} {...base} />
    <Composition id="SafeSlotFrist" component={SafeSlotFrist} durationInFrames={SS_FRIST_FRAMES} {...base} />
    <Composition id="SafeSlotStoriesFrist" component={StoriesFrist} durationInFrames={4} {...base} />
    <Composition id="SafeSlotExport" component={SafeSlotExport} durationInFrames={SS_EXPORT_FRAMES} {...base} />
    <Composition id="SafeSlotStoriesExport" component={StoriesExport} durationInFrames={4} {...base} />
    <Composition id="SafeSlotGelesen" component={SafeSlotGelesenPremium} durationInFrames={SS_GELESEN_FRAMES} {...base} />
    <Composition id="PremiumSplit" component={SafeSlotSplitPremium} durationInFrames={SS_SPLIT_FRAMES} {...base} />
    <Composition id="SafeSlotZaehler" component={FlatZaehler} durationInFrames={FLAT_ZAEHLER_FRAMES} {...base} />
    <Composition id="SafeSlotVier" component={FlatVier} durationInFrames={FLAT_VIER_FRAMES} {...base} />
    <Composition id="SafeSlotTabelle" component={FlatTabelle} durationInFrames={FLAT_TABELLE_FRAMES} {...base} />
    <Composition id="SafeSlotTap" component={FlatTap} durationInFrames={FLAT_TAP_FRAMES} {...base} />
    <Composition id="AgenturDrei" component={AgenturDrei} durationInFrames={AG_DREI_FRAMES} {...base} />
    <Composition id="AgenturDetailFlat" component={AgenturDetail} durationInFrames={AG_DETAIL_FLAT_FRAMES} {...base} />
    <Composition id="AgenturUhr" component={AgenturUhr} durationInFrames={AG_UHR_FRAMES} {...base} />
    <Composition id="AgenturTrainingszeit" component={AgenturTrainingszeit} durationInFrames={TRAININGSZEIT_FRAMES} {...base} defaultProps={agenturTrainingszeit} />
    <Composition id="AgenturTrainingszeit60" component={AgenturTrainingszeit} durationInFrames={(TRAININGSZEIT_FRAMES * 60) / 30} {...base} fps={60} defaultProps={agenturTrainingszeit} />
    <Composition id="AgenturTrainingszeit480" component={AgenturTrainingszeit} durationInFrames={(TRAININGSZEIT_FRAMES * 480) / 30} {...base} fps={480} defaultProps={agenturTrainingszeit} />
    <Composition id="AgenturAufnahme" component={AgenturAufnahme} durationInFrames={Math.round(AUFNAHME_SEK * 30)} {...base} fps={30} defaultProps={agenturAufnahme} />
    <Composition id="AgenturAufnahme60" component={AgenturAufnahme} durationInFrames={Math.round(AUFNAHME_SEK * 60)} {...base} fps={60} defaultProps={agenturAufnahme} />
    <Composition id="AgenturAufnahme480" component={AgenturAufnahme} durationInFrames={Math.round(AUFNAHME_SEK * 480)} {...base} fps={480} defaultProps={agenturAufnahme} />
  </>
);
