import React from "react";
import { Composition } from "remotion";
import { TierList, TierListProps } from "./gd/TierList";
import { MemeLastQuest, MemeWarzoneDrop } from "./gd/Memes";
import { GuideList, GuideListProps } from "./gd/GuideList";
import { TwoWaits, TwoWaitsProps } from "./gd/TwoWaits";
import { LocationPin } from "./gd/LocationPin";
import { FrameList, FrameListProps } from "./gd/FrameList";
import { MemeFrame, MemeFrameProps } from "./gd/MemeFrame";
import { MemeTwoBeat, MemeTwoBeatProps } from "./gd/MemeTwoBeat";
import { TimeLadder, TimeLadderProps } from "./gd/TimeLadder";

const dmzDiscret: MemeTwoBeatProps = {
  setupSrc: "dmz_sneak.mp4",
  setupTrim: 30,
  setupRate: 0.7,
  setupPos: "55% 50%",
  setupLines: ["Le squad en DMZ :", "« ce soir on joue discret,", "on extrait tranquille »"],
  setupLabel: "Le plan parfait 🤫",
  punchAt: 90,
  punchSrc: "dmz_fight.mp4",
  punchPos: "40% 50%",
  punchTrim: 3,
  punchRate: 0.35,
  punchLines: ["30 secondes", "plus tard :"],
  music: true,
};

const soloTiers: TierListProps = {
  title: ["Meilleure classe", "pour leveler en solo"],
  subtitle: "WoW Forever",
  tiers: [
    { label: "S", color: "#E63946", items: ["Chasseur", "Mage"] },
    { label: "A", color: "#F48C06", items: ["Démoniste", "Paladin"] },
    { label: "B", color: "#F0C828", items: ["Druide", "Chaman", "Voleur"] },
    { label: "C", color: "#50AA5A", items: ["Guerrier", "Prêtre"] },
  ],
  cta: "Ta classe est dans quel tier ?",
  source: "D'après les guides de la bêta (niv. 30)",
  bg: "wow_bg.mp4",
};


const wowAlliance: MemeTwoBeatProps = {
  setupSrc: "dur_orgri.mp4",
  setupTrim: 42,
  setupRate: 0.75,
  setupPos: "50% 50%",
  setupLines: ["Ton pote :", "« je reroll Alliance,", "c'est plus chill »"],
  setupLabel: "La guilde Horde :",
  punchAt: 100,
  punchSrc: "lo_orcs.mp4",
  punchTrim: 114,
  punchRate: 0.55,
  punchPos: "38% 50%",
  punchLines: ["« on va juste", "discuter »"],
  punchColor: "#C8102E",
  music: true,
};

const wowTankPull: MemeTwoBeatProps = {
  setupSrc: "lo_dungeon.mp4",
  setupTrim: 9,
  setupRate: 0.8,
  setupPos: "45% 50%",
  setupLines: ["Le tank :", "« t'inquiète, je pull", "tout, ça passe »"],
  setupLabel: "Le heal : …",
  punchAt: 100,
  punchSrc: "lo_boss.mp4",
  punchTrim: 92,
  punchRate: 0.5,
  punchPos: "58% 50%",
  punchLines: ["Ça passe pas."],
  music: true,
};

const gta6Soiree: TimeLadderProps = {
  title: ["Ma 1re soirée", "sur GTA 6 :"],
  steps: [
    { time: "21h00", text: "« juste 1h ce soir »", src: "gta_road.mp4", rate: 1 },
    { time: "21h30", text: "je regarde le coucher de soleil", src: "gta_sunset.mp4", rate: 0.45 },
    { time: "22h45", text: "toujours pas fait la 1re mission", src: "gta_iguana.mp4", rate: 0.5, pos: "60% 50%" },
    { time: "01h10", text: "voiture « empruntée », la police débarque", src: "gta_cops.mp4", rate: 0.6, pos: "62% 50%" },
    { time: "04h00", text: "« allez, une dernière »", src: "gta_night.mp4", rate: 0.8, pos: "62% 50%" },
  ],
  at: [0, 45, 90, 135, 185],
  music: true,
};

const wowRaccourci: MemeTwoBeatProps = {
  setupSrc: "lo_t243.mp4", setupTrim: 0, setupRate: 0.8, setupPos: "50% 50%",
  setupLines: ["Moi niveau 12 :", "« je coupe par là,", "ça ira plus vite »"],
  punchAt: 95, punchSrc: "lo_t583.mp4", punchTrim: 0, punchRate: 0.6, punchPos: "35% 50%",
  punchLines: ["Le raccourci :"], punchColor: "#7B2CBF",
  music: "comedy_spring_chicken.mp3", punchMusic: "epic_night_attack.mp3",
};
const wowCoucher: MemeTwoBeatProps = {
  setupSrc: "lo_t143.mp4", setupTrim: 0, setupRate: 0.8, setupPos: "50% 50%",
  setupLines: ["Ma copine :", "« tu viens te coucher ? »"],
  punchAt: 90, punchSrc: "lo_t43.mp4", punchTrim: 92, punchRate: 0.5, punchPos: "50% 50%",
  punchLines: ["Moi : « j'arrive,", "encore 1 donjon »"], punchColor: "#5A189A",
  music: "comedy_lurking_sloth.mp3", punchMusic: "epic_heroic_adventure.mp3",
};


// 18 Nov 12:30 — "13 ans d'attente / 9 mois d'attente" (baby = AI-generated, fictional; GTA = official launch trailer)
const deuxAttentes: TwoWaitsProps = {
  photo: "baby.png",
  focus: { x: 49, y: 36 },
  topClips: [
    { src: "gta_lowrider.mp4", rate: 0.9, len: 36 },
    { src: "gta_beach.mp4", rate: 0.9, len: 30 },
    { src: "gta_sunset.mp4", rate: 0.85, len: 24 },
  ],
  header: "Ce mois-ci :",
  topLabel: ["GTA 6 :", "13 ans d'attente…"],
  bottomLabel: ["Bébé :", "9 mois d'attente…"],
  punchAt: 90,
  punchLines: ["Des choix vont", "devoir être faits."],
  music: "urban_backbeat.mp3",
};


// 23 Nov — "J'invite mon daron en donjon" (life-of-a-player: dad dungeon group)
const wowDaron: MemeTwoBeatProps = {
  setupSrc: "lo_t23.mp4", setupTrim: 132, setupRate: 0.6, setupPos: "50% 50%",
  setupLines: ["J'invite mon daron", "en donjon :", "« t'inquiète papa,", "je t'explique »"],
  setupLabel: "Mon daron :",
  punchAt: 95, punchSrc: "lo_t463.mp4", punchTrim: 15, punchRate: 0.6, punchPos: "38% 50%",
  punchLines: ["« J'ai clean ce", "donjon en 2005. »"], punchColor: "#F0A500",
  music: "comedy_busybody.mp3", punchMusic: "epic_heroic_adventure.mp3",
};


// 24 Nov — list "Ton groupe de donjon WoW Forever" (life-of-a-player list, punch = "Toi")
const wowGroupe: TimeLadderProps = {
  title: ["Chaque groupe de", "donjon WoW Forever :"],
  steps: [
    { time: "Chasseur", text: "need sur tout, même la robe en tissu", src: "lo_t883.mp4", rate: 0.8 },
    { time: "Mage", text: "« 2 min, je mange »… 20 min", src: "lo_t263.mp4", rate: 0.8 },
    { time: "Voleur", text: "part juste après SON boss", src: "lo_t423.mp4", trim: 30, rate: 0.7 },
    { time: "Toi", text: "tu fais les trois.", src: "lo_t83.mp4", trim: 120, rate: 0.6 },
  ],
  at: [0, 50, 100, 150],
  music: true,
};


// 25 Nov — GTA 6 "je joue réglo" (life-of-a-player; official GTA VI launch trailer footage)
const gtaReglo: MemeTwoBeatProps = {
  setupSrc: "gta_road_c.mp4", setupTrim: 0, setupRate: 0.65, setupPos: "50% 50%",
  setupLines: ["Moi sur GTA 6 :", "« ce soir je joue", "réglo, je respecte", "les feux rouges »"],
  punchAt: 95, punchSrc: "gta_bike_c.mp4", punchTrim: 6, punchRate: 0.6, punchPos: "50% 50%",
  punchLines: ["30 secondes après :", "5 étoiles"], punchColor: "#FF2E88",
  music: "comedy_spring_chicken.mp3", punchMusic: "action_city_run.mp3",
};

