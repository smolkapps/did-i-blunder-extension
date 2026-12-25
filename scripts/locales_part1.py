"""Native chess-terminology locale definitions (Part 1: English, Romance, Germanic, Nordic)."""

from __future__ import annotations

LOCALES_PART1: dict[str, dict[str, object]] = {
    "en": {
        "messages": {
            "appName": "Did I Blunder?",
            "appDesc": "Watches your live chess game and tells you the instant you blunder, using a local Stockfish engine. No data leaves your browser.",
            "popupSubtitle": "Local Stockfish watches your game. Nothing leaves your browser.",
            "settingEnabled": "Enabled",
            "settingAnnounceOpponent": "Announce opponent moves",
            "settingEngineDepth": "Engine depth: $DEPTH$",
            "thresholdsLegend": "Thresholds (centipawns)",
            "severityOk": "OK",
            "severityInaccuracy": "Inaccuracy",
            "severityMistake": "Mistake",
            "severityBlunder": "Blunder",
            "playerYou": "You",
            "playerOpponent": "Opponent",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Evaluation",
            "labelBestMove": "Best move",
            "toastBestMove": "Best move: $MOVE$",
        },
        "store_description": (
            "Did I Blunder? monitors your live chess board and alerts you the moment a move drops significant evaluation, powered by a local Stockfish engine running inside your browser.\n\n"
            "How it works:\n"
            "• Automatic colour and board detection on Lichess, Chess.com, and Chessable.\n"
            "• Local UCI Stockfish evaluation after every ply, normalized to the mover's perspective.\n"
            "• Instant corner toast notifications classifying moves as Inaccuracy (?!), Mistake (?), or Blunder (??), showing the evaluation swing and missed Best move when available.\n"
            "• Configurable settings in the toolbar popup: toggle monitoring, optionally announce opponent mistakes, adjust Engine depth (4–22), and customize centipawn thresholds.\n\n"
            "Privacy:\n"
            "• 100% local in-browser analysis. Zero board positions, moves, or telemetry ever leave your device."
        ),
    },
    "en_GB": {
        "messages": {
            "appName": "Did I Blunder?",
            "appDesc": "Watches your live chess game and alerts you the instant you blunder using a local Stockfish engine. No data leaves your browser.",
            "popupSubtitle": "Local Stockfish analyses your game. Nothing leaves your browser.",
            "settingEnabled": "Enabled",
            "settingAnnounceOpponent": "Announce opponent moves",
            "settingEngineDepth": "Engine depth: $DEPTH$",
            "thresholdsLegend": "Thresholds (centipawns)",
            "severityOk": "OK",
            "severityInaccuracy": "Inaccuracy",
            "severityMistake": "Mistake",
            "severityBlunder": "Blunder",
            "playerYou": "You",
            "playerOpponent": "Opponent",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Evaluation",
            "labelBestMove": "Best move",
            "toastBestMove": "Best move: $MOVE$",
        },
        "store_description": (
            "Did I Blunder? monitors your live chess board and alerts you the moment a move drops significant evaluation, powered by a local Stockfish engine running inside your browser.\n\n"
            "Key features:\n"
            "• Automatic player colour and board detection on Lichess, Chess.com, and Chessable.\n"
            "• Local UCI Stockfish Evaluation after every move, normalised to the active player's point of view.\n"
            "• Instant on-page notifications classifying slips as Inaccuracy (?!), Mistake (?), or Blunder (??), alongside the score swing and Best move when reported.\n"
            "• Customisable popup controls: enable or pause tracking, announce opponent moves, set Engine depth (4–22), and tune centipawn thresholds.\n\n"
            "Privacy:\n"
            "• 100% local analysis in your browser. No positions, moves, or personal data are ever transmitted."
        ),
    },
    "es": {
        "messages": {
            "appName": "¿Cometí un error grave?",
            "appDesc": "Analiza tu partida de ajedrez en directo con Stockfish local y te avisa al instante de cada error grave. Sin enviar datos.",
            "popupSubtitle": "Stockfish local analiza tu partida. Nada sale de tu navegador.",
            "settingEnabled": "Activado",
            "settingAnnounceOpponent": "Anunciar jugadas del rival",
            "settingEngineDepth": "Profundidad del motor: $DEPTH$",
            "thresholdsLegend": "Umbrales (centipeones)",
            "severityOk": "Correcto",
            "severityInaccuracy": "Imprecisión",
            "severityMistake": "Error",
            "severityBlunder": "Error grave",
            "playerYou": "Tú",
            "playerOpponent": "Rival",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Evaluación",
            "labelBestMove": "Mejor jugada",
            "toastBestMove": "Mejor jugada: $MOVE$",
        },
        "store_description": (
            "¿Cometí un error grave? observa tu tablero de ajedrez en directo y te avisa en cuanto una jugada pierde ventaja, utilizando un motor Stockfish local dentro de tu navegador.\n\n"
            "Características principales:\n"
            "• Detección automática de color y posición en Lichess, Chess.com y Chessable.\n"
            "• Evaluación con Stockfish local tras cada jugada, calculada desde el punto de vista de quien mueve.\n"
            "• Avisos inmediatos en pantalla que clasifican cada caída como Imprecisión (?!), Error (?) o Error grave (??), mostrando el cambio de Evaluación y la Mejor jugada disponible.\n"
            "• Ajustes rápidos: activa o pausa el análisis, muestra los fallos del rival, regula la Profundidad del motor (4–22) y personaliza los umbrales en centipeones.\n\n"
            "Privacidad:\n"
            "• Análisis 100 % local en tu ordenador. Ninguna posición ni jugada sale de tu navegador."
        ),
    },
    "es_419": {
        "messages": {
            "appName": "¿Cometí un error grave?",
            "appDesc": "Analiza tu partida de ajedrez en vivo con Stockfish local y te avisa al instante si cometes un error grave. Todo queda local.",
            "popupSubtitle": "Stockfish local sigue tu partida. Ningún dato sale del navegador.",
            "settingEnabled": "Activado",
            "settingAnnounceOpponent": "Anunciar jugadas del oponente",
            "settingEngineDepth": "Profundidad del motor: $DEPTH$",
            "thresholdsLegend": "Umbrales (centipeones)",
            "severityOk": "OK",
            "severityInaccuracy": "Imprecisión",
            "severityMistake": "Error",
            "severityBlunder": "Error grave",
            "playerYou": "Tú",
            "playerOpponent": "Oponente",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Evaluación",
            "labelBestMove": "Mejor jugada",
            "toastBestMove": "Mejor jugada: $MOVE$",
        },
        "store_description": (
            "¿Cometí un error grave? supervisa tu partida de ajedrez en vivo y te alerta al instante cuando una jugada pierde ventaja importante, usando un motor Stockfish local en tu navegador.\n\n"
            "Funciones principales:\n"
            "• Detección automática de tus piezas y lectura del tablero en Lichess, Chess.com y Chessable.\n"
            "• Evaluación jugada a jugada desde la perspectiva del jugador que acaba de mover.\n"
            "• Notificaciones discretas en la esquina para Imprecisión (?!), Error (?) y Error grave (??), con la diferencia de Evaluación y la Mejor jugada omitida.\n"
            "• Configuración flexible: activa o desactiva avisos, incluye jugadas del oponente, ajusta la Profundidad del motor (4–22) y define los umbrales en centipeones.\n\n"
            "Privacidad:\n"
            "• Procesamiento 100 % local en tu computadora. Ninguna posición ni movimiento se envía a servidores externos."
        ),
    },
    "pt_BR": {
        "messages": {
            "appName": "Cometi um erro grave?",
            "appDesc": "Acompanha sua partida de xadrez ao vivo com Stockfish local e avisa na hora quando há um erro grave. Nenhum dado sai do navegador.",
            "popupSubtitle": "Stockfish local analisa seu jogo. Nada sai do seu navegador.",
            "settingEnabled": "Ativado",
            "settingAnnounceOpponent": "Anunciar lances do adversário",
            "settingEngineDepth": "Profundidade da engine: $DEPTH$",
            "thresholdsLegend": "Limites (centipeões)",
            "severityOk": "OK",
            "severityInaccuracy": "Imprecisão",
            "severityMistake": "Erro",
            "severityBlunder": "Erro grave",
            "playerYou": "Você",
            "playerOpponent": "Adversário",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Avaliação",
            "labelBestMove": "Melhor lance",
            "toastBestMove": "Melhor lance: $MOVE$",
        },
        "store_description": (
            "Cometi um erro grave? acompanha seu tabuleiro de xadrez ao vivo e alerta imediatamente quando um lance derruba sua posição, usando uma engine Stockfish local dentro do navegador.\n\n"
            "Como funciona:\n"
            "• Identificação automática da sua cor e leitura da posição no Lichess, Chess.com e Chessable.\n"
            "• Avaliação local via UCI após cada lance, normalizada para quem acabou de jogar.\n"
            "• Alertas rápidos no canto da tela classificando Imprecisão (?!), Erro (?) e Erro grave (??), com a queda de Avaliação e o Melhor lance sugerido.\n"
            "• Controles completos no menu: ative ou pause os avisos, acompanhe lances do adversário, ajuste a Profundidade da engine (4–22) e configure os limites em centipeões.\n\n"
            "Privacidade:\n"
            "• Análise 100% local. Nenhuma posição, lance ou histórico de jogo sai do seu navegador."
        ),
    },
    "pt_PT": {
        "messages": {
            "appName": "Cometi um erro grave?",
            "appDesc": "Segue a tua partida de xadrez em direto com Stockfish local e avisa-te logo de cada erro grave. Nenhum dado sai do navegador.",
            "popupSubtitle": "O Stockfish local segue o teu jogo. Nada sai do teu navegador.",
            "settingEnabled": "Ativado",
            "settingAnnounceOpponent": "Anunciar lances do adversário",
            "settingEngineDepth": "Profundidade do motor: $DEPTH$",
            "thresholdsLegend": "Limiares (centipeões)",
            "severityOk": "OK",
            "severityInaccuracy": "Imprecisão",
            "severityMistake": "Erro",
            "severityBlunder": "Erro grave",
            "playerYou": "Tu",
            "playerOpponent": "Adversário",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Avaliação",
            "labelBestMove": "Melhor lance",
            "toastBestMove": "Melhor lance: $MOVE$",
        },
        "store_description": (
            "Cometi um erro grave? monitoriza a tua partida de xadrez em direto e alerta-te no momento em que um lance perde vantagem, através de um motor Stockfish local a correr no teu navegador.\n\n"
            "Funcionalidades:\n"
            "• Deteção automática da cor das tuas peças no Lichess, Chess.com e Chessable.\n"
            "• Avaliação local lance a lance, ajustada à perspetiva de quem acabou de jogar.\n"
            "• Notificações discretas no ecrã para Imprecisão (?!), Erro (?) e Erro grave (??), indicando a variação de Avaliação e o Melhor lance.\n"
            "• Opções configuráveis: ativa ou pausa o motor, mostra erros do adversário, define a Profundidade do motor (4–22) e personaliza os limiares em centipeões.\n\n"
            "Privacidade:\n"
            "• Processamento 100% local. Nenhuma posição ou lance é enviado para fora do teu navegador."
        ),
    },
    "fr": {
        "messages": {
            "appName": "Ai-je fait une gaffe ?",
            "appDesc": "Suit votre partie d’échecs en direct avec Stockfish local et signale chaque gaffe instantanément. Aucune donnée ne sort.",
            "popupSubtitle": "Stockfish local suit votre partie. Rien ne quitte le navigateur.",
            "settingEnabled": "Activé",
            "settingAnnounceOpponent": "Annoncer les coups adverses",
            "settingEngineDepth": "Profondeur du moteur : $DEPTH$",
            "thresholdsLegend": "Seuils (centipions)",
            "severityOk": "Correct",
            "severityInaccuracy": "Imprécision",
            "severityMistake": "Erreur",
            "severityBlunder": "Gaffe",
            "playerYou": "Vous",
            "playerOpponent": "Adversaire",
            "toastHeadline": "$PLAYER$ : $JUDGMENT$",
            "labelEvaluation": "Évaluation",
            "labelBestMove": "Meilleur coup",
            "toastBestMove": "Meilleur coup : $MOVE$",
        },
        "store_description": (
            "Ai-je fait une gaffe ? observe votre échiquier en direct et vous avertit dès qu’un coup fait chuter votre position, grâce à un moteur Stockfish exécuté localement dans votre navigateur.\n\n"
            "Points clés :\n"
            "• Détection automatique de votre couleur et lecture de la position sur Lichess, Chess.com et Chessable.\n"
            "• Évaluation UCI locale après chaque demi-coup, rapportée au point de vue du joueur qui vient de jouer.\n"
            "• Notifications discrètes classant les pertes en Imprécision (?!), Erreur (?) ou Gaffe (??), avec l’écart d’Évaluation et le Meilleur coup manqué.\n"
            "• Réglages dans la fenêtre d’extension : activation rapide, suivi des coups adverses, Profondeur du moteur (4–22) et seuils personnalisables en centipions.\n\n"
            "Confidentialité :\n"
            "• Analyse 100 % locale. Aucune position, aucun coup ni aucune donnée de navigation ne quittent votre appareil."
        ),
    },
    "de": {
        "messages": {
            "appName": "War das ein Patzer?",
            "appDesc": "Überwacht deine Live-Schachpartie per lokalem Stockfish und meldet Patzer sofort. Keine Spieldaten verlassen deinen Browser.",
            "popupSubtitle": "Lokales Stockfish prüft deine Partie. Nichts verlässt den Browser.",
            "settingEnabled": "Aktiviert",
            "settingAnnounceOpponent": "Gegnerische Züge melden",
            "settingEngineDepth": "Suchtiefe: $DEPTH$",
            "thresholdsLegend": "Schwellenwerte (Centipawns)",
            "severityOk": "OK",
            "severityInaccuracy": "Ungenauigkeit",
            "severityMistake": "Fehler",
            "severityBlunder": "Patzer",
            "playerYou": "Du",
            "playerOpponent": "Gegner",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Bewertung",
            "labelBestMove": "Bester Zug",
            "toastBestMove": "Bester Zug: $MOVE$",
        },
        "store_description": (
            "War das ein Patzer? beobachtet dein Schachbrett während laufender Partien und warnt dich sofort, wenn ein Zug deutlich an Stellungswert verliert – berechnet durch eine lokale Stockfish-Engine direkt im Browser.\n\n"
            "Funktionen:\n"
            "• Automatische Farberkennung und Stellungserfassung auf Lichess, Chess.com und Chessable.\n"
            "• Lokale Stockfish-Bewertung nach jedem Halbzug aus Sicht der ziehenden Seite.\n"
            "• Kompakte Einblendung bei Ungenauigkeit (?!), Fehler (?) oder Patzer (??) inklusive Änderung der Bewertung und verpasstem Besten Zug (Bester Zug).\n"
            "• Einstellbares Popup: Analyse ein- oder ausschalten, gegnerische Züge melden, Suchtiefe (4–22) wählen und Schwellenwerte in Centipawns anpassen.\n\n"
            "Datenschutz:\n"
            "• 100 % lokale Berechnung im Browser. Keine Stellungen, Züge oder Nutzungsdaten werden übertragen."
        ),
    },
    "it": {
        "messages": {
            "appName": "Ho fatto un errore grave?",
            "appDesc": "Segue la tua partita di scacchi dal vivo con Stockfish locale e segnala subito ogni errore grave. Nessun dato esce dal browser.",
            "popupSubtitle": "Stockfish locale analizza la partita. Nulla esce dal browser.",
            "settingEnabled": "Attivato",
            "settingAnnounceOpponent": "Segnala mosse avversarie",
            "settingEngineDepth": "Profondità motore: $DEPTH$",
            "thresholdsLegend": "Soglie (centipedoni)",
            "severityOk": "OK",
            "severityInaccuracy": "Imprecisione",
            "severityMistake": "Errore",
            "severityBlunder": "Errore grave",
            "playerYou": "Tu",
            "playerOpponent": "Avversario",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Valutazione",
            "labelBestMove": "Mossa migliore",
            "toastBestMove": "Mossa migliore: $MOVE$",
        },
        "store_description": (
            "Ho fatto un errore grave? osserva la tua scacchiera in tempo reale e ti avvisa non appena una mossa peggiora sensibilmente la posizione, usando un motore Stockfish locale nel browser.\n\n"
            "Caratteristiche:\n"
            "• Rilevamento automatico del colore e della posizione su Lichess, Chess.com e Chessable.\n"
            "• Valutazione Stockfish locale dopo ogni mossa, normalizzata dal punto di vista di chi ha appena mosso.\n"
            "• Notifiche immediate per Imprecisione (?!), Errore (?) ed Errore grave (??), con lo scarto di Valutazione e la Mossa migliore consigliata.\n"
            "• Controlli rapidi nel popup: attiva o metti in pausa, mostra gli errori dell’avversario, regola la Profondità motore (4–22) e imposta le soglie in centipedoni.\n\n"
            "Privacy:\n"
            "• Analisi 100% locale. Nessuna posizione o mossa lascia mai il tuo dispositivo."
        ),
    },
    "nl": {
        "messages": {
            "appName": "Maakte ik een blunder?",
            "appDesc": "Volgt je live schaakpartij met lokale Stockfish en meldt blunders direct. Geen enkele zet of stelling verlaat je browser.",
            "popupSubtitle": "Lokale Stockfish volgt je partij. Niets verlaat je browser.",
            "settingEnabled": "Ingeschakeld",
            "settingAnnounceOpponent": "Zetten van tegenstander melden",
            "settingEngineDepth": "Enginediepte: $DEPTH$",
            "thresholdsLegend": "Drempelwaarden (centipionnen)",
            "severityOk": "OK",
            "severityInaccuracy": "Onnauwkeurigheid",
            "severityMistake": "Fout",
            "severityBlunder": "Blunder",
            "playerYou": "Jij",
            "playerOpponent": "Tegenstander",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Evaluatie",
            "labelBestMove": "Beste zet",
            "toastBestMove": "Beste zet: $MOVE$",
        },
        "store_description": (
            "Maakte ik een blunder? kijkt mee met je live schaakpartij en waarschuwt je zodra een zet veel waarde verliest, aangedreven door een lokale Stockfish-engine in je browser.\n\n"
            "Belangrijkste functies:\n"
            "• Automatische kleur- en bordherkenning op Lichess, Chess.com en Chessable.\n"
            "• Lokale UCI-Evaluatie na elke zet vanuit het perspectief van de speler aan zet.\n"
            "• Directe meldingen in de hoek voor Onnauwkeurigheid (?!), Fout (?) en Blunder (??), inclusief het verschil in Evaluatie en de gemiste Beste zet.\n"
            "• Instelbaar via de pop-up: in- of uitschakelen, fouten van je tegenstander tonen, Enginediepte (4–22) kiezen en drempelwaarden in centipionnen aanpassen.\n\n"
            "Privacy:\n"
            "• 100% lokale analyse in je browser. Er worden geen stellingen, zetten of gegevens verstuurd."
        ),
    },
    "sv": {
        "messages": {
            "appName": "Gjorde jag en tabbe?",
            "appDesc": "Följer ditt schackparti live med lokal Stockfish och varnar direkt vid en tabbe. Ingen speldata lämnar din webbläsare.",
            "popupSubtitle": "Lokal Stockfish följer ditt parti. Inget lämnar webbläsaren.",
            "settingEnabled": "Aktiverad",
            "settingAnnounceOpponent": "Visa motståndarens misstag",
            "settingEngineDepth": "Motordjup: $DEPTH$",
            "thresholdsLegend": "Gränsvärden (centibönder)",
            "severityOk": "OK",
            "severityInaccuracy": "Inexakthet",
            "severityMistake": "Misstag",
            "severityBlunder": "Tabbe",
            "playerYou": "Du",
            "playerOpponent": "Motståndare",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Utvärdering",
            "labelBestMove": "Bästa drag",
            "toastBestMove": "Bästa drag: $MOVE$",
        },
        "store_description": (
            "Gjorde jag en tabbe? övervakar ditt schackbräde i realtid och meddelar dig direkt när ett drag tappar tydligt i ställning, med hjälp av en lokal Stockfish-motor i webbläsaren.\n\n"
            "Funktioner:\n"
            "• Automatisk färg- och ställningsavläsning på Lichess, Chess.com och Chessable.\n"
            "• Lokal Stockfish-Utvärdering efter varje drag ur spelarens perspektiv.\n"
            "• Tydliga hörnotiser som klassificerar Inexakthet (?!), Misstag (?) och Tabbe (??) med skillnad i Utvärdering samt Bästa drag.\n"
            "• Smidiga inställningar: slå på eller av, visa motståndarens drag, justera Motordjup (4–22) och ändra gränsvärden i centibönder.\n\n"
            "Integritet:\n"
            "• 100 % lokal analys. Inga ställningar eller drag skickas utanför din webbläsare."
        ),
    },
    "da": {
        "messages": {
            "appName": "Lavede jeg en brøler?",
            "appDesc": "Følger dit live skakparti med lokal Stockfish og giver besked med det samme ved en brøler. Ingen data forlader din browser.",
            "popupSubtitle": "Lokal Stockfish følger dit parti. Intet forlader din browser.",
            "settingEnabled": "Aktiveret",
            "settingAnnounceOpponent": "Vis modstanderens fejl",
            "settingEngineDepth": "Motordybde: $DEPTH$",
            "thresholdsLegend": "Grænseværdier (centibønder)",
            "severityOk": "OK",
            "severityInaccuracy": "Unøjagtighed",
            "severityMistake": "Fejl",
            "severityBlunder": "Brøler",
            "playerYou": "Dig",
            "playerOpponent": "Modstander",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Evaluering",
            "labelBestMove": "Bedste træk",
            "toastBestMove": "Bedste træk: $MOVE$",
        },
        "store_description": (
            "Lavede jeg en brøler? overvåger dit skakbræt under live-partier og advarer dig i samme øjeblik et træk taber afgørende terræn, drevet af en lokal Stockfish-motor direkte i browseren.\n\n"
            "Funktioner:\n"
            "• Automatisk registrering af brikfarve og stilling på Lichess, Chess.com og Chessable.\n"
            "• Lokal Stockfish-Evaluering efter hvert træk, regnet fra spilleren i trækkets synsvinkel.\n"
            "• Diskrete beskeder på siden for Unøjagtighed (?!), Fejl (?) og Brøler (??) med ændring i Evaluering og Bedste træk.\n"
            "• Indstillinger i værktøjslinjen: slå til og fra, vis modstanderens fejl, vælg Motordybde (4–22) og tilpas grænser i centibønder.\n\n"
            "Privatliv:\n"
            "• 100 % lokal beregning. Ingen stillinger eller træk forlader nogensinde din enhed."
        ),
    },
    "no": {
        "messages": {
            "appName": "Gjorde jeg en tabbe?",
            "appDesc": "Følger sjakkpartiet ditt direkte med lokal Stockfish og varsler med en gang du gjør en tabbe. Ingen data forlater nettleseren.",
            "popupSubtitle": "Lokal Stockfish følger partiet ditt. Ingenting forlater nettleseren.",
            "settingEnabled": "Aktivert",
            "settingAnnounceOpponent": "Varsle motstanderens trekk",
            "settingEngineDepth": "Motordybde: $DEPTH$",
            "thresholdsLegend": "Terskler (centibønder)",
            "severityOk": "OK",
            "severityInaccuracy": "Unøyaktighet",
            "severityMistake": "Feil",
            "severityBlunder": "Tabbe",
            "playerYou": "Du",
            "playerOpponent": "Motstander",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Evaluering",
            "labelBestMove": "Beste trekk",
            "toastBestMove": "Beste trekk: $MOVE$",
        },
        "store_description": (
            "Gjorde jeg en tabbe? følger med på sjakkbrettet ditt i sanntid og sier ifra straks et trekk taper stor fordel, ved hjelp av en lokal Stockfish-motor som kjører i nettleseren.\n\n"
            "Hovedfunksjoner:\n"
            "• Automatisk farge- og stillingslesing på Lichess, Chess.com og Chessable.\n"
            "• Lokal Stockfish-Evaluering etter hvert trekk, normalisert til spilleren som nettopp flyttet.\n"
            "• Raske varsler i hjørnet for Unøyaktighet (?!), Feil (?) og Tabbe (??), med utslag i Evaluering og Beste trekk.\n"
            "• Fleksible valg i menyen: skru av og på, vis motstanderens feil, juster Motordybde (4–22) og tilpass terskler i centibønder.\n\n"
            "Personvern:\n"
            "• 100 % lokal analyse i nettleseren. Ingen trekk eller stillinger sendes ut."
        ),
    },
    "fi": {
        "messages": {
            "appName": "Teinkö vakavan virheen?",
            "appDesc": "Seuraa shakkipeliäsi livenä paikallisella Stockfish-moottorilla ja ilmoittaa heti vakavasta virheestä. Data pysyy selaimessa.",
            "popupSubtitle": "Paikallinen Stockfish seuraa peliäsi. Mitään ei lähetetä ulos.",
            "settingEnabled": "Käytössä",
            "settingAnnounceOpponent": "Ilmoita vastustajan virheet",
            "settingEngineDepth": "Hakusyvyys: $DEPTH$",
            "thresholdsLegend": "Kynnysarvot (senttisotilaat)",
            "severityOk": "OK",
            "severityInaccuracy": "Epätarkkuus",
            "severityMistake": "Virhe",
            "severityBlunder": "Vakava virhe",
            "playerYou": "Sinä",
            "playerOpponent": "Vastustaja",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Arvio",
            "labelBestMove": "Paras siirto",
            "toastBestMove": "Paras siirto: $MOVE$",
        },
        "store_description": (
            "Teinkö vakavan virheen? seuraa käynnissä olevaa shakkipeliäsi ja ilmoittaa välittömästi, jos siirto heikentää asemaa selvästi, käyttäen selaimessa toimivaa paikallista Stockfish-moottoria.\n\n"
            "Ominaisuudet:\n"
            "• Automaattinen värin ja laudan tunnistus Lichessissä, Chess.comissa ja Chessablessa.\n"
            "• Paikallinen Stockfish-Arvio jokaisen siirron jälkeen siirtäjän näkökulmasta.\n"
            "• Selkeät ilmoitukset luokilla Epätarkkuus (?!), Virhe (?) ja Vakava virhe (??), mukana Arvio-muutos sekä Paras siirto.\n"
            "• Säädettävät asetukset: kytke seuranta päälle tai pois, näytä vastustajan virheet, valitse Hakusyvyys (4–22) ja muokkaa kynnysarvoja senttisotilaina.\n\n"
            "Tietosuoja:\n"
            "• 100 % paikallinen analyysi. Yhtään asemaa tai siirtoa ei lähetetä selaimen ulkopuolelle."
        ),
    },
    "ca": {
        "messages": {
            "appName": "He fet un error greu?",
            "appDesc": "Segueix la teva partida d’escacs en directe amb Stockfish local i t’avisa a l’instant de cada error greu. Cap dada surt.",
            "popupSubtitle": "Stockfish local analitza la partida. Res no surt del navegador.",
            "settingEnabled": "Activat",
            "settingAnnounceOpponent": "Anuncia les jugades del rival",
            "settingEngineDepth": "Profunditat del motor: $DEPTH$",
            "thresholdsLegend": "Llindars (centipeons)",
            "severityOk": "Correcte",
            "severityInaccuracy": "Imprecisió",
            "severityMistake": "Error",
            "severityBlunder": "Error greu",
            "playerYou": "Tu",
            "playerOpponent": "Rival",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Avaluació",
            "labelBestMove": "Millor jugada",
            "toastBestMove": "Millor jugada: $MOVE$",
        },
        "store_description": (
            "He fet un error greu? supervisa el teu tauler d’escacs en directe i t’avisa tan bon punt una jugada perd avantatge, amb un motor Stockfish local dins del navegador.\n\n"
            "Característiques:\n"
            "• Detecció automàtica del teu color i de la posició a Lichess, Chess.com i Chessable.\n"
            "• Avaluació amb Stockfish local després de cada jugada des del punt de vista de qui mou.\n"
            "• Avisos immediats en pantalla per a Imprecisió (?!), Error (?) i Error greu (??), amb el canvi d’Avaluació i la Millor jugada disponible.\n"
            "• Opcions configurables: activa o atura l’anàlisi, anuncia les errades del rival, ajusta la Profunditat del motor (4–22) i defineix els llindars en centipeons.\n\n"
            "Privadesa:\n"
            "• Anàlisi 100% local al navegador. Cap posició ni jugada s’envia a cap servidor."
        ),
    },
}
