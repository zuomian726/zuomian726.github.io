'use strict'

const $ = selector => document.querySelector(selector)
const all = selector => document.querySelectorAll(selector)
const labels = 'about games story hello backend developer explore watch life action download project play scan'.split(' ')
const languages = {
  en: {
    name: "English",
    menu: ["About","Games","My story","Hi, I’m","Backend Engineer","Game Developer","Explore games","Gameplay","School life sim","Pixel survival","Get the demo","Game page","Play now","WeChat"],
    bio: "I’m an old-school programmer with a soft spot for retro games. I used to scour every corner of a map for secrets. Now I get to hide them.",
    schoolText: "On day one, you pick a window seat on the school bus. A term later, you look straight to the back row. Four years at Maplewood High, and every day at three you get to decide where to go and who to wait for.",
    mengziText: "“I’ll be right back,” said your teacher. Three readings later, she’s still missing. The playground is crawling with zombies! Rescue 24 friends across eight stages with a little help from flying book pages and a packed lunch.",
    compliments: "Compliments in Mandarin",
    listen: "Try the voices",
    usStore: "US App Store",
    regions: "Regions & QR codes",
    player: "Music player",
    recordText: "Flip through your albums, pick a translucent blue record and drop the needle. Switch to a cassette or CD mid-song and keep listening from the same beat.",
    support: "Support & privacy",
    iosNote: "Free for iPhone and iPad in supported regions.",
    kuakuaText: "Spent all day on the couch? “You just took gold in competitive lounging!” Choose from 70 situations and five voices to hear one of 5,500 compliments for yourself or someone you love.",
    marathonType: "Marathon sim",
    marathonStore: "US App Store",
    marathonUrl: "https://apps.apple.com/us/app/marathon-legends/id6852524616",
    marathonText: "Two kilometres to go. The runner ahead picks up the pace. Stay in their slipstream or swing wide and hit four beats in a row to surge past? Pick your next start line from 2,113 races and chase a new personal best.",
    marathonShots: ["Running with the pack in Wuxi","At the starting line","Worldwide race calendar","Wuxi course map","Race day outfits"],
    academyDemo: "Playable demo · Desk games",
    academyOffline: "Offline HTML",
    academyText: "Sit next to Jie and win a game of Eraser Flick. For the rest of the day, every combo you finish restores extra stamina. Just here for a quick round? Try 10 minigames across 50 levels, from flicking bottle caps to taking on 100 rivals with your three roommates.",
    academyNote: "Each version saves separately. The Mac builds aren’t notarized by Apple.",
    academyShots: ["Morning on campus","Choose a classmate","407 Cap Clash","Paper plane at the clock tower","Room 407 vs 100"],
    storyTitle: "The sign says right. I go left.",
    storyDetour: "The village elder begs me to hurry east to the castle. I nod solemnly, step outside and head west. I hug every wall, try every door and walk straight into the first waterfall I see. Twice, just in case.",
    storyCoin: "Sometimes a ten-minute detour earns me a single gold coin. I love that little chime. It feels like the person who hid the coin all those years ago just reached through the screen to give me a high five.",
    storyRetro: "That’s what keeps me coming back to retro games. A few blue pixels flicker and I can hear the river. A tiny figure on a bridge says “See you tomorrow,” and now I’ve got plans for tomorrow.",
    storyMaking: "Somewhere along the way I started redesigning games in my head. What if I missed the school bus? Could I follow the river to school? What if I met that classmate I’d been working up the nerve to talk to? Then it hit me. I’d been writing software for years. Why was I waiting for someone else to make this game?",
    storyBridge: "So I built that path into After School. You can catch the bus or walk along the river and cross the wooden bridge. If you like taking the long way, try that walk again when it snows.",
    storyAI: "Lately I’ve been into vibe coding. When I catch myself thinking “What if…”, I can try it out with AI while the idea is still fresh. I used to say “One more round.” Now I say “One more playtest.” Sounds much more professional.",
    coinPick: "Pick up the coin",
    coinFound: "Ding! I knew you’d come this way.",
    how: "Scan with WeChat or press and hold the code inside WeChat."
  },
  de: {
    name: "Deutsch",
    menu: ["Über mich","Spiele","Meine Geschichte","Hallo, ich bin","Backend-Entwickler","Spieleentwickler","Spiele ansehen","Spielvideo","Schulsimulation","Pixel-Survival","Demo laden","Spielseite","Jetzt spielen","WeChat"],
    bio: "Ich bin Programmierer der alten Schule und liebe Retrospiele. Früher habe ich jeden Winkel der Karte nach Geheimnissen abgesucht. Jetzt darf ich sie selbst verstecken.",
    schoolText: "Am ersten Tag nimmst du im Schulbus einen Fensterplatz. Ein Halbjahr später schaust du zuerst in die letzte Reihe. Vier Jahre an der Maplewood High. Jeden Tag um drei entscheidest du, wohin du gehst und auf wen du wartest.",
    mengziText: "Die Lehrerin wollte gleich zurück sein. Jetzt steht sie mitten unter Zombies! Rette in acht Leveln 24 Menschen. Fliegende Buchseiten und ein Pausenbrot helfen dir dabei.",
    compliments: "Komplimente auf Mandarin",
    listen: "Stimmen anhören",
    usStore: "US App Store",
    regions: "Regionen & QR-Codes",
    player: "Musikplayer",
    recordText: "Stöbere in deinen Alben, such dir eine durchscheinende blaue Platte aus und setz die Nadel auf. Wechsle mitten im Song zu Kassette oder CD und hör nahtlos weiter.",
    support: "Hilfe & Datenschutz",
    iosNote: "In unterstützten Regionen kostenlos für iPhone und iPad.",
    kuakuaText: "Den ganzen Tag auf dem Sofa verbracht? „Gold im Stillhalten, und das mit null Schritten!“ Wähle aus 70 Situationen und fünf Stimmen und hör dir eines von 5.500 Komplimenten an. Für dich oder für jemanden, den du magst.",
    marathonType: "Marathonsimulation",
    marathonStore: "App Store",
    marathonUrl: "https://apps.apple.com/de/app/%E4%BC%A0%E5%A5%87%E9%A9%AC%E6%8B%89%E6%9D%BE/id6852524616",
    marathonText: "Noch zwei Kilometer. Vor dir zieht das Tempo an. Bleibst du im Windschatten oder scherst du aus und triffst vier Beats in Folge, um vorbeizuziehen? Such dir eines von 2.113 Rennen aus und knacke deine Bestzeit.",
    marathonShots: ["Im Läuferfeld in Wuxi","Am Start","Weltweiter Rennkalender","Streckenkarte von Wuxi","Laufoutfits"],
    academyDemo: "Demo · Pausenspiele",
    academyOffline: "Offline-HTML",
    academyText: "Setz dich zu Jie und gewinne beim Radierkick. Dann holst du dir heute mit jeder vollen Kombo mehr Ausdauer zurück. In 10 Minispielen mit 50 Leveln schnippst du Kronkorken oder trittst mit den drei anderen aus Zimmer 407 gegen 100 Gegner an.",
    academyNote: "Jede Version hat eigene Spielstände. Die Mac-Versionen sind nicht von Apple notarisiert.",
    academyShots: ["Morgens auf dem Schulhof","Sitznachbarn wählen","407 Tischduell","Papierflieger am Uhrturm","Zimmer 407 gegen 100"],
    storyTitle: "Der Pfeil zeigt nach rechts. Ich gehe links.",
    storyDetour: "Der Dorfälteste bittet mich, sofort zur Burg im Osten zu eilen. Ich nicke ernst, verlasse das Dorf und laufe nach Westen. Ich taste jede Mauer ab, probiere jede Tür und renne geradewegs in den ersten Wasserfall. Zur Sicherheit zweimal.",
    storyCoin: "Manchmal finde ich nach zehn Minuten Umweg eine einzige Goldmünze. Ich liebe dieses leise Klingeln. Als würde mir die Person, die sie vor Jahren versteckt hat, durch den Bildschirm hindurch die Hand zum Abklatschen reichen.",
    storyRetro: "Deshalb komme ich immer wieder zu Retrospielen zurück. Ein paar blaue Pixel flackern und schon höre ich den Fluss. Eine kleine Figur auf der Brücke sagt „Bis morgen!“ und plötzlich habe ich morgen etwas vor.",
    storyMaking: "Irgendwann fing ich an, die Spiele im Kopf umzubauen. Was, wenn ich den Schulbus verpasse? Komme ich am Fluss entlang zur Schule? Und wenn ich auf der Brücke jemanden aus meiner Klasse treffe, den ich schon lange ansprechen will? Da fiel mir auf, dass ich seit Jahren programmiere. Wieso warte ich eigentlich darauf, dass jemand anders dieses Spiel macht?",
    storyBridge: "Also habe ich den Weg in After School eingebaut. Du kannst den Bus nehmen oder am Fluss entlang über die Holzbrücke gehen. Wenn du Umwege magst, geh die Strecke noch mal, wenn es schneit.",
    storyAI: "In letzter Zeit hat mich das Vibe Coding gepackt. Kaum denke ich „Was wäre, wenn …?“, schon probiere ich die Idee mit KI aus. Früher hieß es „Nur noch eine Runde“. Heute sage ich „Das muss ich noch mal testen“. Klingt gleich viel professioneller.",
    coinPick: "Münze aufheben",
    coinFound: "Kling! Ich wusste, dass du hier vorbeikommst.",
    how: "Scanne den Code mit WeChat oder halte ihn in WeChat gedrückt."
  },
  es: {
    name: "Español",
    menu: ["Sobre mí","Juegos","Mi historia","Hola, soy","Ingeniero backend","Desarrollador de juegos","Ver juegos","Partida","Simulación escolar","Supervivencia retro","Descargar demo","Página del juego","Jugar","WeChat"],
    bio: "Soy programador de la vieja escuela y fan de los juegos retro. Antes recorría cada rincón del mapa en busca de secretos. Ahora me toca esconderlos.",
    schoolText: "El primer día eliges la ventanilla del autobús. Un semestre más tarde, miras primero hacia la última fila. Cuatro años en Maplewood High y cada tarde a las tres decides adónde ir y a quién esperar.",
    mengziText: "La profe dijo que volvía enseguida. ¡Ahora la rodean zombis en el patio! Con páginas que vuelan y una buena merienda, rescata a 24 personas a lo largo de ocho niveles.",
    compliments: "Cumplidos en chino mandarín",
    listen: "Probar las voces",
    usStore: "App Store de EE. UU.",
    regions: "Regiones y códigos QR",
    player: "Reproductor de música",
    recordText: "Explora tus álbumes, elige un vinilo azul translúcido y baja la aguja. Cambia a casete o CD a mitad de la canción y sigue escuchando donde la dejaste.",
    support: "Ayuda y privacidad",
    iosNote: "Gratis para iPhone y iPad en las regiones disponibles.",
    kuakuaText: "¿Todo el día en el sofá? «¡Medalla de oro en la final de inmovilidad, sin dar un solo paso!» Elige entre 70 situaciones y cinco voces para escuchar uno de los 5500 cumplidos. Dedícaselo a alguien que quieras o guárdatelo para ti.",
    marathonType: "Simulador de maratón",
    marathonStore: "App Store",
    marathonUrl: "https://apps.apple.com/es/app/%E4%BC%A0%E5%A5%87%E9%A9%AC%E6%8B%89%E6%9D%BE/id6852524616",
    marathonText: "Quedan dos kilómetros. Quien va delante acelera. ¿Sigues a su rebufo o te abres y marcas cuatro pulsos seguidos para adelantar? Elige entre 2.113 carreras y bate tu mejor marca.",
    marathonShots: ["En el pelotón de Wuxi","En la línea de salida","Calendario mundial de carreras","Recorrido de Wuxi","Equipación para la carrera"],
    academyDemo: "Demo · Juegos de aula",
    academyOffline: "HTML sin conexión",
    academyText: "Siéntate con Jie y gana una partida lanzando gomas de borrar. Hasta que acabe el día, recuperarás más energía al terminar cada combo. Hay 10 minijuegos con 50 niveles, desde un duelo de chapas hasta un combate de los cuatro de la 407 contra 100 rivales.",
    academyNote: "Cada versión guarda su propia partida. Las versiones para Mac no están notarizadas por Apple.",
    academyShots: ["Una mañana en el campus","Elige con quién sentarte","Duelo 407","Avión de papel junto al reloj","Habitación 407 contra 100"],
    storyTitle: "La flecha indica la derecha. Yo voy a la izquierda.",
    storyDetour: "El anciano de la aldea me ruega que corra al castillo del este. Asiento con cara seria, salgo de la aldea y me voy al oeste. Recorro cada muro, pruebo cada puerta y me meto de cabeza en la primera cascada que veo. Dos veces, por si acaso.",
    storyCoin: "A veces, después de diez minutos de rodeo, el cofre solo tiene una moneda de oro. Me encanta ese tintineo. Es como si la persona que la escondió hace años atravesara la pantalla para chocar esos cinco conmigo.",
    storyRetro: "Por eso vuelvo a los juegos retro. Parpadean unos píxeles azules y ya oigo el río. Un personajillo en el puente me dice «Hasta mañana» y de pronto ya tengo planes para mañana.",
    storyMaking: "Un día empecé a cambiar los juegos en mi cabeza. ¿Y si pierdo el autobús escolar? ¿Podría llegar a clase siguiendo el río? ¿Y si en el puente me cruzo con esa persona de clase con la que nunca me atrevo a hablar? Entonces caí en la cuenta. Llevaba años programando. ¿Por qué esperaba a que alguien más hiciera ese juego?",
    storyBridge: "Así que hice ese camino en After School. Puedes coger el autobús o caminar junto al río y cruzar el puente de madera. Si te gustan los rodeos, vuelve cuando nieve.",
    storyAI: "Últimamente me he enganchado al vibe coding. En cuanto se me ocurre un «¿Y si…?», lo pruebo con ayuda de la IA. Antes decía «Una partida más». Ahora digo «Me falta una última prueba». Suena bastante más profesional.",
    coinPick: "Recoger la moneda",
    coinFound: "¡Clin! Sabía que pasarías por aquí.",
    how: "Escanea con WeChat o mantén pulsada la imagen en WeChat."
  },
  fr: {
    name: "Français",
    menu: ["À propos","Jeux","Mon parcours","Bonjour, moi c’est","Ingénieur backend","Développeur de jeux","Voir les jeux","Partie","Simulation scolaire","Survie en pixels","Démo","Fiche du jeu","Jouer","WeChat"],
    bio: "Je suis développeur de la vieille école et fan de jeux rétro. Avant, je fouillais chaque recoin de la carte à la recherche de secrets. Maintenant, c’est moi qui les cache.",
    schoolText: "Le premier jour, tu choisis une place près de la fenêtre du bus. Un semestre plus tard, tu regardes d’abord le dernier rang. Quatre ans à Maplewood High et chaque jour, à 15 h, tu décides où aller et qui attendre.",
    mengziText: "La maîtresse devait revenir tout de suite. La voilà encerclée de zombies dans la cour ! Des pages volantes et un bon goûter t’aideront à sauver 24 personnes en huit niveaux.",
    compliments: "Compliments en mandarin",
    listen: "Écouter les voix",
    usStore: "App Store US",
    regions: "Régions et codes QR",
    player: "Lecteur de musique",
    recordText: "Parcours tes albums, choisis un vinyle bleu translucide et pose le diamant. Passe à la cassette ou au CD en plein morceau sans perdre une note.",
    support: "Aide et confidentialité",
    iosNote: "Gratuit sur iPhone et iPad dans les régions où l’app est disponible.",
    kuakuaText: "Toute la journée sur le canapé ? « Médaille d’or de l’immobilité, sans faire un seul pas ! » Choisis parmi 70 situations et cinq voix pour écouter l’un des 5 500 compliments, pour toi ou pour quelqu’un que tu aimes.",
    marathonType: "Simulation de marathon",
    marathonStore: "App Store",
    marathonUrl: "https://apps.apple.com/fr/app/%E4%BC%A0%E5%A5%87%E9%A9%AC%E6%8B%89%E6%9D%BE/id6852524616",
    marathonText: "Encore deux kilomètres. Devant toi, le rythme s’accélère. Tu restes à l’abri du vent ou tu te décales pour doubler en tapant quatre fois en rythme ? Choisis parmi 2 113 courses et tente de battre ton record.",
    marathonShots: ["Dans le peloton à Wuxi","Sur la ligne de départ","Calendrier des courses dans le monde","Parcours de Wuxi","Tenues de course"],
    academyDemo: "Démo · Jeux de classe",
    academyOffline: "HTML hors ligne",
    academyText: "Assieds-toi à côté de Jie et gagne au lancer de gomme. Chaque combo terminé te rendra plus d’endurance pour la journée. Envie d’une partie rapide ? Essaie les 10 mini-jeux et leurs 50 niveaux, du duel de capsules au combat à quatre contre 100.",
    academyNote: "Chaque version a ses propres sauvegardes. Les versions Mac ne sont pas notariées par Apple.",
    academyShots: ["Le campus au petit matin","Choix du voisin de classe","Duel du 407","Avion en papier près de l’horloge","Chambre 407 contre 100"],
    storyTitle: "La flèche indique la droite. Je pars à gauche.",
    storyDetour: "Le doyen du village me supplie de filer au château, à l’est. Je hoche gravement la tête, je sors du village et je fonce à l’ouest. Je longe tous les murs, j’essaie toutes les portes et je me jette dans la première cascade venue. Deux fois, au cas où.",
    storyCoin: "Parfois, après dix minutes de détour, le coffre ne contient qu’une pièce d’or. J’adore ce petit tintement. C’est comme si la personne qui l’avait cachée il y a des années passait la main à travers l’écran pour me taper dans la mienne.",
    storyRetro: "Voilà pourquoi je reviens aux jeux rétro. Quelques pixels bleus scintillent et j’entends la rivière. Un petit bonhomme sur un pont me dit « À demain ! » et soudain, j’ai quelque chose de prévu pour demain.",
    storyMaking: "Un jour, j’ai commencé à refaire les jeux dans ma tête. Et si je ratais le bus scolaire ? Je pourrais aller en cours en longeant la rivière ? Et si je croisais sur le pont cette personne de ma classe à qui je n’ose pas parler ? Là, ça a fait tilt. Je programmais depuis des années. Pourquoi attendre que quelqu’un d’autre crée ce jeu ?",
    storyBridge: "Alors j’ai tracé ce chemin dans After School. On peut prendre le bus ou longer la rivière et passer le pont de bois. Si tu aimes les détours, refais la balade quand il neige.",
    storyAI: "En ce moment, je suis à fond dans le vibe coding. Dès qu’un « Et si… » me traverse l’esprit, je peux essayer l’idée avec l’IA. Avant, je disais « Encore une partie ». Maintenant, je dis « Un dernier test ». Ça fait tout de suite plus pro.",
    coinPick: "Ramasser la pièce",
    coinFound: "Ding ! Je savais que tu passerais par là.",
    how: "Scanne le code avec WeChat ou appuie longuement dessus dans WeChat."
  },
  ja: {
    name: "日本語",
    menu: ["自己紹介","ゲーム作品","私の話","こんにちは、","バックエンドエンジニア","ゲーム開発者","ゲームを見る","プレイ動画","学園生活シミュレーション","ドット絵サバイバル","体験版を入手","作品紹介","今すぐ遊ぶ","WeChat"],
    bio: "レトロゲームが大好きな古参プログラマーです。昔はマップの隅々まで秘密を探して回っていました。今は僕が隠す番です。",
    schoolText: "初めて乗ったスクールバスでは窓際の席を探した。学期が終わる頃、真っ先に見るのは一番後ろの席。メープルウッド高校での4年間、午後3時からどこへ行くか、誰を待つかは君次第。",
    mengziText: "すぐ戻ると言った先生が、校庭でゾンビに囲まれていた！ 飛び交う本のページとお弁当を味方に、8つのステージで24人を救おう。",
    compliments: "中国語でほめるゲーム",
    listen: "声を聴き比べる",
    usStore: "米国の App Store",
    regions: "地域別リンクと QR コード",
    player: "音楽プレーヤー",
    recordText: "アルバムをめくり、透き通った青いレコードに針を落とそう。曲の途中でカセットや CD に替えても、そのまま続きから聴けます。",
    support: "サポートとプライバシー",
    iosNote: "一部の国と地域で、iPhone・iPad 版を無料で配信中。",
    kuakuaText: "一日中ごろごろしてた？「一歩も動かず、じっとしてる選手権で金メダル！」70のシーンと5種類の声から選んで、5,500通りのほめ言葉を聴いてみよう。大切な人にも、がんばった自分にも。",
    marathonType: "マラソンシミュレーション",
    marathonStore: "App Store",
    marathonUrl: "https://apps.apple.com/jp/app/marathon-legends/id6852524616",
    marathonText: "残り2キロ。目の前のランナーがペースを上げた。後ろについて風を避ける？ それとも横に出て、リズムに合わせて4回タップして抜き去る？ 世界の2,113大会から次のレースを選び、自己ベストに挑もう。",
    marathonShots: ["無錫の集団走","スタートライン","世界の大会カレンダー","無錫のコースマップ","レース用のコーデ"],
    academyDemo: "体験版 · 机上チャレンジ",
    academyOffline: "オフライン版 HTML",
    academyText: "今日は誰の隣に座る？ 授業中に消しゴム弾きで勝つと、その日はコンボを決めるたびにスタミナが多めに回復する。机の上でキャップを弾く対決から、407号室の4人で100人に挑む大乱闘まで、ミニゲームは全10種、50ステージ。",
    academyNote: "セーブデータは各版で別々です。Mac版はどちらもAppleの公証を受けていません。",
    academyShots: ["朝の時計塔広場","隣の席の相手を選ぶ","407 机上対決","時計塔と紙飛行機","407号室の4人対100人"],
    storyTitle: "矢印は右。僕は左へ。",
    storyDetour: "村長に「勇者よ、急いで東の城へ！」と頼まれたら、神妙な顔でうなずきます。村を出たら西へ直行。壁沿いに歩いて、扉は全部開けてみる。滝を見つけたら、もちろん突っ込みます。念のため二回。",
    storyCoin: "10分も遠回りして、宝箱の中身は金貨がたったの一枚。それでも、あの「チャリン」がうれしいんです。何年も前にそこに金貨を隠した人と、画面越しにハイタッチしたような気分になります。",
    storyRetro: "レトロゲームのこんなところが好きです。青いドットがいくつか瞬くだけで、川のせせらぎが聞こえてくる。橋の上の小さなキャラが「また明日ね」と言ったら、もう明日の予定が決まってしまう。",
    storyMaking: "そのうち、頭の中で勝手にゲームを作り変えるようになりました。スクールバスに乗り遅れたら？ 川沿いを歩いて学校に行けたら？ 橋の上で、ずっと話しかけたかったあの子に会えたら？ そこでふと気づいたんです。もう何年もプログラムを書いてるのに、どうして誰かがこのゲームを作るのを待ってるんだろう。",
    storyBridge: "そこで『After School』にこの道を作りました。バスに乗ってもいいし、川沿いを歩いて木の橋を渡ってもいい。遠回りが好きな人は、雪の日にもう一度歩いてみてください。",
    storyAI: "最近は Vibe Coding に夢中です。「もしも……」が浮かんだら、忘れないうちに AI と一緒に試してみます。昔は「あと一回だけ」。今は「もう一度テストしよう」。だいぶ仕事らしく聞こえますよね。",
    coinPick: "金貨を拾う",
    coinFound: "チャリン！ ここに来ると思ってたよ。",
    how: "WeChat でスキャンするか、WeChat 内で画像を長押ししてください。"
  },
  ko: {
    name: "한국어",
    menu: ["소개","게임","나의 이야기","안녕하세요,","백엔드 엔지니어","게임 개발자","게임 둘러보기","플레이 영상","학교생활 시뮬레이션","픽셀 서바이벌","체험판 받기","게임 소개","바로 플레이","위챗"],
    bio: "레트로 게임을 좋아하는 베테랑 프로그래머입니다. 예전엔 숨겨진 보물을 찾아 맵 구석구석을 뒤졌어요. 이제는 제가 숨길 차례예요.",
    schoolText: "첫날에는 통학 버스 창가 자리를 골랐다. 한 학기가 지나자 가장 먼저 뒷자리를 바라본다. 메이플우드 고등학교에서 보내는 4년, 매일 오후 3시에 어디로 갈지 누구를 기다릴지 정해 보자.",
    mengziText: "금방 돌아오겠다던 선생님이 운동장에서 좀비에게 포위됐다! 날아다니는 책장과 따뜻한 도시락의 도움을 받아 여덟 스테이지에서 24명을 구하자.",
    compliments: "중국어 칭찬 게임",
    listen: "목소리 미리 듣기",
    usStore: "미국 App Store",
    regions: "지역별 링크 및 QR 코드",
    player: "음악 플레이어",
    recordText: "앨범을 넘기다 반투명한 파란색 레코드에 바늘을 올려 보세요. 노래 중간에 카세트나 CD로 바꿔도 듣던 부분부터 이어져요.",
    support: "도움말 및 개인정보 보호",
    iosNote: "일부 국가 및 지역에서 iPhone과 iPad로 무료로 이용할 수 있어요.",
    kuakuaText: "하루 종일 소파에 누워 있었나요? “한 발짝도 안 움직이고 가만히 있기 대회에서 금메달을 땄어요!” 상황 70가지와 목소리 5가지 중에서 골라 칭찬을 들어 보세요. 소중한 사람과 나를 위한 칭찬 5,500개가 기다려요.",
    marathonType: "마라톤 시뮬레이션",
    marathonStore: "App Store",
    marathonUrl: "https://apps.apple.com/kr/app/%E4%BC%A0%E5%A5%87%E9%A9%AC%E6%8B%89%E6%9D%BE/id6852524616",
    marathonText: "결승선까지 2km. 앞선 주자가 속도를 올립니다. 뒤에서 바람을 피할까요? 옆으로 빠져나와 네 박자를 연속으로 맞추며 추월할까요? 전 세계 2,113개 대회 중 다음 레이스를 골라 개인 최고 기록에 도전하세요.",
    marathonShots: ["우시에서 무리와 함께 달리기","출발선","세계 대회 일정","우시 코스 지도","레이스 복장"],
    academyDemo: "체험판 · 짝꿍 도전",
    academyOffline: "오프라인 HTML",
    academyText: "오늘은 누구 옆에 앉을까? 수업 중 지우개 튕기기에서 이기면 그날은 연속기를 마칠 때마다 체력이 더 회복돼요. 책상 위 병뚜껑 대결부터 407호 네 명이 100명과 맞붙는 난투까지, 미니게임 10종과 50개 스테이지에 도전해 보세요.",
    academyNote: "버전별로 따로 저장됩니다. 두 Mac 버전 모두 Apple 공증을 받지 않았습니다.",
    academyShots: ["아침의 시계탑 광장","짝꿍 고르기","407 책상 대결","시계탑을 지나는 종이비행기","407호 4명 대 100명"],
    storyTitle: "화살표는 오른쪽, 나는 왼쪽",
    storyDetour: "촌장님이 “용사여, 어서 동쪽 성으로 가시오!”라고 하면 진지하게 고개를 끄덕입니다. 그리고 마을을 나서자마자 서쪽으로 달려요. 벽을 따라 걷고 문은 하나하나 열어 봅니다. 폭포가 보이면 일단 뛰어들죠. 혹시 모르니 두 번.",
    storyCoin: "그렇게 10분을 돌아서 찾은 보물 상자에 금화 한 닢만 들어 있을 때도 있어요. 그래도 그 짤랑 소리가 참 좋아요. 오래전에 금화를 숨겨 둔 사람과 화면 너머로 하이파이브를 하는 기분이거든요.",
    storyRetro: "그래서 자꾸 레트로 게임으로 돌아옵니다. 파란 픽셀 몇 개만 반짝여도 물소리가 들려요. 다리 위 작은 캐릭터가 “내일 봐!”라고 한마디 하면 어느새 내일 약속까지 생깁니다.",
    storyMaking: "언젠가부터 머릿속으로 게임을 뜯어고치기 시작했어요. 통학 버스를 놓치면 어떨까? 강을 따라 걸어서 학교에 갈 수 있다면? 다리 위에서 늘 말 걸고 싶던 반 친구를 만난다면? 문득 이런 생각이 들었어요. 내가 프로그래밍을 한 지 몇 년인데 왜 누가 이 게임을 만들어 주길 기다리고 있지?",
    storyBridge: "그래서 After School에 그 길을 만들었습니다. 버스를 타도 되고 강을 따라 걸어 나무다리를 건너도 돼요. 돌아가는 길을 좋아한다면 눈 오는 날 한 번 더 걸어 보세요.",
    storyAI: "요즘은 바이브 코딩에 푹 빠졌어요. ‘만약에…’라는 생각이 떠오르면 잊기 전에 AI와 함께 바로 해 봅니다. 예전엔 “한 판만 더”라고 했는데 지금은 “테스트 한 번만 더”라고 해요. 훨씬 일하는 것 같죠?",
    coinPick: "금화 줍기",
    coinFound: "짤랑! 여기 올 줄 알았어요.",
    how: "위챗으로 스캔하거나 위챗에서 이미지를 길게 누르세요."
  },
  pt: {
    name: "Português",
    menu: ["Sobre mim","Jogos","Minha história","Olá, eu sou","Engenheiro backend","Desenvolvedor de jogos","Ver jogos","Gameplay","Simulação escolar","Sobrevivência pixelada","Baixar demo","Página do jogo","Jogar","WeChat"],
    bio: "Sou programador da velha guarda e fã de jogos retrô. Antes eu vasculhava cada canto do mapa atrás de segredos. Agora é a minha vez de escondê-los.",
    schoolText: "No primeiro dia, você escolhe a janela do ônibus escolar. Um semestre depois, olha primeiro para a última fileira. São quatro anos em Maplewood High. Todo dia às três, você decide aonde ir e por quem esperar.",
    mengziText: "A professora disse que já voltava. Agora está cercada de zumbis na quadra! Conte com páginas voadoras e um lanche para resgatar 24 pessoas em oito fases.",
    compliments: "Elogios em mandarim",
    listen: "Ouvir as vozes",
    usStore: "App Store dos EUA",
    regions: "Regiões e códigos QR",
    player: "Player de música",
    recordText: "Explore seus álbuns, escolha um vinil azul translúcido e abaixe a agulha. Troque para fita ou CD no meio da música e continue de onde parou.",
    support: "Ajuda e privacidade",
    iosNote: "Grátis para iPhone e iPad nas regiões onde o app está disponível.",
    kuakuaText: "Passou o dia todo no sofá? “Você ganhou ouro na prova de ficar parado sem dar um único passo!” Escolha entre 70 situações e cinco vozes para ouvir um dos 5.500 elogios. Pode ser para você ou para alguém que você ama.",
    marathonType: "Simulador de maratona",
    marathonStore: "App Store",
    marathonUrl: "https://apps.apple.com/br/app/%E4%BC%A0%E5%A5%87%E9%A9%AC%E6%8B%89%E6%9D%BE/id6852524616",
    marathonText: "Faltam dois quilômetros. Quem está na frente acelera. Você fica no vácuo ou vai pelo lado e acerta quatro batidas seguidas para ultrapassar? Escolha entre 2.113 provas e tente bater seu recorde pessoal.",
    marathonShots: ["No pelotão em Wuxi","Na linha de largada","Calendário mundial de provas","Mapa do percurso de Wuxi","Roupas de corrida"],
    academyDemo: "Demo · Jogos de sala",
    academyOffline: "HTML offline",
    academyText: "Sente ao lado de Jie e vença uma partida de arremesso de borracha. Até o fim do dia, cada combo completo recupera mais fôlego. Quer uma partida rápida? São 10 minijogos e 50 fases, do duelo de tampinhas à briga dos quatro do quarto 407 contra 100 rivais.",
    academyNote: "Cada versão salva o progresso separadamente. As versões para Mac não foram autenticadas pela Apple.",
    academyShots: ["Manhã no campus","Escolha de colega de carteira","Duelo 407","Avião de papel na torre do relógio","Quarto 407 contra 100"],
    storyTitle: "A seta aponta para a direita. Eu vou para a esquerda.",
    storyDetour: "O ancião da aldeia pede que eu corra até o castelo a leste. Faço que sim com a cabeça, todo sério, saio da aldeia e corro para oeste. Vou rente a cada muro, tento abrir todas as portas e me jogo na primeira cachoeira. Duas vezes, por via das dúvidas.",
    storyCoin: "Às vezes dou uma volta de dez minutos e o baú só tem uma moeda de ouro. Adoro aquele barulhinho. É como se a pessoa que escondeu a moeda anos atrás estendesse a mão pela tela para bater aqui na minha.",
    storyRetro: "É por isso que sempre volto aos jogos retrô. Bastam alguns pixels azuis piscando e já escuto o rio. Um bonequinho na ponte diz “Até amanhã!” e pronto, já tenho compromisso para amanhã.",
    storyMaking: "Com o tempo, comecei a refazer os jogos na cabeça. E se eu perder o ônibus escolar? Dá para ir a pé pela margem do rio? E se eu encontrar na ponte aquela pessoa da turma com quem nunca tive coragem de conversar? Aí caiu a ficha. Eu já programava havia anos. Por que esperar que outra pessoa fizesse esse jogo?",
    storyBridge: "Foi assim que coloquei esse caminho em After School. Você pode pegar o ônibus ou seguir o rio e atravessar a ponte de madeira. Se gosta de dar uma volta, faça esse passeio de novo quando nevar.",
    storyAI: "Ultimamente estou vidrado em vibe coding. Mal me vem à cabeça um “E se…?” e já estou testando a ideia com a ajuda da IA. Antes eu dizia “Só mais uma partida”. Agora digo “Só mais um teste”. Soa bem mais profissional.",
    coinPick: "Pegar a moeda",
    coinFound: "Plim! Eu sabia que você viria por aqui.",
    how: "Escaneie com o WeChat ou mantenha a imagem pressionada no WeChat."
  },
  ru: {
    name: "Русский",
    menu: ["Обо мне","Игры","Моя история","Привет, я","Бэкенд-инженер","Разработчик игр","Мои игры","Геймплей","Школьный симулятор","Пиксельное выживание","Скачать демо","Об игре","Играть","WeChat"],
    bio: "Я программист старой школы и любитель ретроигр. Раньше я обыскивал каждый уголок карты в поисках секретов. Теперь моя очередь их прятать.",
    schoolText: "В первый день в школьном автобусе ты ищешь место у окна. Через семестр первым делом смотришь на задний ряд. Четыре года в школе Мейплвуд, и каждый день в три часа ты решаешь, куда пойти и кого подождать.",
    mengziText: "Учительница обещала скоро вернуться, а теперь она в окружении зомби на стадионе! Летающие страницы учебника и вкусный обед помогут спасти 24 человека за восемь уровней.",
    compliments: "Комплименты на китайском",
    listen: "Послушать голоса",
    usStore: "App Store США",
    regions: "Регионы и QR-коды",
    player: "Музыкальный плеер",
    recordText: "Полистай альбомы, выбери полупрозрачную голубую пластинку и опусти иглу. Переключись на кассету или CD прямо посреди песни — она продолжится с того же места.",
    support: "Помощь и конфиденциальность",
    iosNote: "Бесплатно для iPhone и iPad в поддерживаемых регионах.",
    kuakuaText: "Весь день на диване? «Золото на чемпионате по неподвижности! И ни одного шага!» Выбери одну из 70 ситуаций и один из пяти голосов. В игре 5 500 комплиментов для тебя и тех, кто тебе дорог.",
    marathonType: "Симулятор марафона",
    marathonStore: "App Store",
    marathonUrl: "https://apps.apple.com/ru/app/%E4%BC%A0%E5%A5%87%E9%A9%AC%E6%8B%89%E6%9D%BE/id6852524616",
    marathonText: "До финиша два километра. Соперник впереди ускоряется. Укрыться за ним от ветра или выйти в сторону и попасть в ритм четыре раза подряд, чтобы обогнать? Выбери один из 2 113 забегов и побей личный рекорд.",
    marathonShots: ["В группе бегунов в Уси","На старте","Календарь забегов по всему миру","Карта трассы в Уси","Экипировка для забега"],
    academyDemo: "Демо · За партой",
    academyOffline: "HTML офлайн",
    academyText: "С кем сесть за парту? Выиграй в щелчки ластиком, и до конца дня каждое завершённое комбо будет возвращать больше сил. В меню 10 мини-игр и 50 уровней. Можно сыграть в крышки или вчетвером из комнаты 407 выйти против сотни соперников.",
    academyNote: "У каждой версии свои сохранения. Версии для Mac не прошли нотариальную проверку Apple.",
    academyShots: ["Утро в школьном дворе","Выбор соседа по парте","Поединок 407","Самолётик у часовой башни","Комната 407 против сотни"],
    storyTitle: "Стрелка направо, а я налево",
    storyDetour: "Староста умоляет меня поспешить в замок на востоке. Я с серьёзным видом киваю, выхожу из деревни и бегу на запад. Проверяю каждую стену, дёргаю все двери и с разбегу ныряю в первый же водопад. На всякий случай дважды.",
    storyCoin: "Иной раз после десяти минут блужданий в сундуке оказывается всего одна золотая монетка. Как же я люблю этот звон! Словно человек, который давным-давно спрятал там монетку, протянул руку сквозь экран, чтобы дать мне пять.",
    storyRetro: "Вот за что я люблю ретроигры. Мерцают несколько синих пикселей, а я уже слышу журчание реки. Человечек на мосту говорит «До завтра!», и вот у меня уже есть планы на завтра.",
    storyMaking: "Со временем я стал мысленно переделывать игры. А что, если я опоздаю на школьный автобус? Можно ли дойти до школы вдоль реки? А если на мосту я встречу кого-то из класса, с кем давно хочу заговорить? И тут до меня дошло. Я столько лет пишу программы. Зачем я жду, пока кто-то другой сделает эту игру?",
    storyBridge: "Так в After School появилась эта тропинка. Можно сесть на автобус или пройти вдоль реки и перейти деревянный мост. Если любишь ходить в обход, прогуляйся там ещё раз, когда выпадет снег.",
    storyAI: "В последнее время я увлёкся вайб-кодингом. Стоит подумать «А что, если…», и я тут же пробую идею вместе с ИИ. Раньше я говорил «Ещё одну партию». Теперь говорю «Надо ещё раз протестировать». Звучит куда серьёзнее.",
    coinPick: "Подобрать монетку",
    coinFound: "Дзынь! Я знал, что ты сюда заглянешь.",
    how: "Отсканируй код в WeChat или нажми и удерживай изображение в WeChat."
  },
  zh: {
    name: "中文",
    menu: ["关于我","游戏作品","我的故事","你好，我是","后端工程师","游戏开发者","看看我的游戏","实机演示","像素校园生活模拟","像素动作生存","下载试玩","游戏主页","在线试玩","微信扫码"],
    bio: "我是个老程序员，也是个复古游戏迷。以前玩游戏，最爱翻遍地图找彩蛋。现在自己做游戏，终于轮到我来藏了。",
    school: "放学以后",
    schoolText: "开学第一天，你在校车上挑了个靠窗的座位。一个学期后，你上车先看向最后一排。枫木高中的四年里，每天下午三点，去哪儿、等谁，都由你决定。",
    mengzi: "萌子物语",
    mengziText: "老师说去去就回，课文读了三遍也没见人。跑到操场一看，老师被丧尸围住了！冲进黄圈救人，带上会飞的书页和暖心便当，闯过八关，救回 24 位师生。",
    kuakua: "夸夸有理！",
    compliments: "有声夸夸小游戏",
    listen: "配音试听",
    usStore: "美区 App Store",
    regions: "其他地区与二维码",
    player: "音乐播放器",
    recordText: "翻翻唱片架，挑一张透蓝的黑胶，轻轻落针。副歌唱到一半，想换盘磁带或试试 CD？换好了，还是刚才那一句。",
    support: "使用帮助与隐私政策",
    record: "唱片架",
    iosNote: "iPhone 和 iPad 版免费下载。中国大陆商店暂未上架，可直接在线试玩。",
    kuakuaText: "躺了一整天？「恭喜你以零步优势，拿下本届静止组冠军！」从 70 个场景里挑一个，让漏电机器人念给你听。5 种声音，5,500 句夸夸，送给在乎的人，也留一句给自己。",
    academy: "不良学院",
    marathon: "传奇马拉松",
    marathonType: "马拉松模拟",
    marathonStore: "港区 App Store",
    marathonUrl: "https://apps.apple.com/hk/app/%E5%82%B3%E5%A5%87%E9%A6%AC%E6%8B%89%E6%9D%BE/id6852524616",
    marathonText: "还剩两公里，前面的选手突然提速了。跟在他身后避风，还是从外侧切出去，连中四拍反超？从全球 2,113 场赛事里挑一站，练配速、换跑鞋，挑战个人纪录。",
    marathonShots: ["在无锡的樱花大道上跟跑","站上起跑线","全球赛事日历","无锡马拉松赛道图","挑选比赛造型"],
    academyDemo: "试玩版 · 同桌挑战",
    academyOffline: "离线网页版",
    academyText: "今天和谁坐？跟阿杰弹橡皮赢一局，今天每套连招收尾都多回 6 点体力。「小游戏」有 10 项、50 关，从课桌上弹瓶盖到 407 四人迎战百人。",
    academyNote: "各版本独立存档。Mac 版未经 Apple 公证。",
    academyShots: ["清晨的钟楼广场","上课选同桌","407 课桌擂台","纸飞机飞过钟楼","407 寝室对战 100 人"],
    storyTitle: "路牌指右，我偏要往左",
    storyDetour: "我打游戏有个毛病。村长说「勇者，快去东边的城堡！」我答应得好好的，一出村就往西跑。沿着墙根蹭一圈，每扇门都推一推。看见瀑布？那还用问，当然得往里撞两下。",
    storyCoin: "有时候，绕了十分钟，宝箱里就一枚金币。可听见那声「叮」，我还是特别开心。好像隔了好多年，那个把金币藏在这儿的人，穿过屏幕跟我击了个掌。",
    storyRetro: "我喜欢复古游戏里的这种默契。几块蓝色像素一闪一闪，我脑子里就有了哗啦啦的水声。桥头的小人只说了句「明天见」，我还真惦记着第二天再去找他。",
    storyMaking: "后来，我开始在脑子里偷偷改游戏。错过校车怎么办？沿着河走能不能到学校？要是过桥的时候，正好碰上那个一直想搭话的同学呢？等等，我都写了这么多年程序了，怎么还在等别人做这款游戏？",
    storyBridge: "于是，我把这条小路做进了《放学以后》。现在，你可以坐校车，也可以沿着河走过那座木桥。要是你也喜欢绕远路，等下雪了，记得再走一遍。",
    storyAI: "最近迷上了 Vibe Coding。脑子里刚冒出一句「要是能这样玩呢」，趁着这股兴奋劲儿还在，我就拉着 AI 一起试。以前我说「最后一局」，现在我说「再测一局」。听上去敬业多了。",
    coinPick: "捡起金币",
    coinFound: "叮！就知道你会来。",
    how: "用微信扫一扫，或在微信里长按识别小程序码。"
  }
}