// 26 Nov — Tier list #2 « C'est la faute de qui si le groupe wipe ? » (life-of-a-player; S = Le heal, revealed last)
const wipeTiers: TierListProps = {
  title: ["C'est la faute de qui", "si le groupe wipe ?"],
  subtitle: "WoW Forever",
  tiers: [
    { label: "S", color: "#E63946", items: ["Le heal"] },
    { label: "A", color: "#F48C06", items: ["Le tank", "Le mage AFK"] },
    { label: "B", color: "#F0C828", items: ["Le chasseur", "Son familier"] },
    { label: "C", color: "#50AA5A", items: ["Le boss", "Le lag"] },
  ],
  cta: "Le heal a toujours tort ?",
  source: "Source : le chat de groupe après le wipe",
  bg: "lo_dungeon.mp4",
  reveal: [24, 50, 76, 120],
  music: "comedy_mischief_loop.mp3",
};

// 27 Nov — "Mes potes : Warzone ce soir ?" / Moi depuis le 19 nov : Vice City (friend-group; CoD DMZ + official GTA VI trailer footage)
const gtaViceCity: MemeTwoBeatProps = {
  setupSrc: "dmz_sneak.mp4", setupTrim: 0, setupRate: 0.7, setupPos: "50% 50%",
  setupLines: ["Mes potes :", "« ce soir, Warzone", "comme d'hab ? »"],
  setupLabel: "Moi depuis le 19 nov :",
  punchAt: 90, punchSrc: "gta_beach.mp4", punchTrim: 0, punchRate: 0.5, punchPos: "50% 50%",
  punchLines: ["« Désolé, j'habite", "à Vice City", "maintenant. »"], punchColor: "#FF2E88",
  music: "action_behind_enemy_lines.mp3", punchMusic: "urban_3am_west_end.mp3",
};

// 28 Nov — "Mon pote : installe WoW Forever, on monte ensemble !" (life-of-a-player: friend who quits)
const wowPote: MemeTwoBeatProps = {
  setupSrc: "lo_orcs.mp4", setupTrim: 36, setupRate: 0.6, setupPos: "50% 50%",
  setupLines: ["Mon pote :", "« installe WoW Forever,", "on monte ensemble ! »"],
  setupLabel: "Une semaine plus tard :",
  punchAt: 95, punchSrc: "lo_boss.mp4", punchTrim: 100, punchRate: 0.6, punchPos: "50% 50%",
  punchLines: ["Lui : niveau 9.", "Moi : niveau 52."], punchColor: "#F0A500",
  music: "comedy_silly_boy.mp3", punchMusic: "epic_boss_battle.mp3",
};

// 29 Nov — GTA 6 « Ma voiture IRL vs ma voiture sur GTA 6 » (life-of-a-player: garage obsession)
const gtaLustre: MemeTwoBeatProps = {
  setupSrc: "gta_road_c.mp4", setupTrim: 0, setupRate: 0.65, setupPos: "50% 50%",
  setupLines: ["Ma voiture dans", "la vraie vie :", "pas lavée", "depuis 2024"],
  punchAt: 95, punchSrc: "gta_polish_c.mp4", punchTrim: 0, punchRate: 0.55, punchPos: "44% 50%",
  punchLines: ["Ma voiture sur GTA 6 :", "lustrée avant", "CHAQUE mission"], punchColor: "#FF2E88",
  music: "comedy_spring_chicken.mp3", punchMusic: "urban_patron_saint_of_heists.mp3",
};

// Value / save content (24 Nov). Facts: each row confirmed by >=2 sites (see formats doc Log).
const gtaReglages: GuideListProps = {
  series: "GUIDE GAMEDROP #1",
  title: ["GTA 6 :", "6 réglages à changer", "AVANT de jouer"],
  rows: [
    { title: "Flou de mouvement", detail: "Affichage", pill: "0 ou 1" },
    { title: "Tremblement caméra", detail: "Caméra", pill: "Désactivé" },
    { title: "Caméras ciné (crash, kill)", detail: "Caméra", pill: "0 ou 1" },
    { title: "Vitesse de déplacement", detail: "Jeu : courir sans appuyer", pill: "Trot" },
    { title: "Sous-titres", detail: "Interface", pill: "Tous les dialogues" },
    { title: "Réduction des acouphènes", detail: "Audio : stop au sifflement", pill: "Activée" },
  ],
  clips: [
    { src: "gta_road.mp4" },
    { src: "gta_cops.mp4" },
    { src: "gta_beach.mp4" },
    { src: "gta_night.mp4" },
    { src: "gta_swamp.mp4" },
    { src: "gta_polish.mp4" },
  ],
  first: 12,
  step: 45,
  cta: "ENREGISTRE-LA POUR TA PROCHAINE SESSION",
  music: "urban_3am_west_end.mp3",
};

const gtaAstuces: GuideListProps = {
  series: "GUIDE GAMEDROP #2",
  title: ["GTA 6 :", "6 trucs que le jeu", "ne t'explique PAS"],
  rows: [
    { title: "Mode Focus", detail: "Clique les 2 sticks en même temps", pill: "L3 + R3" },
    { title: "Planque ton cash", detail: "Plancher de la chambre de Jason", pill: "Avant BuckMe" },
    { title: "Mort = cash perdu", detail: "Mets-le à l'abri avant un coup", pill: "Attention" },
    { title: "Recherché ?", detail: "Change de tenue et de chapeau", pill: "Nouveau look" },
    { title: "App Waink", detail: "Scanne une voiture avant de la voler", pill: "Téléphone" },
    { title: "Pas de « rejouer »", detail: "Sauvegarde avant chaque chapitre", pill: "Sauvegarde" },
  ],
  clips: [
    { src: "gta_lowrider.mp4" },
    { src: "gta_duo_car.mp4" },
    { src: "gta_couple.mp4" },
    { src: "gta_cops.mp4" },
    { src: "gta_bike.mp4" },
    { src: "gta_polish.mp4" },
  ],
  first: 12,
  step: 48,
  cta: "ENREGISTRE-LA, TU ME REMERCIERAS",
  music: "urban_backbeat.mp3",
};

// 24 Nov redo — shot-first MemeFrame versions (whole 16:9 shot visible, setup text stays, punch holds ~2.7 s)
const fReglo: MemeFrameProps = {
  setupLines: ["Moi sur GTA 6 :", "« ce soir je joue réglo,", "je respecte le code »"],
  setupShot: { src: "gta6_t2.mp4", from: 34.5 },
  punchAt: 100, punchShot: { src: "gta6_t1.mp4", from: 64.05, rate: 0.6 },
  punchLines: ["30 min plus tard :", "je passe aux infos"],
  music: "comedy_spring_chicken.mp3", punchMusic: "action_city_run.mp3",
};
const fViceCity: MemeFrameProps = {
  setupLines: ["Mes potes :", "« ce soir, Warzone", "comme d'hab ? »"],
  setupShot: { src: "dmz_sneak.mp4", from: 0, rate: 0.8 },
  punchAt: 100, punchShot: { src: "gta6_t1.mp4", from: 13.0, rate: 0.6 },
  punchLines: ["Moi depuis le 19 nov :", "« Désolé, j'habite", "à Vice City »"], punchColor: "#FF4FA3",
  music: "action_behind_enemy_lines.mp3", punchMusic: "urban_3am_west_end.mp3",
};
const fMuscu: MemeFrameProps = {
  setupLines: ["Moi dans la vraie vie :", "zéro séance de sport", "depuis 2023"],
  setupShot: { src: "gta6_launch.mp4", from: 57.75, rate: 0.5 },
  punchAt: 95, punchShot: { src: "gta6_t2.mp4", from: 38.4, rate: 0.8 },
  punchLines: ["Mon perso sur GTA 6 :", "muscu à la plage", "tous les jours"],
  music: "comedy_lurking_sloth.mp3", punchMusic: "urban_funky_energy_loop.mp3",
};


