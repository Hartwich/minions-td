import type { LocalizedGameTextMap } from "@open-party-lab/game-core";

export const minionsTdText = {
  "de": {
    "displayName": "MinionsTD",
    "description": "Baue Tower, schicke Minions weiter und halte deine Lane laenger als die anderen.",
    "lobbySetup": {
      "title": "MinionsTD Setup",
      "description": "Waehle Map, Startleben und Startgold vor dem Rundenstart.",
      "fields": {
        "mapId": {
          "label": "Karte",
          "options": {
            "switchback": {
              "label": "Switchback"
            },
            "causeway": {
              "label": "Causeway"
            },
            "ziggurat": {
              "label": "Ziggurat"
            },
            "crossroads": {
              "label": "Crossroads"
            },
            "lockstep": {
              "label": "Lockstep"
            },
            "harbor": {
              "label": "Harbor"
            },
            "serpentine": {
              "label": "Serpentine"
            },
            "redoubt": {
              "label": "Redoubt"
            },
            "overpass": {
              "label": "Overpass"
            },
            "bastion": {
              "label": "Bastion"
            }
          }
        },
        "startingLives": {
          "label": "Startleben"
        },
        "startingGold": {
          "label": "Startgold"
        }
      }
    },
    "visual": {
      "eyebrow": "Turmverteidigung"
    }
  },
  "en": {
    "displayName": "MinionsTD",
    "description": "Build towers, send minions onward and keep your lane alive longer than your rivals.",
    "lobbySetup": {
      "title": "MinionsTD setup",
      "description": "Choose the map, starting lives and starting gold before the round.",
      "fields": {
        "mapId": {
          options: Object.fromEntries(["switchback", "causeway", "ziggurat", "crossroads", "lockstep", "harbor", "serpentine", "redoubt", "overpass", "bastion"].map(id => [id, { label: ({ switchback: "Switchback", causeway: "Causeway", ziggurat: "Ziggurat", crossroads: "Crossroads", lockstep: "Lockstep", harbor: "Harbor", serpentine: "Serpentine", redoubt: "Redoubt", overpass: "Overpass", bastion: "Bastion" } as Record<string, string>)[id] }])),
          "label": "Map"
        },
        "startingLives": {
          "label": "Starting lives"
        },
        "startingGold": {
          "label": "Starting gold"
        }
      }
    },
    "visual": {
      "eyebrow": "Tower Defense"
    }
  },
  "es": {
    "displayName": "MinionsTD",
    "description": "Construye torres, envía esbirros y mantén tu carril activo más tiempo que tus rivales.",
    "lobbySetup": { "title": "Configuración de MinionsTD", "description": "Elijan el mapa, las vidas iniciales y el oro inicial antes de empezar.", "fields": {
      "mapId": { "label": "Mapa", "options": {
        "switchback": { "label": "Zigzag" }, "causeway": { "label": "Calzada" }, "ziggurat": { "label": "Zigurat" }, "crossroads": { "label": "Cruce" }, "lockstep": { "label": "Paso coordinado" },
        "harbor": { "label": "Puerto" }, "serpentine": { "label": "Serpentina" }, "redoubt": { "label": "Reducto" }, "overpass": { "label": "Paso elevado" }, "bastion": { "label": "Bastión" }
      } }, "startingLives": { "label": "Vidas iniciales" }, "startingGold": { "label": "Oro inicial" }
    } }, "visual": { "eyebrow": "Defensa de torres" }
  },
  "fr": {
    "displayName": "MinionsTD",
    "description": "Construisez des tours, envoyez des sbires et gardez votre voie en vie plus longtemps que vos rivaux.",
    "lobbySetup": { "title": "Configuration de MinionsTD", "description": "Choisissez la carte, les vies de départ et l’or de départ avant la manche.", "fields": {
      "mapId": { "label": "Carte", "options": {
        "switchback": { "label": "Lacets" }, "causeway": { "label": "Chaussée" }, "ziggurat": { "label": "Ziggourat" }, "crossroads": { "label": "Carrefour" }, "lockstep": { "label": "Pas cadencé" },
        "harbor": { "label": "Port" }, "serpentine": { "label": "Serpentin" }, "redoubt": { "label": "Redoute" }, "overpass": { "label": "Passerelle" }, "bastion": { "label": "Bastion" }
      } }, "startingLives": { "label": "Vies de départ" }, "startingGold": { "label": "Or de départ" }
    } }, "visual": { "eyebrow": "Défense de tours" }
  },
  "pt-BR": {
    "displayName": "MinionsTD",
    "description": "Construa torres, envie lacaios e mantenha sua rota ativa por mais tempo que os rivais.",
    "lobbySetup": { "title": "Configuração do MinionsTD", "description": "Escolham o mapa, as vidas iniciais e o ouro inicial antes da rodada.", "fields": {
      "mapId": { "label": "Mapa", "options": {
        "switchback": { "label": "Zigue-zague" }, "causeway": { "label": "Passagem" }, "ziggurat": { "label": "Zigurate" }, "crossroads": { "label": "Encruzilhada" }, "lockstep": { "label": "Passo sincronizado" },
        "harbor": { "label": "Porto" }, "serpentine": { "label": "Serpentina" }, "redoubt": { "label": "Reduto" }, "overpass": { "label": "Viaduto" }, "bastion": { "label": "Bastião" }
      } }, "startingLives": { "label": "Vidas iniciais" }, "startingGold": { "label": "Ouro inicial" }
    } }, "visual": { "eyebrow": "Defesa de torres" }
  }
} as const satisfies LocalizedGameTextMap;