const lang = [new URLSearchParams(location.search).get('lang'), 'en']
  .find(l => Object.hasOwn(languages,l))
const t = languages[lang]
{
  const copy = {school:'After School',mengzi:'Mengzi Story',kuakua:'KuaKua',academy:'Rotten Academy',marathon:'Marathon Legends',...t}
  labels.forEach((key,i) => { copy[key] = t.menu[i] })
  all('[data-key]').forEach(node => { if (copy[node.dataset.key]) node.textContent = copy[node.dataset.key] })
  document.documentElement.lang = lang==='zh'?'zh-CN':lang
  document.title = 'watson · ' + copy.backend + ' & ' + copy.developer
  $('meta[name="description"]').content = copy.bio
}

all('[data-dest]').forEach(a=>{
  const href = new URL(a.href)
  href.searchParams.set('lang', ['school','ios','record'].includes(a.dataset.dest) && lang !== 'zh' ? 'en' : lang)
  a.href = href
})

all('.race-store').forEach(a => { a.href = t.marathonUrl })
const raceLocale = lang==='zh' ? 'zh-Hans' : lang==='ja' ? 'ja' : 'en-US'
$('#marathon-help').href = '/run-world/' + (lang==='zh' ? '' : raceLocale+'/')
$('#marathon-help').hreflang = raceLocale
$('#marathon-region').hidden = lang !== 'zh'