// 25 Nov — WoW Forever shot-first (full official "Your Adventure Begins" trailer, footage/trailers/wowf_adventure.mp4)
const fWowBateau: MemeFrameProps = {
  setupLines: ["Moi sur WoW Forever :", "« je prends le bateau,", "j'en ai pour 2 min »"],
  setupShot: { src: "wowf_adventure.mp4", from: 169.4 },
  punchAt: 100, punchShot: { src: "wowf_adventure.mp4", from: 175.8 },
  punchLines: ["40 min plus tard :", "toujours à fixer", "l'horizon"], punchColor: "#7FD3FF",
  music: "comedy_busybody.mp3", punchMusic: "comedy_lurking_sloth.mp3", endSfx: "bruh",
};
const fWowPote: MemeFrameProps = {
  setupLines: ["Mon pote :", "« installe WoW Forever,", "on monte ensemble ! »"],
  setupShot: { src: "wowf_adventure.mp4", from: 162.6, rate: 0.45 },
  punchAt: 100, punchShot: { src: "wowf_adventure.mp4", from: 301.0, rate: 0.8 },
  punchLines: ["Une semaine plus tard :", "lui niveau 9,", "moi déjà en raid"], punchColor: "#F0A500",
  music: "comedy_silly_boy.mp3", punchMusic: "epic_boss_battle.mp3",
};

// 26 Nov — WoW Forever shot-first, for 1 Dec (official Game Overview trailer, footage/trailers/wowf_overview.mp4)
const fWowRdv: MemeFrameProps = {
  setupLines: ["Le groupe :", "« RDV devant le donjon", "à 21h pile ! »"],
  setupShot: { src: "wowf_overview.mp4", from: 244.0, rate: 0.75 },
  punchAt: 100, punchShot: { src: "wowf_overview.mp4", from: 157.0, rate: 0.8 },
  punchLines: ["22h15 :", "toujours tout seul", "à les attendre"], punchColor: "#B98CFF",
  music: "comedy_mischief_loop.mp3", punchMusic: "comedy_lurking_sloth.mp3",
};

// 29 Nov — WoW Forever shot-first, for 4 Dec (adventure 147 s: quest window « Bring Back the Bang » + NPCs / overview 185 s: characters lying by a campfire)
const fWowQuete: MemeFrameProps = {
  setupLines: ["22h sur WoW Forever :", "« allez, juste UNE quête", "et au lit »"],
  setupShot: { src: "wowf_adventure.mp4", from: 148.3, rate: 0.8 },
  punchAt: 100, punchShot: { src: "wowf_overview.mp4", from: 186.3, rate: 0.8 },
  punchLines: ["4h du mat :", "mon perso dort.", "Moi non."], punchColor: "#B98CFF",
  music: "comedy_mischief_loop.mp3", punchMusic: "comedy_lurking_sloth.mp3",
};

// 27 Nov — GTA 6 shot-first, for 2 Dec (Trailer 2: 66.3 s two people face to face in a parking lot / 49.8 s prison watchtower + barbed wire)
const fGtaPlan: MemeFrameProps = {
  setupLines: ["Mon pote sur GTA 6 :", "« t'inquiète, mon plan", "est parfait »"],
  setupShot: { src: "gta6_t2.mp4", from: 66.3, rate: 0.85 },
  punchAt: 100, punchShot: { src: "gta6_t2.mp4", from: 49.8, rate: 0.65 },
  punchLines: ["10 min plus tard :", "direction la prison"], punchColor: "#FF6B3D",
  music: "comedy_mischief_loop.mp3", punchMusic: "comedy_lurking_sloth.mp3", endSfx: "bruh",
};

// 28 Nov — WoW Forever tier list for 3 Dec (bg: official Game Overview trailer 254 s, red dungeon hall with a group fighting)
const donjonPhrases: TierListProps = {
  title: ["Pire phrase à entendre", "en donjon"],
  subtitle: "WoW Forever",
  tiers: [
    { label: "S", color: "#E63946", items: ["« Je reviens, je mange »"] },
    { label: "A", color: "#F48C06", items: ["« C'est mon 1er donjon »"] },
    { label: "B", color: "#F0C828", items: ["« Je peux need ? »"] },
    { label: "C", color: "#50AA5A", items: ["« T'as de l'eau ? »"] },
  ],
  cta: "Laquelle te fait quitter le groupe ?",
  source: "Source : 20 ans de groupes PU",
  bg: "wowf_overview.mp4", bgFrom: 254.6, bgRate: 0.4,
  reveal: [26, 54, 82, 125],
  music: "comedy_mischief_loop.mp3",
};


// 30 Nov — GTA 6 shot-first list (FrameList) for 5 Dec. Shots: launch 6.3 s hands polishing a car · t1 20.75 s flamingos flying over the swamp ·
// t1 23.3 s speedboat by the port · t1 65.75 s dirt-bike wheelies in the street · launch 11.7 s man on the phone in a parking lot
const lGtaMission: FrameListProps = {
  title: ["Moi, censé faire la", "1re mission de GTA 6 :"],
  steps: [
    { time: "14h00", text: ["je lustre ma bagnole"], shot: { src: "gta6_launch.mp4", from: 6.3, rate: 0.7 } },
    { time: "14h40", text: ["je regarde", "les flamants roses"], shot: { src: "gta6_t1.mp4", from: 20.75, rate: 0.6 } },
    { time: "15h30", text: ["petit tour en bateau"], shot: { src: "gta6_t1.mp4", from: 23.3, rate: 0.8 } },
    { time: "16h20", text: ["roues arrière", "avec les potes"], shot: { src: "gta6_t1.mp4", from: 65.75, rate: 0.5 } },
    { time: "17h00", text: ["Le gars de la mission :", "« T'ES OÙ ?! »"], shot: { src: "gta6_launch.mp4", from: 11.7, rate: 0.58 } },
  ],
  at: [0, 45, 90, 135, 180],
  punchColor: "#FFC400",
  music: "urban_funky_energy_loop.mp3", punchMusic: "comedy_lurking_sloth.mp3",
};

// 1 Dec — GTA 6 shot-first, for 6 Dec (Sunday). Trailer 2: 129.6 s POV from the couch, TV on + beer bottle /
// 134.5 s guy sprawled asleep on the sofa, woman in orange vest walks in and dives on him
const fGtaCanape: MemeFrameProps = {
  setupLines: ["Dimanche sur GTA 6 :", "« je regarde la télé", "5 min et je sors »"],
  setupShot: { src: "gta6_t2.mp4", from: 129.6 },
  punchAt: 100, punchShot: { src: "gta6_t2.mp4", from: 134.5 },
  punchLines: ["3h plus tard :", "toujours affalé", "sur le canapé"], punchColor: "#FFC400",
  music: "comedy_lurking_sloth.mp3", punchMusic: "comedy_silly_boy.mp3", endSfx: "bruh",
};


// 2 Dec — WoW Forever shot-first, for 7 Dec (adventure trailer 301.8 s raid group around big armored boss / 315 s character standing idle in town)
const fWowAfk: MemeFrameProps = {
  setupLines: ["Tout le raid se bat", "40 min contre le boss…"],
  setupShot: { src: "wowf_adventure.mp4", from: 301.8, rate: 0.75 },
  punchAt: 100, punchShot: { src: "wowf_adventure.mp4", from: 315.0, rate: 0.8 },
  punchLines: ["Le loot ? Pour le mec", "AFK tout le combat."], punchColor: "#F0C828",
  music: "comedy_mischief_loop.mp3", punchMusic: "comedy_lurking_sloth.mp3", endSfx: "bruh",
};

const fWowOurson: MemeFrameProps = {
  setupLines: ["La quête :", "« va chasser un petit", "ourson dans la montagne »"],
  setupShot: { src: "wowf_adventure.mp4", from: 15.3, rate: 0.8 },
  punchAt: 100, punchShot: { src: "wowf_overview.mp4", from: 201.05, rate: 0.6 },
  punchLines: ["Le « petit ourson » :"], punchColor: "#F0C828",
  music: "comedy_mischief_loop.mp3", punchMusic: "epic_boss_battle.mp3", endSfx: "bruh",
};

