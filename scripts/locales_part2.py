"""Native chess-terminology locale definitions (Part 2: Slavic, Central/Eastern Europe, Greek, Turkish, RTL, Malay/Indonesian)."""

from __future__ import annotations

LOCALES_PART2: dict[str, dict[str, object]] = {
    "pl": {
        "messages": {
            "appName": "Czy to był poważny błąd?",
            "appDesc": "Śledzi Twoją partię szachów na żywo przez lokalny Stockfish i od razu zgłasza poważny błąd. Żadne dane nie opuszczają przeglądarki.",
            "popupSubtitle": "Lokalny Stockfish analizuje grę. Nic nie opuszcza przeglądarki.",
            "settingEnabled": "Włączone",
            "settingAnnounceOpponent": "Pokazuj błędy przeciwnika",
            "settingEngineDepth": "Głębokość silnika: $DEPTH$",
            "thresholdsLegend": "Progi (centypiony)",
            "severityOk": "OK",
            "severityInaccuracy": "Niedokładność",
            "severityMistake": "Błąd",
            "severityBlunder": "Poważny błąd",
            "playerYou": "Ty",
            "playerOpponent": "Przeciwnik",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Ocena",
            "labelBestMove": "Najlepszy ruch",
            "toastBestMove": "Najlepszy ruch: $MOVE$",
        },
        "store_description": (
            "Czy to był poważny błąd? obserwuje Twoją szachownicę na żywo i natychmiast ostrzega, gdy ruch powoduje wyraźną stratę w pozycji, korzystając z lokalnego silnika Stockfish w przeglądarce.\n\n"
            "Najważniejsze funkcje:\n"
            "• Automatyczne rozpoznawanie koloru bierek i pozycji na Lichess, Chess.com oraz Chessable.\n"
            "• Lokalna Ocena UCI po każdym posunięciu z perspektywy strony wykonującej ruch.\n"
            "• Czytelne powiadomienia oznaczające Niedokładność (?!), Błąd (?) oraz Poważny błąd (??) wraz ze zmianą pola Ocena i wskazaniem Najlepszy ruch.\n"
            "• Wygodne ustawienia: włączanie analizy, powiadomienia o ruchach przeciwnika, Głębokość silnika (4–22) oraz własne progi w centypionach.\n\n"
            "Prywatność:\n"
            "• W 100% lokalne działanie. Żadne pozycje ani posunięcia nie są wysyłane poza Twoją przeglądarkę."
        ),
    },
    "cs": {
        "messages": {
            "appName": "Udělal jsem hrubou chybu?",
            "appDesc": "Sleduje vaši živou šachovou partii pomocí lokálního Stockfishe a ihned hlásí hrubé chyby. Žádná data neopouštějí prohlížeč.",
            "popupSubtitle": "Lokální Stockfish sleduje partii. Nic neopouští váš prohlížeč.",
            "settingEnabled": "Zapnuto",
            "settingAnnounceOpponent": "Hlásit tahy soupeře",
            "settingEngineDepth": "Hloubka propočtu: $DEPTH$",
            "thresholdsLegend": "Prahové hodnoty (centipěšce)",
            "severityOk": "OK",
            "severityInaccuracy": "Nepřesnost",
            "severityMistake": "Chyba",
            "severityBlunder": "Hrubá chyba",
            "playerYou": "Vy",
            "playerOpponent": "Soupeř",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Hodnocení",
            "labelBestMove": "Nejlepší tah",
            "toastBestMove": "Nejlepší tah: $MOVE$",
        },
        "store_description": (
            "Udělal jsem hrubou chybu? sleduje vaši šachovnici během živé partie a okamžitě upozorní na tah, který výrazně zhorší pozici, pomocí lokálního motoru Stockfish přímo v prohlížeči.\n\n"
            "Hlavní funkce:\n"
            "• Automatické rozpoznání barvy figur a pozice na Lichess, Chess.com a Chessable.\n"
            "• Lokální Hodnocení Stockfish po každém půltahu z pohledu hráče na tahu.\n"
            "• Okamžitá upozornění rozlišující Nepřesnost (?!), Chyba (?) a Hrubá chyba (??), včetně změny Hodnocení a doporučení Nejlepší tah.\n"
            "• Nastavení v panelu rozšíření: zapnutí/vypnutí, sledování chyb soupeře, Hloubka propočtu (4–22) a vlastní prahy v centipěšcích.\n\n"
            "Soukromí:\n"
            "• 100% lokální analýza. Žádné pozice ani tahy neopouštějí váš prohlížeč."
        ),
    },
    "sk": {
        "messages": {
            "appName": "Urobil som hrubú chybu?",
            "appDesc": "Sleduje vašu živú šachovú partiu cez lokálny Stockfish a ihneď upozorní na hrubú chybu. Žiadne dáta neopúšťajú prehliadač.",
            "popupSubtitle": "Lokálny Stockfish sleduje partiu. Nič neopúšťa váš prehliadač.",
            "settingEnabled": "Zapnuté",
            "settingAnnounceOpponent": "Hlásiť ťahy súpera",
            "settingEngineDepth": "Hĺbka motora: $DEPTH$",
            "thresholdsLegend": "Limity (centipešiaky)",
            "severityOk": "OK",
            "severityInaccuracy": "Nepresnosť",
            "severityMistake": "Chyba",
            "severityBlunder": "Hrubá chyba",
            "playerYou": "Vy",
            "playerOpponent": "Súper",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Hodnotenie",
            "labelBestMove": "Najlepší ťah",
            "toastBestMove": "Najlepší ťah: $MOVE$",
        },
        "store_description": (
            "Urobil som hrubú chybu? monitoruje vašu šachovnicu naživo a okamžite vás upozorní, keď ťah výrazne stratí výhodu, pomocou lokálneho motora Stockfish priamo v prehliadači.\n\n"
            "Funkcie:\n"
            "• Automatická detekcia farby figúr a pozície na Lichess, Chess.com a Chessable.\n"
            "• Lokálne Hodnotenie po každom ťahu prepočítané z pohľadu hráča, ktorý práve ťahal.\n"
            "• Rýchle upozornenia na obrazovke pre Nepresnosť (?!), Chyba (?) a Hrubá chyba (??) spolu so zmenou poľa Hodnotenie a tipom Najlepší ťah.\n"
            "• Prispôsobiteľné nastavenia: zapnutie analýzy, hlásenie chýb súpera, Hĺbka motora (4–22) a prahy v centipešiakoch.\n\n"
            "Súkromie:\n"
            "• 100 % lokálny výpočet v prehliadači bez odosielania akýchkoľvek údajov."
        ),
    },
    "hu": {
        "messages": {
            "appName": "Baklövést követtem el?",
            "appDesc": "Helyi Stockfish motorral figyeli az élő sakkjátszmádat, és azonnal jelzi a baklövéseket. Semmilyen adat nem hagyja el a böngészőt.",
            "popupSubtitle": "Helyi Stockfish elemzi a partit. Semmi sem hagyja el a böngészőt.",
            "settingEnabled": "Engedélyezve",
            "settingAnnounceOpponent": "Ellenfél hibáinak jelzése",
            "settingEngineDepth": "Elemzési mélység: $DEPTH$",
            "thresholdsLegend": "Küszöbértékek (centigyalog)",
            "severityOk": "Rendben",
            "severityInaccuracy": "Pontatlanság",
            "severityMistake": "Hiba",
            "severityBlunder": "Baklövés",
            "playerYou": "Te",
            "playerOpponent": "Ellenfél",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Értékelés",
            "labelBestMove": "Legjobb lépés",
            "toastBestMove": "Legjobb lépés: $MOVE$",
        },
        "store_description": (
            "A Baklövést követtem el? élőben követi a sakktábládat, és abban a pillanatban figyelmeztet, amikor egy lépés komoly előnyt veszít – mindezt helyi Stockfish motorral a böngésződben.\n\n"
            "Főbb jellemzők:\n"
            "• Automatikus szín- és állásfelismerés Lichess, Chess.com és Chessable oldalakon.\n"
            "• Helyi Stockfish Értékelés minden lépés után, a lépő fél szemszögéből.\n"
            "• Azonnali sarokértesítések Pontatlanság (?!), Hiba (?) és Baklövés (??) esetén, az Értékelés változásával és az elszalasztott Legjobb lépés megjelölésével.\n"
            "• Rugalmas beállítások: elemzés ki- és bekapcsolása, ellenfél lépéseinek jelzése, Elemzési mélység (4–22) és centigyalog küszöbök.\n\n"
            "Adatvédelem:\n"
            "• 100%-ban helyi feldolgozás. Sem állások, sem lépések nem kerülnek ki a böngésződből."
        ),
    },
    "ro": {
        "messages": {
            "appName": "Am făcut o gafă?",
            "appDesc": "Urmărește partida ta de șah în direct cu Stockfish local și semnalează pe loc orice gafă. Nicio dată nu părăsește browserul.",
            "popupSubtitle": "Stockfish local îți analizează jocul. Nimic nu părăsește browserul.",
            "settingEnabled": "Activat",
            "settingAnnounceOpponent": "Anunță mutările adversarului",
            "settingEngineDepth": "Adâncime motor: $DEPTH$",
            "thresholdsLegend": "Praguri (centipioni)",
            "severityOk": "OK",
            "severityInaccuracy": "Inexactitate",
            "severityMistake": "Greșeală",
            "severityBlunder": "Gafă",
            "playerYou": "Tu",
            "playerOpponent": "Adversar",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Evaluare",
            "labelBestMove": "Cea mai bună mutare",
            "toastBestMove": "Cea mai bună mutare: $MOVE$",
        },
        "store_description": (
            "Am făcut o gafă? monitorizează tabla ta de șah în timp real și te avertizează imediat când o mutare pierde avantaj semnificativ, folosind un motor Stockfish local în browser.\n\n"
            "Funcționalități:\n"
            "• Detectare automată a culorii pieselor și a poziției pe Lichess, Chess.com și Chessable.\n"
            "• Evaluare UCI locală după fiecare mutare, raportată la jucătorul care tocmai a mutat.\n"
            "• Alerte rapide pe ecran pentru Inexactitate (?!), Greșeală (?) și Gafă (??), afișând diferența de Evaluare și Cea mai bună mutare.\n"
            "• Setări configurabile: activare rapidă, afișarea erorilor adversarului, Adâncime motor (4–22) și praguri în centipioni.\n\n"
            "Confidențialitate:\n"
            "• Analiză 100% locală. Nicio poziție sau mutare nu este transmisă în afara browserului tău."
        ),
    },
    "hr": {
        "messages": {
            "appName": "Jesam li napravio grubu pogrešku?",
            "appDesc": "Prati vašu šahovsku partiju uživo uz lokalni Stockfish i odmah javlja grubu pogrešku. Nijedan podatak ne napušta preglednik.",
            "popupSubtitle": "Lokalni Stockfish prati partiju. Ništa ne napušta vaš preglednik.",
            "settingEnabled": "Uključeno",
            "settingAnnounceOpponent": "Objavi poteze protivnika",
            "settingEngineDepth": "Dubina motora: $DEPTH$",
            "thresholdsLegend": "Pragovi (centipješaci)",
            "severityOk": "U redu",
            "severityInaccuracy": "Netočnost",
            "severityMistake": "Pogreška",
            "severityBlunder": "Gruba pogreška",
            "playerYou": "Vi",
            "playerOpponent": "Protivnik",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Procjena",
            "labelBestMove": "Najbolji potez",
            "toastBestMove": "Najbolji potez: $MOVE$",
        },
        "store_description": (
            "Jesam li napravio grubu pogrešku? prati vašu šahovsku ploču uživo i upozorava vas čim potez osjetno pokvari poziciju, pomoću lokalnog motora Stockfish unutar preglednika.\n\n"
            "Glavne značajke:\n"
            "• Automatsko prepoznavanje boje figura i pozicije na Lichessu, Chess.comu i Chessableu.\n"
            "• Lokalna Procjena nakon svakog poteza iz perspektive igrača koji je odigrao potez.\n"
            "• Trenutne obavijesti na zaslonu za Netočnost (?!), Pogreška (?) i Gruba pogreška (??), uz prikaz promjene polja Procjena i prijedlog Najbolji potez.\n"
            "• Prilagodljive postavke: uključivanje analize, praćenje protivnikovih pogrešaka, Dubina motora (4–22) te pragovi u centipješacima.\n\n"
            "Privatnost:\n"
            "• 100 % lokalna obrada u pregledniku bez slanja pozicija ili poteza na poslužitelje."
        ),
    },
    "sl": {
        "messages": {
            "appName": "Sem naredil hudo napako?",
            "appDesc": "Spremlja vašo šahovsko partijo v živo z lokalnim Stockfishem in takoj javi hudo napako. Noben podatek ne zapusti brskalnika.",
            "popupSubtitle": "Lokalni Stockfish spremlja igro. Nič ne zapusti brskalnika.",
            "settingEnabled": "Omogočeno",
            "settingAnnounceOpponent": "Opozori na poteze nasprotnika",
            "settingEngineDepth": "Globina motorja: $DEPTH$",
            "thresholdsLegend": "Meje (centikmetje)",
            "severityOk": "V redu",
            "severityInaccuracy": "Nenatančnost",
            "severityMistake": "Napaka",
            "severityBlunder": "Huda napaka",
            "playerYou": "Vi",
            "playerOpponent": "Nasprotnik",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Ocena",
            "labelBestMove": "Najboljša poteza",
            "toastBestMove": "Najboljša poteza: $MOVE$",
        },
        "store_description": (
            "Sem naredil hudo napako? v živo spremlja vašo šahovnico in vas takoj opozori, ko poteza občutno poslabša položaj, s pomočjo lokalnega pogona Stockfish v brskalniku.\n\n"
            "Ključne lastnosti:\n"
            "• Samodejno zaznavanje vaše barve in postavitve na Lichess, Chess.com ter Chessable.\n"
            "• Lokalna Ocena po vsaki potezi z vidika igralca, ki je pravkar povlekel potezo.\n"
            "• Takojšnja obvestila v kotu zaslona za Nenatančnost (?!), Napaka (?) in Huda napaka (??), vključno s spremembo vrednosti Ocena ter predlogom Najboljša poteza.\n"
            "• Nastavitve v pojavnem oknu: vklop ali izklop, prikaz napak nasprotnika, Globina motorja (4–22) in meje v centikmetih.\n\n"
            "Zasebnost:\n"
            "• 100-odstotno lokalno delovanje. Nobena pozicija ali poteza ne zapusti vašega brskalnika."
        ),
    },
    "el": {
        "messages": {
            "appName": "Έκανα αβλεψία;",
            "appDesc": "Παρακολουθεί ζωντανά τη σκακιστική παρτίδα με τοπικό Stockfish και ειδοποιεί αμέσως σε κάθε αβλεψία. Χωρίς αποστολή δεδομένων.",
            "popupSubtitle": "Το τοπικό Stockfish αναλύει την παρτίδα. Τίποτα δεν φεύγει έξω.",
            "settingEnabled": "Ενεργό",
            "settingAnnounceOpponent": "Ειδοποίηση για κινήσεις αντιπάλου",
            "settingEngineDepth": "Βάθος μηχανής: $DEPTH$",
            "thresholdsLegend": "Όρια (εκατοστά πιονιού)",
            "severityOk": "OK",
            "severityInaccuracy": "Ανακρίβεια",
            "severityMistake": "Λάθος",
            "severityBlunder": "Αβλεψία",
            "playerYou": "Εσείς",
            "playerOpponent": "Αντίπαλος",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Αξιολόγηση",
            "labelBestMove": "Καλύτερη κίνηση",
            "toastBestMove": "Καλύτερη κίνηση: $MOVE$",
        },
        "store_description": (
            "Το Έκανα αβλεψία; παρακολουθεί τη σκακιέρα σας σε πραγματικό χρόνο και σας ειδοποιεί τη στιγμή που μια κίνηση χάνει σημαντικό πλεονέκτημα, με τοπική μηχανή Stockfish μέσα στο πρόγραμμα περιήγησης.\n\n"
            "Δυνατότητες:\n"
            "• Αυτόματη αναγνώριση χρώματος και θέσης σε Lichess, Chess.com και Chessable.\n"
            "• Τοπική Αξιολόγηση Stockfish μετά από κάθε κίνηση, από την οπτική του παίκτη που έπαιξε.\n"
            "• Άμεσες ειδοποιήσεις για Ανακρίβεια (?!), Λάθος (?) και Αβλεψία (??), μαζί με τη μεταβολή στην Αξιολόγηση και την Καλύτερη κίνηση.\n"
            "• Ρυθμίσεις στο αναδυόμενο μενού: ενεργοποίηση/παύση, εμφάνιση λαθών αντιπάλου, Βάθος μηχανής (4–22) και προσαρμογή ορίων σε εκατοστά πιονιού.\n\n"
            "Απόρρητο:\n"
            "• 100% τοπική ανάλυση. Καμία θέση ή κίνηση δεν αποστέλλεται εκτός του προγράμματος περιήγησης."
        ),
    },
    "tr": {
        "messages": {
            "appName": "Vahim hata mı yaptım?",
            "appDesc": "Canlı satranç maçınızı yerel Stockfish ile izler ve vahim hata yaptığınız anda bildirir. Hiçbir veri tarayıcınızdan çıkmaz.",
            "popupSubtitle": "Yerel Stockfish maçınızı izler. Veriler tarayıcıdan çıkmaz.",
            "settingEnabled": "Etkin",
            "settingAnnounceOpponent": "Rakip hamlelerini bildir",
            "settingEngineDepth": "Motor derinliği: $DEPTH$",
            "thresholdsLegend": "Eşikler (santipiyon)",
            "severityOk": "Tamam",
            "severityInaccuracy": "İsabetsizlik",
            "severityMistake": "Hata",
            "severityBlunder": "Vahim hata",
            "playerYou": "Siz",
            "playerOpponent": "Rakip",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Değerlendirme",
            "labelBestMove": "En iyi hamle",
            "toastBestMove": "En iyi hamle: $MOVE$",
        },
        "store_description": (
            "Vahim hata mı yaptım?, canlı satranç tahtanızı takip eder ve bir hamle konum değerini ciddi biçimde düşürdüğü anda tarayıcınızdaki yerel Stockfish motoruyla sizi uyarır.\n\n"
            "Öne çıkan özellikler:\n"
            "• Lichess, Chess.com ve Chessable üzerinde otomatik taş rengi ve konum algılama.\n"
            "• Her hamleden sonra hamleyi yapan tarafın bakış açısına göre yerel UCI Değerlendirme hesabı.\n"
            "• İsabetsizlik (?!), Hata (?) ve Vahim hata (??) sınıflandırmasını, Değerlendirme farkını ve kaçırılan En iyi hamle önerisini gösteren anlık bildirimler.\n"
            "• Esnek ayarlar: takibi açıp kapatın, rakip hatalarını görün, Motor derinliği (4–22) seçin ve santipiyon eşiklerini düzenleyin.\n\n"
            "Gizlilik:\n"
            "• %100 yerel analiz. Hiçbir konum, hamle veya oyun verisi cihazınızdan dışarı gönderilmez."
        ),
    },
    "ru": {
        "messages": {
            "appName": "Это был зевок?",
            "appDesc": "Следит за вашей шахматной партией через локальный Stockfish и мгновенно сообщает про зевок. Данные не покидают браузер.",
            "popupSubtitle": "Локальный Stockfish следит за игрой. Данные остаются в браузере.",
            "settingEnabled": "Включено",
            "settingAnnounceOpponent": "Показывать ошибки соперника",
            "settingEngineDepth": "Глубина движка: $DEPTH$",
            "thresholdsLegend": "Пороги (сантипешки)",
            "severityOk": "ОК",
            "severityInaccuracy": "Неточность",
            "severityMistake": "Ошибка",
            "severityBlunder": "Зевок",
            "playerYou": "Вы",
            "playerOpponent": "Соперник",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Оценка",
            "labelBestMove": "Лучший ход",
            "toastBestMove": "Лучший ход: $MOVE$",
        },
        "store_description": (
            "«Это был зевок?» отслеживает вашу шахматную доску в реальном времени и сразу предупреждает, когда ход резко ухудшает позицию, используя локальный движок Stockfish прямо в браузере.\n\n"
            "Возможности:\n"
            "• Автоматическое определение вашего цвета и чтение позиции на Lichess, Chess.com и Chessable.\n"
            "• Локальная Оценка позиции после каждого полухода с точки зрения сделавшего ход игрока.\n"
            "• Мгновенные уведомления в углу экрана: Неточность (?!), Ошибка (?) и Зевок (??) с перепадом параметра Оценка и подсказкой Лучший ход.\n"
            "• Настройки во всплывающем окне: включение анализа, показ ошибок соперника, Глубина движка (4–22) и пороги в сантипешках.\n\n"
            "Приватность:\n"
            "• 100% локальный расчёт. Ни одна позиция и ни один ход не отправляются за пределы вашего браузера."
        ),
    },
    "uk": {
        "messages": {
            "appName": "Чи це був позіх?",
            "appDesc": "Стежить за вашою шаховою партією наживо через локальний Stockfish і миттєво сповіщає про позіх. Дані не залишають браузер.",
            "popupSubtitle": "Локальний Stockfish аналізує гру. Нічого не залишає браузер.",
            "settingEnabled": "Увімкнено",
            "settingAnnounceOpponent": "Показувати помилки суперника",
            "settingEngineDepth": "Глибина рушія: $DEPTH$",
            "thresholdsLegend": "Пороги (сантипішаки)",
            "severityOk": "ОК",
            "severityInaccuracy": "Неточність",
            "severityMistake": "Помилка",
            "severityBlunder": "Позіх",
            "playerYou": "Ви",
            "playerOpponent": "Суперник",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Оцінка",
            "labelBestMove": "Найкращий хід",
            "toastBestMove": "Найкращий хід: $MOVE$",
        },
        "store_description": (
            "«Чи це був позіх?» спостерігає за вашою шахівницею наживо та одразу попереджає, коли хід суттєво втрачає перевагу, використовуючи локальний рушій Stockfish безпосередньо у браузері.\n\n"
            "Основні можливості:\n"
            "• Автоматичне визначення кольору фігур і позиції на Lichess, Chess.com та Chessable.\n"
            "• Локальна Оцінка UCI після кожного ходу з погляду гравця, який щойно походив.\n"
            "• Миттєві сповіщення на сторінці: Неточність (?!), Помилка (?) або Позіх (??), із різницею показника Оцінка та підказкою Найкращий хід.\n"
            "• Гнучкі налаштування: увімкнення моніторингу, сповіщення про ходи суперника, Глибина рушія (4–22) і пороги в сантипішаках.\n\n"
            "Конфіденційність:\n"
            "• 100% локальний аналіз. Жодні позиції чи ходи не передаються на зовнішні сервери."
        ),
    },
    "ar": {
        "messages": {
            "appName": "هل ارتكبت خطأً فادحاً؟",
            "appDesc": "يراقب مباراتك الحية في الشطرنج بمحرك Stockfish محلي وينبهك فوراً عند وقوع خطأ فادح. لا تغادر أي بيانات متصفحك.",
            "popupSubtitle": "محرك Stockfish محلي يحلل مباراتك. لا يغادر شيء متصفحك.",
            "settingEnabled": "مفعّل",
            "settingAnnounceOpponent": "الإعلان عن نقلات الخصم",
            "settingEngineDepth": "عمق المحرك: $DEPTH$",
            "thresholdsLegend": "الحدود (سنتي بيدق)",
            "severityOk": "جيد",
            "severityInaccuracy": "عدم دقة",
            "severityMistake": "خطأ",
            "severityBlunder": "خطأ فادح",
            "playerYou": "أنت",
            "playerOpponent": "الخصم",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "التقييم",
            "labelBestMove": "أفضل نقلة",
            "toastBestMove": "أفضل نقلة: $MOVE$",
        },
        "store_description": (
            "يتابع «هل ارتكبت خطأً فادحاً؟» رقعة الشطرنج أثناء اللعب الحي وينبهك فور قيامك بنقلة تخسر أفضلية كبيرة، اعتماداً على محرك Stockfish يعمل محلياً داخل متصفحك.\n\n"
            "المزايا الرئيسية:\n"
            "• التعرف التلقائي على لون قطعك وقراءة الوضعية على Lichess وChess.com وChessable.\n"
            "• حساب التقييم محلياً بعد كل نقلة من منظور اللاعب الذي نفّذ النقلة.\n"
            "• إشعارات فورية في زاوية الشاشة تصنف الهفوات إلى عدم دقة (?!) أو خطأ (?) أو خطأ فادح (??)، مع عرض فرق التقييم وأفضل نقلة متاحة.\n"
            "• إعدادات مرنة: تشغيل أو إيقاف المتابعة، إظهار أخطاء الخصم، ضبط عمق المحرك (4–22)، وتخصيص حدود سنتي بيدق.\n\n"
            "الخصوصية:\n"
            "• تحليل محلي بنسبة 100% داخل المتصفح؛ لا يتم إرسال أي وضعيات أو نقلات إلى أي خادم خارجي."
        ),
    },
    "he": {
        "messages": {
            "appName": "האם עשיתי שגיאה חמורה?",
            "appDesc": "עוקב אחר משחק השחמט החי שלך עם מנוע Stockfish מקומי ומתריע מיד על כל שגיאה חמורה. שום מידע לא יוצא מהדפדפן.",
            "popupSubtitle": "Stockfish מקומי מנתח את המשחק. שום דבר לא יוצא מהדפדפן.",
            "settingEnabled": "מופעל",
            "settingAnnounceOpponent": "הצג גם טעויות של היריב",
            "settingEngineDepth": "עומק מנוע: $DEPTH$",
            "thresholdsLegend": "ספים (סנטי־רגלים)",
            "severityOk": "תקין",
            "severityInaccuracy": "אי־דיוק",
            "severityMistake": "טעות",
            "severityBlunder": "שגיאה חמורה",
            "playerYou": "את/ה",
            "playerOpponent": "יריב",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "הערכה",
            "labelBestMove": "המסע הטוב ביותר",
            "toastBestMove": "המסע הטוב ביותר: $MOVE$",
        },
        "store_description": (
            "התוסף «האם עשיתי שגיאה חמורה?» עוקב אחר לוח השחמט שלך בזמן אמת ומתריע ברגע שמסע מאבד יתרון משמעותי, באמצעות מנוע Stockfish הפועל מקומית בתוך הדפדפן.\n\n"
            "יכולות עיקריות:\n"
            "• זיהוי אוטומטי של צבע הכלים וקריאת העמדה באתרים Lichess, Chess.com ו־Chessable.\n"
            "• חישוב הערכה מקומי לאחר כל מסע מנקודת המבט של הצד ששיחק.\n"
            "• התראות מיידיות בפינת המסך המסווגות אי־דיוק (?!), טעות (?) ושגיאה חמורה (??), לצד שינוי ההערכה והצגת המסע הטוב ביותר.\n"
            "• הגדרות נוחות בחלונית התוסף: הפעלה או השהיה, הצגת טעויות היריב, בחירת עומק מנוע (4–22) והתאמת ספים בסנטי־רגלים.\n\n"
            "פרטיות:\n"
            "• ניתוח מקומי ב־100% בדפדפן. אף עמדה או מסע אינם נשלחים החוצה."
        ),
    },
    "id": {
        "messages": {
            "appName": "Apakah Saya Blunder?",
            "appDesc": "Memantau partai catur langsung Anda dengan Stockfish lokal dan memberi tahu saat Anda blunder. Tidak ada data keluar dari browser.",
            "popupSubtitle": "Stockfish lokal memantau permainan Anda. Data tetap di browser.",
            "settingEnabled": "Aktif",
            "settingAnnounceOpponent": "Umumkan langkah lawan",
            "settingEngineDepth": "Kedalaman engine: $DEPTH$",
            "thresholdsLegend": "Ambang batas (centipawn)",
            "severityOk": "OK",
            "severityInaccuracy": "Ketidakakuratan",
            "severityMistake": "Kesalahan",
            "severityBlunder": "Blunder",
            "playerYou": "Anda",
            "playerOpponent": "Lawan",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Evaluasi",
            "labelBestMove": "Langkah terbaik",
            "toastBestMove": "Langkah terbaik: $MOVE$",
        },
        "store_description": (
            "Apakah Saya Blunder? memantau papan catur langsung Anda dan memberi peringatan seketika saat sebuah langkah kehilangan posisi secara signifikan, ditenagai engine Stockfish lokal di dalam browser.\n\n"
            "Fitur utama:\n"
            "• Deteksi warna buah dan pembacaan posisi otomatis di Lichess, Chess.com, serta Chessable.\n"
            "• Evaluasi UCI lokal setelah setiap langkah dari sudut pandang pemain yang baru melangkah.\n"
            "• Notifikasi sudut layar untuk Ketidakakuratan (?!), Kesalahan (?), dan Blunder (??), lengkap dengan selisih Evaluasi serta Langkah terbaik.\n"
            "• Pengaturan lengkap di popup: aktifkan/nonaktifkan pemantauan, tampilkan kesalahan lawan, atur Kedalaman engine (4–22), dan ubah ambang centipawn.\n\n"
            "Privasi:\n"
            "• Analisis 100% lokal di perangkat Anda. Tidak ada posisi atau riwayat langkah yang dikirim keluar browser."
        ),
    },
    "ms": {
        "messages": {
            "appName": "Adakah Saya Buat Kesilapan Besar?",
            "appDesc": "Memantau permainan catur langsung anda dengan Stockfish tempatan dan memaklumkan kesilapan besar serta-merta. Tiada data keluar.",
            "popupSubtitle": "Stockfish tempatan memantau permainan. Tiada data keluar pelayar.",
            "settingEnabled": "Didayakan",
            "settingAnnounceOpponent": "Maklumkan langkah lawan",
            "settingEngineDepth": "Kedalaman enjin: $DEPTH$",
            "thresholdsLegend": "Ambang (sentipion)",
            "severityOk": "OK",
            "severityInaccuracy": "Kurang tepat",
            "severityMistake": "Kesilapan",
            "severityBlunder": "Kesilapan besar",
            "playerYou": "Anda",
            "playerOpponent": "Lawan",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Penilaian",
            "labelBestMove": "Langkah terbaik",
            "toastBestMove": "Langkah terbaik: $MOVE$",
        },
        "store_description": (
            "Adakah Saya Buat Kesilapan Besar? memerhati papan catur langsung anda dan memberi amaran sebaik sahaja sesuatu langkah merugikan kedudukan, menggunakan enjin Stockfish tempatan di dalam pelayar anda.\n\n"
            "Ciri utama:\n"
            "• Pengesanan warna buah dan kedudukan papan secara automatik di Lichess, Chess.com dan Chessable.\n"
            "• Penilaian Stockfish tempatan selepas setiap langkah mengikut sudut pandang pemain yang bergerak.\n"
            "• Pemberitahuan segera bagi Kurang tepat (?!), Kesilapan (?) dan Kesilapan besar (??), bersama perubahan Penilaian serta Langkah terbaik.\n"
            "• Tetapan mudah: aktifkan atau hentikan analisis, paparkan kesilapan lawan, laraskan Kedalaman enjin (4–22) dan sesuaikan ambang sentipion.\n\n"
            "Privasi:\n"
            "• Analisis 100% tempatan. Tiada kedudukan papan atau langkah permainan meninggalkan pelayar anda."
        ),
    },
}