$('#language span').textContent = t.name
for (const [code,language] of Object.entries(languages)) {
  const a = document.createElement('a')
  a.href = '?lang='+code+location.hash
  a.lang = a.hreflang = code
  a.textContent = language.name
  if (code===lang) a.setAttribute('aria-current','page')
  $('#languages').append(a)
  $('#choices').append(a.cloneNode(true))
}
window.addEventListener('hashchange', () => {
  all('#languages a, #choices a').forEach(a => { a.hash = location.hash })
})
function toggle(open) {
  $('#choices').hidden = !open
  $('#language').setAttribute('aria-expanded',String(open))
}
$('#language').onclick = () => toggle($('#choices').hidden)
document.addEventListener('click',e=>{ if(!e.target.closest('.langbox')) toggle(false) })
document.addEventListener('keydown', e=>{
  if(e.key==='Escape'&&!$('#choices').hidden){toggle(false);$('#language').focus()}
})

const dialog = $('#mediaViewer'), video = $('video')
const intercept = e => !e.ctrlKey && !e.shiftKey && !e.metaKey && !e.altKey
function openDialog(selector, label) {
  for (const part of ['video','figure','#lightbox']) $(part).hidden = part!==selector
  $('#caption').textContent = label
  dialog.showModal()
}
function play(e) {
  if(!intercept(e)) return
  e.preventDefault()
  const link = e.currentTarget
  openDialog('video',link.closest('article').querySelector('h3').textContent)
  video.poster = (link.dataset.film==='academy' ? $('#featured img') : link.querySelector('img')).src
  video.src = link.href
  video.play().catch(()=>{video.controls=true})
}
all('[data-film]').forEach(link=>{link.onclick=play})
$('#wechat').onclick=e=>{
  if(!intercept(e))return
  e.preventDefault()
  openDialog('figure',$('#wechat').textContent)
}
function makeGallery(name, shots, width, height) {
  const link = $('.gallery a[data-gallery="'+name+'"]')
  const title = link.closest('article').querySelector('h3').textContent
  const row = link.parentNode.querySelector('.stills')
  const cover = new Image(width,height)
  cover.loading = 'lazy'
  link.prepend(cover)
  const gallery = { shots, selected:0, select }
  function select(i) {
    gallery.selected = i
    cover.src = link.href = shots[i].src
    cover.alt = shots[i].label
    Array.from(row.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))
  }
  shots.forEach((shot,i)=>{
    shot.label = title + ' · ' + shot.caption
    const b=document.createElement('button'), img = new Image()
    b.type = 'button'
    b.title = shot.caption
    img.loading = 'lazy'
    img.src = shot.thumb || shot.src
    img.alt = shot.label
    b.append(img)
    b.onclick=()=>select(i)
    row.append(b)
  })
  select(0)
  return gallery
}
const raceImages = ['run','cover','world','map','closet']
const galleries = {
  academy: makeGallery('academy', t.academyShots.map((caption,i)=>({
    caption, src:'assets/academy-' + (lang==='zh' ? '' : lang+'-') + (i+1) + '.webp?v=20261226'
  })),1280,720),
  marathon: makeGallery('marathon', t.marathonShots.map((caption,i)=>{
    const base = 'assets/marathon/' + raceLocale + '-' + raceImages[i]
    return {caption,src:base+'.webp',thumb:base+'-small.webp'}
  }),1748,804),
  portrait: {selected:0, shots:[{src:$('.print').href,label:'watson'}]}
}
let gallery, active = 0
function slide(i) {
  const {shots} = gallery
  active = (i+shots.length)%shots.length
  $('#large').src = shots[active].src
  $('#large').alt = $('#caption').textContent = shots[active].label
  $('#lightbox output').textContent = (active+1)+' / '+shots.length
}
all('[data-gallery]').forEach(a=>{
  a.onclick=e=>{
    if(!intercept(e))return
    e.preventDefault()
    gallery = galleries[a.dataset.gallery]
    $('.paging').hidden = gallery.shots.length < 2
    slide(gallery.selected)
    openDialog('#lightbox',gallery.shots[active].label)
  }
})
$('#prev').onclick=()=>slide(active-1)
$('#next').onclick=()=>slide(active+1)
dialog.onkeydown=e=>{
  if($('#lightbox').hidden || gallery.shots.length < 2)return
  if(e.key==='ArrowLeft')slide(active-1)
  if(e.key==='ArrowRight')slide(active+1)
}
$('#close').onclick=()=>dialog.close()
all('dialog').forEach(panel => {
  panel.addEventListener('click', e => {
    if (e.target !== panel) return
    const b = panel.getBoundingClientRect()
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) panel.close()
  })
})
dialog.onclose=()=>{
  video.pause()
  video.removeAttribute('src')
  video.load()
  if(!$('#lightbox').hidden)gallery.select?.(active)
}