// 4 Dec — GTA 6 shot-first, for 9 Dec. Trailer 1: 60.5 s POV hands on the wheel → guy driving calmly /
// Trailer 2: 117.95–118.8 s car ploughs into a pile of burning police cars, seen through the windshield
// (pre-cut public/gta6_t2_fire.mp4: 0.5x slow-mo + last frame held 1.4 s, since the source shot is only 0.85 s)
const fGtaVolant: MemeFrameProps = {
  setupLines: ["Mon pote sur GTA 6 :", "« passe-moi le volant,", "je conduis comme un pro »"],
  setupShot: { src: "gta6_t1.mp4", from: 60.5, rate: 0.58 },
  punchAt: 100, punchShot: { src: "gta6_t2_fire.mp4", from: 0 },
  punchLines: ["2 min plus tard :", "carambolage en feu", "avec les flics"], punchColor: "#FF6B3D",
  music: "comedy_mischief_loop.mp3", punchMusic: "action_city_run.mp3", endSfx: "bruh",
};

// 7 Dec — GTA 6 shot-first meme for 12 Dec. t2 140.05 s couple on a jet ski in the sun / pre-cut gta6_t2_heli.mp4 (t2 147.3–148.2 boat chased by police helicopter, 0.5x + 1 s hold, on footage)
const fGtaJetski: MemeFrameProps = {
  setupLines: ["Moi sur GTA 6 :", "« ce soir, balade", "en jet-ski tranquille »"],
  setupShot: { src: "gta6_t2.mp4", from: 140.05, rate: 0.53 },
  punchAt: 100, punchShot: { src: "gta6_t2_heli.mp4", from: 0 },
  punchLines: ["10 min plus tard :", "l'hélico de la police", "aux fesses"], punchColor: "#FF6B3D",
  music: "urban_funky_energy_loop.mp3", punchMusic: "action_city_run.mp3", endSfx: "bruh",
};

// 8 Dec — WoW shot-first meme for 13 Dec. adventure 130.33 s two undead side by side in town (shot 130.3–131.97, 0.5x) /
// adventure 230.3 s parchment world map with the red dotted route drawn across both continents (shot to 233.2)
const fWowACote: MemeFrameProps = {
  setupLines: ["Mon pote sur WoW Forever :", "« la quête ? t'inquiète,", "c'est juste à côté »"],
  setupShot: { src: "wowf_adventure.mp4", from: 130.33, rate: 0.5 },
  punchAt: 98, punchShot: { src: "wowf_adventure.mp4", from: 230.3 },
  punchLines: ["Le « juste à côté » :", "l'autre bout du monde"], punchColor: "#F0C828",
  music: "comedy_mischief_loop.mp3", punchMusic: "epic_heroic_adventure.mp3", endSfx: "bruh",
};

// 9 Dec — WoW shot-first meme for 14 Dec. overview 203.28 s one armored character vs ONE small raptor in a jungle (0.5x) /
// overview 118.05 s a whole group of ogres walking out of their camp toward the camera (0.8x, cut before 121 s)
const fWowPull: MemeFrameProps = {
  setupLines: ["Moi sur WoW Forever :", "« je pull juste UN mob,", "tranquille »"],
  setupShot: { src: "wowf_overview.mp4", from: 203.28, rate: 0.5 },
  punchAt: 95, punchShot: { src: "wowf_overview.mp4", from: 118.05, rate: 0.8 },
  punchLines: ["2 secondes plus tard :", "tout le camp d'ogres"], punchColor: "#F0C828",
  music: "comedy_busybody.mp3", punchMusic: "epic_boss_battle.mp3", endSfx: "bruh",
};

// 15 Dec — WoW shot-first meme for 18 Dec. adventure 233.25 s a group of players running on foot down a dirt road (shot 233.2–237.33) /
// adventure 244.1 s one player on an armoured white horse riding along a road with players on foot running beside him (shot to ~248.3, 0.8x)
const fWowMonture: MemeFrameProps = {
  setupLines: ["Toute la guilde", "sur WoW Forever,", "niveau 39 : à pied"],
  setupShot: { src: "wowf_adventure.mp4", from: 233.25 },
  punchAt: 100, punchShot: { src: "wowf_adventure.mp4", from: 244.1, rate: 0.8 },
  punchLines: ["Le premier", "qui passe niveau 40 :"], punchColor: "#F0C828",
  music: "comedy_mischief_loop.mp3", punchMusic: "epic_heroic_adventure.mp3", endSfx: "bruh",
};

// 17 Dec — WoW shot-first meme for 20 Dec. Setup = adventure trailer 89.3 s (two players walking along a foggy beach),
// punch = overview trailer 171.6 s (character jumps off a tower and floats down with slow fall). Mage class colour on the punch.
const fWowMage: MemeFrameProps = {
  setupLines: ["La guilde sur WoW Forever :", "« on fait le grand tour", "à pied, 10 min »"],
  setupShot: { src: "wowf_adventure.mp4", from: 89.3 },
  punchAt: 100, punchShot: { src: "wowf_overview.mp4", from: 171.6 },
  punchLines: ["Le mage du groupe :"], punchColor: "#69CCF0",
  music: "comedy_busybody.mp3", punchMusic: "epic_honor_bound.mp3", endSfx: "anime-wow",
};

// 10 Dec — GTA 6 shot-first meme for 15 Dec. Pre-cut public/gta6_launch_chase.mp4 = launch trailer 46.88–47.94 s
// (green supercar speeds by, white Vice City police car drifts after it, 3 angles) at 0.5x + last frame held 1.4 s /
// pre-cut public/gta6_t2_dance.mp4 = Trailer 2 150.85–152.5 s (guy in teal T-shirt + cap doing a happy dance in a garage) at 0.65x + 0.5 s hold
const fGtaSeme: MemeFrameProps = {
  setupLines: ["Moi sur GTA 6 :", "20 min de course-poursuite", "avec les flics…"],
  setupShot: { src: "gta6_launch_chase.mp4", from: 0 },
  punchAt: 100, punchShot: { src: "gta6_t2_dance.mp4", from: 0 },
  punchLines: ["Moi quand je les", "sème enfin :"], punchColor: "#FF4FA3",
  music: "action_city_run.mp3", punchMusic: "urban_funky_energy_loop.mp3",
};

// 16 Dec — meme for 19 Dec. Shot first: launch trailer 11.75 s guy on the phone in a marina car park → 48.7 s dirt bike leaping off the elevated rail line
const fGtaRaccourci: MemeFrameProps = {
  setupLines: ["Mon pote au tel sur GTA 6 :", "« t'es où ?", "on t'attend en bas ! »"],
  setupShot: { src: "gta6_launch.mp4", from: 11.75, rate: 0.5 },
  punchAt: 100, punchShot: { src: "gta6_launch.mp4", from: 48.7, rate: 0.5 },
  punchLines: ["Moi : « j'arrive,", "je prends le raccourci »"], punchColor: "#FF4FA3",
  music: "urban_backbeat.mp3", punchMusic: "action_city_run.mp3",
};

// 19 Dec — GTA 6 shot-first meme for 22 Dec. Shot first: pre-cut public/gta6_t1_aerial.mp4 = Trailer 1 31.07–32.52 s night aerial of Vice City (island causeway, skyline lights; cuts at 31.03 / 32.57) at 0.5x + 0.6 s hold →
// pre-cut public/gta6_launch_iguana.mp4 = launch trailer 20.53–21.70 s (big green iguana crossing a road, close-up) at 0.5x + 0.5 s hold
const fGtaIguane: MemeFrameProps = {
  setupLines: ["Rockstar : « 10 ans", "de travail, la ville", "la plus détaillée", "de l'histoire »"],
  setupShot: { src: "gta6_t1_aerial.mp4", from: 0 },
  punchAt: 100, punchShot: { src: "gta6_launch_iguana.mp4", from: 0 },
  punchLines: ["Moi pendant 2 h :", "« attends, je suis l'iguane »"], punchColor: "#7CFC5A",
  music: "epic_kings_trailer.mp3", punchMusic: "comedy_lurking_sloth.mp3",
};

