import { normalizeLanguage, type SupportedLanguage } from "@open-party-lab/game-core";

const copy = {
  de: {
    room: "Raum", waitingRound: "Warte auf eine laufende Runde", waitingData: "Warte auf Spieldaten",
    starting: "Gleich geht es los", ended: "Runde vorbei", standings: "PUNKTESTAND",
    noPoints: "Noch keine Punkte.", ready: "Für die nächste Runde bereit melden.",
    nobody: "Niemand", placement: "MinionsTD Platzierung", map: "Karte",
    intro: "Intro", countdown: "Countdown", playing: "Spielen", locked: "Gesperrt",
    result: "Ergebnis", finished: "Fertig", waiting: "Warten",
    controls: "Tippe auf die Karte, wähle einen Bauplatz und verwalte deine Türme und Minions.",
    timeLimit: (name: string) => `${name} gewinnt nach Zeit.`,
    lastAlive: (name: string) => `${name} überlebt am längsten.`,
    preparation: (map: string) => `MinionsTD auf ${map} wird vorbereitet.`,
    mapLive: (map: string) => `Karte ${map} ist bereit. Baue und verbessere Türme und schicke Minions los.`,
    sent: (name: string, enemy: string, target: string, income: number) =>
      `${name} schickt ${enemy} an ${target}. Das Einkommen steigt auf ${income} Gold pro Tick.`
  },
  en: {
    room: "Room", waitingRound: "Waiting for the round to start.", waitingData: "Waiting for game data",
    starting: "Starting shortly", ended: "Round over", standings: "STANDINGS",
    noPoints: "No points yet.", ready: "Ready up for the next round.",
    nobody: "Nobody", placement: "MinionsTD placement", map: "Map",
    intro: "Intro", countdown: "Countdown", playing: "Playing", locked: "Locked",
    result: "Result", finished: "Finished", waiting: "Waiting",
    controls: "Tap your map to choose a build slot, manage your towers, or send minions.",
    timeLimit: (name: string) => `${name} wins after time runs out.`,
    lastAlive: (name: string) => `${name} survives the longest.`,
    preparation: (map: string) => `Preparing MinionsTD on ${map}.`,
    mapLive: (map: string) => `Map ${map} is live. Build, upgrade, and send minions.`,
    sent: (name: string, enemy: string, target: string, income: number) =>
      `${name} sends ${enemy} to ${target}. Income rises to ${income} gold per tick.`
  },
  es: {
    room: "Sala", waitingRound: "Esperando el inicio de la ronda.", waitingData: "Esperando los datos de la partida",
    starting: "La ronda está por empezar", ended: "Ronda terminada", standings: "CLASIFICACIÓN",
    noPoints: "Todavía no hay puntos.", ready: "Confirma que estás listo para la próxima ronda.",
    nobody: "Nadie", placement: "Posición en MinionsTD", map: "Mapa",
    intro: "Introducción", countdown: "Cuenta atrás", playing: "En juego", locked: "Bloqueado",
    result: "Resultado", finished: "Finalizado", waiting: "En espera",
    controls: "Toca el mapa para elegir dónde construir, administrar tus torres o enviar esbirros.",
    timeLimit: (name: string) => `${name} gana al agotarse el tiempo.`,
    lastAlive: (name: string) => `${name} sobrevive más tiempo.`,
    preparation: (map: string) => `Preparando MinionsTD en ${map}.`,
    mapLive: (map: string) => `${map} está listo. Construye y mejora torres y envía esbirros.`,
    sent: (name: string, enemy: string, target: string, income: number) =>
      `${name} envía a ${enemy} contra ${target}. Sus ingresos suben a ${income} de oro por ciclo.`
  },
  fr: {
    room: "Salon", waitingRound: "En attente du début de la manche.", waitingData: "En attente des données de jeu",
    starting: "La manche va commencer", ended: "Manche terminée", standings: "CLASSEMENT",
    noPoints: "Aucun point pour l’instant.", ready: "Indique que tu es prêt pour la prochaine manche.",
    nobody: "Personne", placement: "Classement MinionsTD", map: "Carte",
    intro: "Introduction", countdown: "Compte à rebours", playing: "En jeu", locked: "Verrouillé",
    result: "Résultat", finished: "Terminé", waiting: "En attente",
    controls: "Touche la carte pour choisir un emplacement, gérer tes tours ou envoyer des sbires.",
    timeLimit: (name: string) => `${name} gagne à la fin du temps imparti.`,
    lastAlive: (name: string) => `${name} survit le plus longtemps.`,
    preparation: (map: string) => `Préparation de MinionsTD sur ${map}.`,
    mapLive: (map: string) => `${map} est prête. Construis et améliore des tours, puis envoie des sbires.`,
    sent: (name: string, enemy: string, target: string, income: number) =>
      `${name} envoie ${enemy} contre ${target}. Son revenu passe à ${income} pièces d’or par cycle.`
  },
  "pt-BR": {
    room: "Sala", waitingRound: "Aguardando o início da rodada.", waitingData: "Aguardando os dados da partida",
    starting: "A rodada já vai começar", ended: "Rodada encerrada", standings: "CLASSIFICAÇÃO",
    noPoints: "Ainda não há pontos.", ready: "Confirme que está pronto para a próxima rodada.",
    nobody: "Ninguém", placement: "Colocação no MinionsTD", map: "Mapa",
    intro: "Introdução", countdown: "Contagem regressiva", playing: "Em jogo", locked: "Bloqueado",
    result: "Resultado", finished: "Encerrado", waiting: "Aguardando",
    controls: "Toque no mapa para escolher onde construir, gerenciar torres ou enviar lacaios.",
    timeLimit: (name: string) => `${name} vence quando o tempo acaba.`,
    lastAlive: (name: string) => `${name} sobrevive por mais tempo.`,
    preparation: (map: string) => `Preparando o MinionsTD em ${map}.`,
    mapLive: (map: string) => `${map} está pronto. Construa e melhore torres e envie lacaios.`,
    sent: (name: string, enemy: string, target: string, income: number) =>
      `${name} envia ${enemy} contra ${target}. Sua renda sobe para ${income} de ouro por ciclo.`
  }
};

export function getMinionsTdText(language?: SupportedLanguage) {
  return copy[normalizeLanguage(language)];
}