// 21 Dec — WoW Forever shot-first meme for 24 Dec (Christmas Eve). Shot first: pre-cut public/wowf_ov_santa.mp4 = overview 192.72–193.68 s
// (troll mage in red-and-gold robes sitting in the snow, stands up with glowing hands; cuts at 192.7 / 193.7) at 0.5x + 1.5 s hold →
// pre-cut public/wowf_ov_peluche.mp4 = overview 210.80–212.05 s (giant fluffy white-blue beast charging toward the camera at night; cut from the dungeon fight at 210.77) at 0.55x + 0.6 s hold
const fWowPeluche: MemeFrameProps = {
  setupLines: ["24 décembre, minuit :", "le Père Noël Horde", "arrive dans la neige"],
  setupShot: { src: "wowf_ov_santa.mp4", from: 0 },
  punchAt: 100, punchShot: { src: "wowf_ov_peluche.mp4", from: 0 },
  punchLines: ["Mon cadeau :", "une peluche", "niveau 60 élite"], punchColor: "#7FD8FF",
  music: "epic_heroic_adventure.mp3", punchMusic: "comedy_monsters_in_hotel.mp3", endSfx: "bruh",
};

// 22 Dec — GTA 6 shot-first meme for 25 Dec (Christmas Day). Shot first: pre-cut public/gta6_t2_tonton.mp4 = Trailer 2 13.70–18.80 s
// (older man in a Hawaiian shirt by a grey pickup, talking and waving his arm), letterbox cropped →
// pre-cut public/gta6_t2_toit.mp4 = Trailer 2 11.50–13.63 s (shirtless guy climbing up a ladder onto a roof), letterbox cropped + 0.6 s hold
const fGtaTonton: MemeFrameProps = {
  setupLines: ["Tonton au repas de Noël :", "« de mon temps, on", "jouait dehors, nous ! »"],
  setupShot: { src: "gta6_t2_tonton.mp4", from: 0.1 },
  punchAt: 100, punchShot: { src: "gta6_t2_toit.mp4", from: 0, rate: 0.8 },
  punchLines: ["Moi, 2 min plus tard :", "je m'enfuis par le toit"], punchColor: "#FF4FA3",
  music: "comedy_busybody.mp3", punchMusic: "comedy_silly_boy.mp3", endSfx: "bruh",
};

// 5 Dec — Tier list #4 for 10 Dec. bg = WoW Forever Game Overview trailer 197 s (group fight in a forest), blurred
const wowMorts: TierListProps = {
  title: ["Pire façon de mourir", "sur WoW Forever"],
  subtitle: "Tier list GameDrop #4",
  tiers: [
    { label: "S", color: "#E63946", items: ["Tomber du zeppelin"] },
    { label: "A", color: "#F48C06", items: ["Le mob élite niveau ??"] },
    { label: "B", color: "#F0C828", items: ["Les gardes de la ville"] },
    { label: "C", color: "#50AA5A", items: ["Noyé, j'ai oublié la jauge"] },
  ],
  cta: "Et toi, t'es mort comment ?",
  source: "Source : mon perso, 300 morts",
  bg: "wowf_overview.mp4", bgFrom: 197, bgRate: 0.4,
  reveal: [26, 54, 82, 125],
  music: "comedy_mischief_loop.mp3",
};


// 13 Dec — GTA 6 tier list for 16 Dec. bg = GTA VI launch trailer 46.8 s (green supercar chased by Vice City police car), blurred.
const gtaEtoiles: TierListProps = {
  title: ["Pire raison d'avoir", "5 étoiles sur GTA 6"],
  subtitle: "Tier list GameDrop #5",
  tiers: [
    { label: "S", color: "#E63946", items: ["Écraser un flamant rose"] },
    { label: "A", color: "#F48C06", items: ["Créneau dans un flic"] },
    { label: "B", color: "#F0C828", items: ["Piquer la voiture du flic"] },
    { label: "C", color: "#50AA5A", items: ["Braquage de supérette"] },
  ],
  cta: "Et toi, c'était quoi ta raison ?",
  source: "Source : mon casier judiciaire",
  bg: "gta6_launch.mp4", bgFrom: 46.8, bgRate: 0.4,
  reveal: [26, 54, 82, 125],
  music: "urban_patron_saint_of_heists.mp3",
};


// 6 Dec — WoW Forever shot-first list (FrameList) for 11 Dec. Shots: adventure 26.6 s tauren running across a field at sunset ·
// adventure 38.0 s bats flying over the sunset · overview 13.0 s group of ogres with maces · adventure 48.3 s three characters around a campfire ·
// overview 21.5 s caster fighting a giant stone golem
const lWowLevel: FrameListProps = {
  title: ["Moi, censé leveler", "ce soir sur WoW Forever :"],
  steps: [
    { time: "20h00", text: ["balade au", "coucher du soleil"], shot: { src: "wowf_adventure.mp4", from: 26.6, rate: 0.8 } },
    { time: "20h45", text: ["je regarde", "les chauves-souris passer"], shot: { src: "wowf_adventure.mp4", from: 38.0, rate: 0.7 } },
    { time: "21h30", text: ["je papote", "avec des ogres"], shot: { src: "wowf_overview.mp4", from: 13.0, rate: 0.7 } },
    { time: "22h15", text: ["pause au feu de camp"], shot: { src: "wowf_adventure.mp4", from: 48.3, rate: 0.7 } },
    { time: "23h30", text: ["Mon pote, lui :", "déjà sur un boss"], shot: { src: "wowf_overview.mp4", from: 21.5, rate: 0.5 } },
  ],
  at: [0, 45, 90, 135, 180],
  punchColor: "#F0C828",
  music: "comedy_mischief_loop.mp3", punchMusic: "epic_boss_battle.mp3",
};

// 14 Dec — WoW Forever shot-first list, for 17 Dec. Adventure 147.3 quest window (dwarves) / 168.3 big ship at harbour /
// 174.3 character on ship deck staring at the sea / overview 185.0 players lying by a campfire / adventure 162.6 two friends on a cliff, sunrise over the sea
const lWowUneQuete: FrameListProps = {
  title: ["Moi sur WoW Forever :", "« juste UNE quête", "et je dors »"],
  steps: [
    { time: "23h00", text: ["j'accepte UNE quête"], shot: { src: "wowf_adventure.mp4", from: 147.3, rate: 0.7 } },
    { time: "23h40", text: ["je prends le bateau"], shot: { src: "wowf_adventure.mp4", from: 168.3, rate: 0.8 } },
    { time: "0h30", text: ["je regarde la mer", "depuis le pont"], shot: { src: "wowf_adventure.mp4", from: 174.3, rate: 0.8 } },
    { time: "2h00", text: ["petite sieste", "au feu de camp"], shot: { src: "wowf_overview.mp4", from: 185.0, rate: 0.7 } },
    { time: "6h00", text: ["Le soleil se lève.", "Quête toujours", "pas rendue."], shot: { src: "wowf_adventure.mp4", from: 162.6, rate: 0.6 } },
  ],
  at: [0, 45, 90, 135, 180],
  punchColor: "#F0C828",
  music: "comedy_mischief_loop.mp3", punchMusic: "epic_heroic_adventure.mp3",
};

// 14 Dec — WoW Forever shot-first list, for 17 Dec (replaces FrameListWowUneQuete, too close to FrameWowQuete of 4 Dec).
// Overview 217.3 dungeon gate with banners / overview 197.0 group fight in a forest / adventure 61.0 dead purple creature with golden loot beam /
// overview 205.2 dwarf hunter with bow + his white bird pet
const lWowNeed: FrameListProps = {
  title: ["Moi en donjon", "sur WoW Forever :"],
  steps: [
    { time: "21h00", text: ["on entre", "dans le donjon"], shot: { src: "wowf_overview.mp4", from: 217.3, rate: 0.8 } },
    { time: "21h40", text: ["on se bat", "comme des fous"], shot: { src: "wowf_overview.mp4", from: 197.0, rate: 0.7 } },
    { time: "22h30", text: ["le boss tombe…", "LOOT !"], shot: { src: "wowf_adventure.mp4", from: 61.0, rate: 0.6 } },
    { time: "22h31", text: ["Le chasseur : « need,", "c'est pour", "mon familier »"], shot: { src: "wowf_overview.mp4", from: 205.2, rate: 0.6 } },
  ],
  at: [0, 45, 90, 135],
  punchColor: "#F0C828",
  music: "comedy_mischief_loop.mp3", punchMusic: "comedy_silly_boy.mp3",
};


// 20 Dec — WoW Forever shot-first list for 23 Dec (Christmas week). Overview: 239.5 snowy village with fir trees, tiny walker /
// 201.0 white polar bear in snow facing a caster (bear turns red-lit at 202.0) / 185.7 players lying around a campfire at night /
// 13.1 small red-robed character surrounded by giant ogres in a tavern (cut ~14.6)
const lWowReveillon: FrameListProps = {
  title: ["Mon réveillon de Noël", "sur WoW Forever :"],
  steps: [
    { time: "18h00", text: ["balade dans", "la neige"], shot: { src: "wowf_overview.mp4", from: 239.5, rate: 0.8 } },
    { time: "19h00", text: ["je croise", "un ours polaire"], shot: { src: "wowf_overview.mp4", from: 201.0, rate: 0.55 } },
    { time: "20h00", text: ["veillée au", "coin du feu"], shot: { src: "wowf_overview.mp4", from: 185.7, rate: 0.7 } },
    { time: "21h00", text: ["Moi au repas avec", "la belle-famille"], shot: { src: "wowf_overview.mp4", from: 13.1, rate: 0.5 } },
  ],
  at: [0, 45, 90, 135],
  punchColor: "#F0C828",
  music: "comedy_spring_chicken.mp3", punchMusic: "comedy_lurking_sloth.mp3",
};

// 18 Dec — WoW Forever tier list #6 for 21 Dec (Christmas week). bg = adventure trailer 301 s raid group vs big armored boss, blurred.
const wowNoel: TierListProps = {
  title: ["Meilleure excuse pour", "rater le repas de Noël"],
  subtitle: "Tier list WoW Forever #6",
  tiers: [
    { label: "S", color: "#E63946", items: ["« Le raid a besoin de moi »"] },
    { label: "A", color: "#F48C06", items: ["« Je suis le heal, là »"] },
    { label: "B", color: "#F0C828", items: ["« Je suis en file donjon »"] },
    { label: "C", color: "#50AA5A", items: ["« Je finis ma quête »"] },
  ],
  cta: "Et toi, t'as déjà raté Noël pour WoW ?",
  source: "Source : ma mère, chaque année",
  bg: "wowf_adventure.mp4", bgFrom: 301, bgRate: 0.4,
  reveal: [26, 54, 82, 125],
  music: "comedy_mischief_loop.mp3",
};

// 23 Dec — Tier list #7 for 26 Dec « Le 26 décembre sur WoW : meilleure façon de digérer » (S = déco à l'auberge, revealed last).
// bg = WoW Forever overview trailer 185.7 s (players lying by a campfire, resting), blurred
const wowDigerer: TierListProps = {
  title: ["Le 26, pour digérer", "sur WoW Forever"],
  subtitle: "Tier list WoW Forever #7",
  tiers: [
    { label: "S", color: "#E63946", items: ["Me déco à l'auberge (bonus repos)"] },
    { label: "A", color: "#F48C06", items: ["Farmer en /suivre derrière un pote"] },
    { label: "B", color: "#F0C828", items: ["Pêcher 3 h sur le ponton"] },
    { label: "C", color: "#50AA5A", items: ["Tank un donjon"] },
  ],
  cta: "Et toi, tu digères comment le 26 ?",
  source: "Source : 3 parts de bûche",
  bg: "wowf_overview.mp4", bgFrom: 185.7, bgRate: 0.4,
  reveal: [26, 54, 82, 125],
  music: "comedy_mischief_loop.mp3",
};


// 24 Dec — GTA 6 shot-first meme for 27 Dec. Pre-cuts of the Launch trailer (letterbox cropped 1920x960):
// gta6_launch_balcon.mp4 = 66.42–67.82 s couple embracing on a balcony at sunset, 0.45x + 0.3 s hold;
// gta6_launch_boom.mp4 = 52.36–53.46 s helicopter explodes over the night skyline behind a man on a rooftop, 0.5x + 0.9 s hold.
const fGtaPetards: MemeFrameProps = {
  setupLines: ["Mon plan pour le 31 :", "soirée tranquille", "en amoureux"],
  setupShot: { src: "gta6_launch_balcon.mp4", from: 0 },
  punchAt: 98, punchShot: { src: "gta6_launch_boom.mp4", from: 0 },
  punchLines: ["Les voisins avec", "leurs pétards :"], punchColor: "#FF6B3D",
  music: "comedy_lurking_sloth.mp3", punchMusic: "epic_boss_battle.mp3", endSfx: "vine-boom",
};

// 25 Dec — WoW shot-first meme for 28 Dec. Shot first: overview 52.15 s = big tauren jogging toward the camera in a
// grassy field at dusk (0.5x; dissolve in ~51.9, out ~54.0) → overview 185.7 s = players at a campfire, one lying face-down
// in the grass in the foreground (0.7x; shot runs to ~189).
const fWowFooting: MemeFrameProps = {
  setupLines: ["28 décembre :", "« je vais courir pour", "éliminer la bûche »"],
  setupShot: { src: "wowf_overview.mp4", from: 52.15, rate: 0.5 },
  punchAt: 100, punchShot: { src: "wowf_overview.mp4", from: 185.7, rate: 0.7 },
  punchLines: ["Moi au bout", "de 200 mètres :"], punchColor: "#FFC400",
  music: "epic_heroic_adventure.mp3", punchMusic: "comedy_lurking_sloth.mp3", endSfx: "bruh",
};

// 26 Dec — GTA 6 shot-first list for 29 Dec (New Year resolutions). Shots first, all letterbox-cropped pre-cuts:
// gta6_t2_muscu = Trailer 2 38.40–41.40 guy bench-pressing on a beach gym · gta6_t2_route = Trailer 2 34.70–38.10 calm
// highway driving POV, hands on the wheel · gta6_t1_news = Trailer 1 63.60–64.50 Weazel News « NO (OVER) TURNING ZONE! »
// aerial of a crash with an overturned car, 0.4x + 0.8 s hold.
const lGtaResolutions: FrameListProps = {
  title: ["Mes résolutions 2027", "sur GTA 6 :"],
  steps: [
    { time: "1er janvier", text: ["je me mets", "à la muscu"], shot: { src: "gta6_t2_muscu.mp4", from: 0, rate: 0.7 } },
    { time: "2 janvier", text: ["je conduis", "prudemment"], shot: { src: "gta6_t2_route.mp4", from: 0, rate: 0.8 } },
    { time: "3 janvier", text: ["Moi aux infos :"], shot: { src: "gta6_t1_news.mp4", from: 0 } },
  ],
  at: [0, 50, 100],
  punchColor: "#FF6B3D",
  music: "urban_funky_energy_loop.mp3", punchMusic: "comedy_lurking_sloth.mp3",
};

// 27 Dec — WoW Forever shot-first meme for 30 Dec (New Year's Eve countdown vs the guild raiding at midnight). Shots first:
// adventure 213.5–217.2 crowd of players standing on a ship deck, waiting (cut 213.45 / 217.25) · adventure 301.25–303.9
// raid group fighting a big golden armored boss in a dark hall (crossfade in until ~301.2, cut ~304).
const fWowMinuit: MemeFrameProps = {
  setupLines: ["31 décembre, 23h59 :", "tout le monde attend", "le décompte"],
  setupShot: { src: "wowf_adventure.mp4", from: 213.6, rate: 0.7 },
  punchAt: 100, punchShot: { src: "wowf_adventure.mp4", from: 301.3, rate: 0.7 },
  punchLines: ["Ma guilde", "à minuit :"], punchColor: "#FFC400",
  music: "comedy_busybody.mp3", punchMusic: "epic_boss_battle.mp3", endSfx: "bruh",
};


// 28 Dec — GTA 6 tier list #8 for 31 Dec (New Year's Eve). Background shot: Trailer 1 31.1–32.5 s = night aerial of Vice City
// (lit streets, causeway, skyline over the water), 0.2x so the single shot covers the whole video.
const gtaMinuit: TierListProps = {
  title: ["Où passer minuit", "sur GTA 6"],
  subtitle: "Tier list GameDrop #8",
  tiers: [
    { label: "S", color: "#E63946", items: ["En course-poursuite avec les flics"] },
    { label: "A", color: "#F48C06", items: ["Sur un jet ski en pleine mer"] },
    { label: "B", color: "#F0C828", items: ["Sur un toit de Vice City"] },
    { label: "C", color: "#50AA5A", items: ["À la plage avec les potes"] },
  ],
  cta: "Et toi, tu passes minuit où ?",
  source: "Source : mes 5 étoiles du 1er janvier",
  bg: "gta6_t1.mp4", bgFrom: 31.1, bgRate: 0.2,
  reveal: [26, 54, 82, 125],
  music: "urban_funky_energy_loop.mp3",
};

// 29 Dec — WoW Forever shot-first meme for 1 Jan 2027 (New Year's resolution). Shot first:
// pre-cut public/wowf_adv_serment.mp4 = adventure 84.24–85.76 s (night elf seen from behind on a cobblestone square raises her hand, like taking an oath; cuts 84.2 / 85.8), 0.5x + 0.4 s hold
// pre-cut public/wowf_ov_marchand.mp4 = overview 46.25–48.15 s (robed character at a shop counter, orc shopkeeper behind it, spreads her arms in a shrug), 0.65x + 0.3 s hold
const fWowSerment: MemeFrameProps = {
  setupLines: ["1er janvier :", "« je jure que cette année", "je garde mon or »"],
  setupShot: { src: "wowf_adv_serment.mp4", from: 0 },
  punchAt: 100, punchShot: { src: "wowf_ov_marchand.mp4", from: 0 },
  punchLines: ["2 janvier, au marchand :", "plus une pièce"], punchColor: "#FFC400",
  music: "comedy_mischief_loop.mp3", endSfx: "bruh",
};

// 30 Dec — GTA 6 shot-first meme for 2 Jan. Shot first: gta6_launch_salle = Launch trailer 56.45–57.78 s (muscular
// shirtless guy training on a cable machine in a dark gym; cuts 56.40 / 57.83), cropped 1920×960, 0.42x + 0.2 s hold
// (3.4 s) → gta6_launch_canape = Launch trailer 57.88–59.18 s (guy in a tank top slumped on a sofa, snack in hand,
// soda cup and game controller on the table; cuts 57.83 / 59.23), cropped, 0.5x + 0.4 s hold (3.03 s).
const fWowVacances: MemeFrameProps = {
  setupLines: ["Dimanche soir,", "dernier jour", "des vacances"],
  setupShot: { src: "wowf_adv_falaise.mp4", from: 0 },
  punchAt: 100, punchShot: { src: "wowf_adv_bateau.mp4", from: 0 },
  punchLines: ["Mes vacances :", "parties sans moi"], punchColor: "#FFC400",
  music: "epic_heroic_adventure.mp3", punchMusic: "comedy_lurking_sloth.mp3", endSfx: "record-scratch",
};
const fGtaNewMe: MemeFrameProps = {
  setupLines: ["Tout le monde", "le 2 janvier :", "« new year, new me »"],
  setupShot: { src: "gta6_launch_salle.mp4", from: 0 },
  punchAt: 100, punchShot: { src: "gta6_launch_canape.mp4", from: 0 },
  punchLines: ["Moi, la manette", "pas loin :"], punchColor: "#FF6B3D",
  music: "epic_heroic_adventure.mp3", punchMusic: "comedy_lurking_sloth.mp3", endSfx: "bruh",
};

// 1 Jan 2027 — WoW shot-first meme for Mon 4 Jan (la reprise). Setup: adventure 26.25–28.70 s, tauren + friend running across a meadow toward the sunrise (pre-cut wowf_adv_lever.mp4, 0.75x + 0.3 s hold). Punch: adventure 112.75–114.30 s, red-robed character lying eyes closed on a stone floor, dwarf kneeling over them (pre-cut wowf_adv_au_sol.mp4, cropped/zoomed, 0.5x + 0.5 s hold).
const fWowReprise: MemeFrameProps = {
  setupLines: ["Lundi 7h, la reprise :", "tout le monde repart", "plein d'énergie"],
  setupShot: { src: "wowf_adv_lever.mp4", from: 0 },
  punchAt: 100, punchShot: { src: "wowf_adv_au_sol.mp4", from: 0 },
  punchLines: ["Moi à 7h01 :", "déjà K.O."], punchColor: "#FFC400",
  music: "epic_heroic_adventure.mp3", punchMusic: "comedy_lurking_sloth.mp3", endSfx: "record-scratch",
};

// 2 Jan 2027 — GTA 6 tier list #9 for Tue 5 Jan (la reprise). Shot first: bg = pre-cut gta6_t2_route.mp4 (Trailer 2 34.70–38.10 s,
// driving POV on a sunny highway, hands on the wheel, pickup ahead, plane overhead), played at 0.48x so it covers the 7 s.
const gtaTrajet: TierListProps = {
  title: ["Aller au taf", "le jour de la reprise"],
  subtitle: "Tier list GTA 6 #9",
  tiers: [
    { label: "S", color: "#E63946", items: ["Poser un RTT (et jouer)"] },
    { label: "A", color: "#F48C06", items: ["En jet ski par la mer"] },
    { label: "B", color: "#F0C828", items: ["En moto sur le métro aérien"] },
    { label: "C", color: "#50AA5A", items: ["Dans les bouchons"] },
  ],
  cta: "Et toi, tu vas au taf comment ?",
  source: "Source : mon 3e café de la matinée",
  bg: "gta6_t2_route.mp4", bgFrom: 0, bgRate: 0.48,
  reveal: [26, 54, 82, 125],
  music: "urban_funky_energy_loop.mp3",
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="TierListSolo" component={TierList} durationInFrames={390} fps={30} width={1080} height={1920} defaultProps={soloTiers} />
      <Composition id="MemeLastQuest" component={MemeLastQuest} durationInFrames={300} fps={30} width={1080} height={1920} />
      <Composition id="MemeWarzoneDrop" component={MemeWarzoneDrop} durationInFrames={225} fps={30} width={1080} height={1920} />
      <Composition id="MemeDmzDiscret" component={MemeTwoBeat} durationInFrames={165} fps={30} width={1080} height={1920} defaultProps={dmzDiscret} />
      <Composition id="MemeDmzDiscretNoMusic" component={MemeTwoBeat} durationInFrames={165} fps={30} width={1080} height={1920} defaultProps={{ ...dmzDiscret, music: false }} />
      <Composition id="MemeWowAlliance" component={MemeTwoBeat} durationInFrames={160} fps={30} width={1080} height={1920} defaultProps={wowAlliance} />
      <Composition id="MemeWowTankPull" component={MemeTwoBeat} durationInFrames={160} fps={30} width={1080} height={1920} defaultProps={wowTankPull} />
      <Composition id="DemoBeatSwitch" component={MemeTwoBeat} durationInFrames={160} fps={30} width={1080} height={1920} defaultProps={{ ...wowAlliance, music: "comedy_mischief_loop.mp3", punchMusic: "epic_boss_battle.mp3" }} />
      <Composition id="MemeWowRaccourci" component={MemeTwoBeat} durationInFrames={150} fps={30} width={1080} height={1920} defaultProps={wowRaccourci} />
      <Composition id="MemeWowCoucher" component={MemeTwoBeat} durationInFrames={145} fps={30} width={1080} height={1920} defaultProps={wowCoucher} />
      <Composition id="PinOrgrimmarSilent" component={LocationPin} durationInFrames={139} fps={30} width={1080} height={1920} defaultProps={{ src: "ai_orgrimmar_launch.mp4", clipFrames: 139, place: "Orgrimmar", date: "4 novembre 2026, 23:59" }} />
      <Composition id="PinOrgrimmarMusic" component={LocationPin} durationInFrames={139} fps={30} width={1080} height={1920} defaultProps={{ src: "ai_orgrimmar_launch.mp4", clipFrames: 139, place: "Orgrimmar", date: "4 novembre 2026, 23:59", music: "epic_honor_bound.mp3" }} />
      <Composition id="PinOrgrimmarV2Silent" component={LocationPin} durationInFrames={177} fps={30} width={1080} height={1920} defaultProps={{ src: "ai_orgrimmar_build.mp4", clipFrames: 177, place: "Orgrimmar", date: "4 novembre 2026 · 23:59", look: "fantasy", flashEnd: true }} />
      <Composition id="PinOrgrimmarV2Music" component={LocationPin} durationInFrames={177} fps={30} width={1080} height={1920} defaultProps={{ src: "ai_orgrimmar_build.mp4", clipFrames: 177, place: "Orgrimmar", date: "4 novembre 2026 · 23:59", look: "fantasy", flashEnd: true, music: "epic_kings_trailer.mp3", musicStart: 153.1, musicEnd: 99, hitAt: 105, hitMusic: "epic_blockbuster_2.mp3", hitMusicStart: 66.7 }} />
      <Composition id="PinOrgrimmarV3" component={LocationPin} durationInFrames={305} fps={30} width={1080} height={1920} defaultProps={{ src: "ai_orgrimmar_long.mp4", clipFrames: 305, place: "Orgrimmar", date: "4 novembre 2026 · 23:59", look: "fantasy", flashEnd: true, soundtrack: "orgrimmar_soundtrack.mp3", question: "Tu y étais ?", questionAt: 215 }} />
      <Composition id="PinOrgrimmarV3Silent" component={LocationPin} durationInFrames={305} fps={30} width={1080} height={1920} defaultProps={{ src: "ai_orgrimmar_long.mp4", clipFrames: 305, place: "Orgrimmar", date: "4 novembre 2026 · 23:59", look: "fantasy", flashEnd: true, question: "Tu y étais ?", questionAt: 215 }} />
      <Composition id="PinFossoyeuse" component={LocationPin} durationInFrames={332} fps={30} width={1080} height={1920} defaultProps={{ src: "ai_fossoyeuse_after.mp4", clipFrames: 332, place: "Fossoyeuse", date: "5 novembre 2026 · 4h du matin", look: "fantasy", soundtrack: "fossoyeuse_soundtrack.mp3", question: "Tu y étais ?", questionAt: 200, questionTop: 1360 }} />
      <Composition id="TierListSoloV2" component={TierList} durationInFrames={225} fps={30} width={1080} height={1920} defaultProps={{ ...soloTiers, reveal: [30, 60, 90, 150] }} />
      <Composition id="MemeWarzoneDropV2" component={MemeWarzoneDrop} durationInFrames={145} fps={30} width={1080} height={1920} />
    <Composition id="ListGta6Soiree" component={TimeLadder} durationInFrames={230} fps={30} width={1080} height={1920} defaultProps={gta6Soiree} />
      <Composition id="MemeDeuxAttentes" component={TwoWaits} durationInFrames={140} fps={30} width={1080} height={1920} defaultProps={deuxAttentes} />
      <Composition id="MemeDeuxAttentesNoMusic" component={TwoWaits} durationInFrames={140} fps={30} width={1080} height={1920} defaultProps={{ ...deuxAttentes, music: undefined }} />
      <Composition id="MemeWowDaron" component={MemeTwoBeat} durationInFrames={145} fps={30} width={1080} height={1920} defaultProps={wowDaron} />
      <Composition id="MemeGtaReglo" component={MemeTwoBeat} durationInFrames={150} fps={30} width={1080} height={1920} defaultProps={gtaReglo} />
      <Composition id="TierListWipe" component={TierList} durationInFrames={175} fps={30} width={1080} height={1920} defaultProps={wipeTiers} />
      <Composition id="ListWowGroupe" component={TimeLadder} durationInFrames={192} fps={30} width={1080} height={1920} defaultProps={wowGroupe} />
      <Composition id="MemeGtaViceCity" component={MemeTwoBeat} durationInFrames={150} fps={30} width={1080} height={1920} defaultProps={gtaViceCity} />
      <Composition id="MemeWowPote" component={MemeTwoBeat} durationInFrames={145} fps={30} width={1080} height={1920} defaultProps={wowPote} />
      <Composition id="MemeGtaLustre" component={MemeTwoBeat} durationInFrames={145} fps={30} width={1080} height={1920} defaultProps={gtaLustre} />
      <Composition id="GuideGtaReglages" component={GuideList} durationInFrames={330} fps={30} width={1080} height={1920} defaultProps={gtaReglages} />
      <Composition id="GuideGtaAstuces" component={GuideList} durationInFrames={350} fps={30} width={1080} height={1920} defaultProps={gtaAstuces} />
      <Composition id="FrameGtaReglo" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fReglo} />
      <Composition id="FrameGtaViceCity" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fViceCity} />
      <Composition id="FrameGtaMuscu" component={MemeFrame} durationInFrames={175} fps={30} width={1080} height={1920} defaultProps={fMuscu} />
      <Composition id="FrameWowBateau" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fWowBateau} />
      <Composition id="FrameWowPote" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fWowPote} />
      <Composition id="FrameWowRdv" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fWowRdv} />
      <Composition id="TierWowPhrases" component={TierList} durationInFrames={210} fps={30} width={1080} height={1920} defaultProps={donjonPhrases} />
      <Composition id="FrameGtaPlan" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fGtaPlan} />
      <Composition id="FrameWowQuete" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fWowQuete} />
      <Composition id="FrameListGtaMission" component={FrameList} durationInFrames={265} fps={30} width={1080} height={1920} defaultProps={lGtaMission} />
      <Composition id="FrameGtaCanape" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fGtaCanape} />
      <Composition id="FrameWowAfk" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fWowAfk} />
      <Composition id="FrameWowOurson" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fWowOurson} />
      <Composition id="FrameGtaVolant" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fGtaVolant} />
      <Composition id="FrameListWowLevel" component={FrameList} durationInFrames={265} fps={30} width={1080} height={1920} defaultProps={lWowLevel} />
      <Composition id="FrameGtaJetski" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fGtaJetski} />
      <Composition id="FrameWowACote" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fWowACote} />
      <Composition id="FrameWowPull" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fWowPull} />
      <Composition id="FrameGtaRaccourci" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fGtaRaccourci} />
      <Composition id="FrameGtaSeme" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fGtaSeme} />
      <Composition id="TierWowMorts" component={TierList} durationInFrames={210} fps={30} width={1080} height={1920} defaultProps={wowMorts} />
      <Composition id="TierGtaEtoiles" component={TierList} durationInFrames={210} fps={30} width={1080} height={1920} defaultProps={gtaEtoiles} />
      <Composition id="FrameListWowUneQuete" component={FrameList} durationInFrames={265} fps={30} width={1080} height={1920} defaultProps={lWowUneQuete} />
      <Composition id="FrameListWowNeed" component={FrameList} durationInFrames={220} fps={30} width={1080} height={1920} defaultProps={lWowNeed} />
      <Composition id="FrameWowMonture" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fWowMonture} />
      <Composition id="FrameWowMage" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fWowMage} />
      <Composition id="FrameGtaIguane" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fGtaIguane} />
      <Composition id="FrameWowPeluche" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fWowPeluche} />
      <Composition id="FrameListWowReveillon" component={FrameList} durationInFrames={220} fps={30} width={1080} height={1920} defaultProps={lWowReveillon} />
      <Composition id="FrameGtaTonton" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fGtaTonton} />
      <Composition id="TierWowNoel" component={TierList} durationInFrames={210} fps={30} width={1080} height={1920} defaultProps={wowNoel} />
      <Composition id="TierWowDigerer" component={TierList} durationInFrames={210} fps={30} width={1080} height={1920} defaultProps={wowDigerer} />
      <Composition id="FrameGtaPetards" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fGtaPetards} />
      <Composition id="FrameWowFooting" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fWowFooting} />
      <Composition id="FrameListGtaResolutions" component={FrameList} durationInFrames={185} fps={30} width={1080} height={1920} defaultProps={lGtaResolutions} />
      <Composition id="FrameWowMinuit" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fWowMinuit} />
      <Composition id="TierGtaMinuit" component={TierList} durationInFrames={210} fps={30} width={1080} height={1920} defaultProps={gtaMinuit} />
      <Composition id="FrameWowSerment" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fWowSerment} />
      <Composition id="FrameGtaNewMe" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fGtaNewMe} />
      <Composition id="FrameWowVacances" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fWowVacances} />
      <Composition id="FrameWowReprise" component={MemeFrame} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={fWowReprise} />
      <Composition id="TierGtaTrajet" component={TierList} durationInFrames={210} fps={30} width={1080} height={1920} defaultProps={gtaTrajet} />
    </>
  );
};
