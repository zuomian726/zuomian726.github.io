'use strict'

const $ = selector => document.querySelector(selector)
const all = selector => document.querySelectorAll(selector)
const labels = 'about games story arcade hello backend developer explore watch life action download project play scan'.split(' ')
const languages = {
  en: {
    name: 'English',
    menu: ['About','Games',"My story",'Mini game','Hi, I’m','Backend Engineer','Game Developer','Explore games','Gameplay','School life sim','Pixel survival','Get the demo','Game page','Play now','WeChat'],
    bio: 'I’m an old-school programmer with a soft spot for retro games. I got my start in PHP. Lately I’ve been so hooked on vibe coding that I’ve put my pixel self in a game.',
    schoolText: 'On day one, you pick a window seat on the school bus. A term later, you look straight to the back row. Four years at Maplewood High, and every day at three you get to decide where to go and who to wait for.',
    mengziText: '“I’ll be right back,” said your teacher. Three readings later, she’s still missing. The playground is crawling with zombies! Rescue 24 friends across eight stages with a little help from flying book pages and a packed lunch.',
    academyText: 'Your first day. Two hundred yuan from Mum, a keycard for room 407 and a photo with your three new roommates. Three years from now, will all four of you be in the graduation picture?',
    storyTitle: "From PHP to Vibe Coding",
    storyPhp: "My first PHP debugger was a line of code. I’d drop in echo 1 and refresh. If a 1 showed up, I’d go a few lines further and add echo 2. If the page still said 1, I knew where to look. That’s what I mean by coding the old-fashioned way.",
    storyGames: "After years of backend work, I can look at an empty seat on a school bus and wonder which database table should store its status. While making After School, I caught myself asking a different question. What happened to the kid who sat there yesterday?",
    storyAI: "Then I got into vibe coding. I gave AI my avatar because I wanted to see what I’d look like running in pixels. That’s how I ended up in Star Dash, chasing stars in sunglasses. I still hit refresh every few lines. I used to be looking for a 1. Now I’m sneaking in one more round.",
    storyPlay: "Play Star Dash",
    how: 'Scan with WeChat or press and hold the code inside WeChat.'
  },
  de: {
    name: 'Deutsch',
    menu: ['Über mich','Spiele',"Meine Geschichte",'Minispiel','Hallo, ich bin','Backend-Entwickler','Spieleentwickler','Spiele ansehen','Spielvideo','Schulsimulation','Pixel-Survival','Demo laden','Spielseite','Jetzt spielen','WeChat'],
    bio: 'Ich bin Programmierer der alten Schule und liebe Retrospiele. Angefangen habe ich mit PHP. Mittlerweile hat mich das Vibe Coding so gepackt, dass sogar mein Pixel-Ich in einem Spiel mitläuft.',
    schoolText: 'Am ersten Tag nimmst du im Schulbus einen Fensterplatz. Ein Halbjahr später schaust du zuerst in die letzte Reihe. Vier Jahre an der Maplewood High. Jeden Tag um drei entscheidest du, wohin du gehst und auf wen du wartest.',
    mengziText: 'Die Lehrerin wollte gleich zurück sein. Jetzt steht sie mitten unter Zombies! Rette in acht Leveln 24 Menschen. Fliegende Buchseiten und ein Pausenbrot helfen dir dabei.',
    academyText: '200 Yuan von Mama, die Schlüsselkarte für Zimmer 407 und ein Foto mit deinen drei neuen Mitbewohnern. Seid ihr in drei Jahren auf dem Abschlussfoto noch zu viert?',
    storyTitle: "Von PHP zum Vibe Coding",
    storyPhp: "Mein erster PHP-Debugger bestand aus einer Zeile. Ich schrieb echo 1 und lud die Seite neu. Erschien die 1, setzte ich ein paar Zeilen weiter unten ein echo 2. Blieb es bei der 1, wusste ich, wo ich suchen musste. So ging Programmieren nach alter Schule.",
    storyGames: "Nach Jahren im Backend sehe ich einen leeren Platz im Schulbus und überlege, in welcher Tabelle ich seinen Status speichern würde. Bei der Arbeit an After School ging mir eine andere Frage durch den Kopf. Wo ist eigentlich das Kind, das gestern hier saß?",
    storyAI: "Dann entdeckte ich Vibe Coding. Ich gab der KI meinen Avatar, weil ich sehen wollte, wie mein Pixel-Ich läuft. Jetzt jage ich in Star Dash mit Sonnenbrille den Sternen hinterher. Alle paar Zeilen lade ich die Seite neu, genau wie damals. Früher suchte ich die 1. Heute spiele ich heimlich noch eine Runde.",
    storyPlay: "Star Dash spielen",
    how: 'Scanne den Code mit WeChat oder halte ihn in WeChat gedrückt.'
  },
  es: {
    name: 'Español',
    menu: ['Sobre mí','Juegos',"Mi historia",'Minijuego','Hola, soy','Ingeniero backend','Desarrollador de juegos','Ver juegos','Partida','Simulación escolar','Supervivencia retro','Descargar demo','Página del juego','Jugar','WeChat'],
    bio: 'Soy programador de la vieja escuela y me encantan los juegos retro. Empecé con PHP. Últimamente me he enganchado tanto al vibe coding que hasta mi versión en píxeles protagoniza un juego.',
    schoolText: 'El primer día eliges la ventanilla del autobús. Un semestre más tarde, miras primero hacia la última fila. Cuatro años en Maplewood High y cada tarde a las tres decides adónde ir y a quién esperar.',
    mengziText: 'La profe dijo que volvía enseguida. ¡Ahora la rodean zombis en el patio! Con páginas que vuelan y una buena merienda, rescata a 24 personas a lo largo de ocho niveles.',
    academyText: '200 yuanes de mamá, la tarjeta de la habitación 407 y una foto con tus tres nuevos compañeros. ¿Seguiréis juntos en la foto de graduación dentro de tres años?',
    storyTitle: "De PHP al Vibe Coding",
    storyPhp: "Mi primer depurador de PHP cabía en una línea. Escribía echo 1 y recargaba la página. Si aparecía el 1, añadía echo 2 unas líneas más abajo. Si seguía viendo solo el 1, ya sabía dónde buscar. Así programaba yo a la vieja usanza.",
    storyGames: "Después de tantos años trabajando en el backend, veo un asiento vacío en el autobús escolar y me pregunto en qué tabla guardaría su estado. Al crear After School se me ocurrió otra pregunta. ¿Qué habrá pasado con la persona que se sentó aquí ayer?",
    storyAI: "Luego descubrí el vibe coding. Le pasé mi avatar a la IA para ver cómo correría mi versión en píxeles. Así acabé persiguiendo estrellas con gafas de sol en Star Dash. Sigo recargando la página cada pocas líneas. Antes buscaba el 1. Ahora aprovecho para echar otra partida.",
    storyPlay: "Jugar a Star Dash",
    how: 'Escanea con WeChat o mantén pulsada la imagen en WeChat.'
  },
  fr: {
    name: 'Français',
    menu: ['À propos','Jeux',"Mon parcours",'Mini-jeu','Bonjour, moi c’est','Ingénieur backend','Développeur de jeux','Voir les jeux','Partie','Simulation scolaire','Survie en pixels','Démo','Fiche du jeu','Jouer','WeChat'],
    bio: 'Je suis développeur de la vieille école et fan de jeux rétro. J’ai commencé par le PHP. Le vibe coding me passionne tellement que mon double en pixels a fini par avoir son propre jeu.',
    schoolText: 'Le premier jour, tu choisis une place près de la fenêtre du bus. Un semestre plus tard, tu regardes d’abord le dernier rang. Quatre ans à Maplewood High et chaque jour, à 15 h, tu décides où aller et qui attendre.',
    mengziText: 'La maîtresse devait revenir tout de suite. La voilà encerclée de zombies dans la cour ! Des pages volantes et un bon goûter t’aideront à sauver 24 personnes en huit niveaux.',
    academyText: '200 yuans de maman, la carte de la chambre 407 et une photo avec tes trois camarades de chambrée. Serez-vous encore quatre sur la photo de fin d’études dans trois ans ?',
    storyTitle: "Du PHP au Vibe Coding",
    storyPhp: "Mon premier débogueur PHP tenait en une ligne. Je glissais un echo 1 dans le code et je rechargeais la page. Si le 1 apparaissait, j’ajoutais un echo 2 quelques lignes plus bas. Si le 1 restait tout seul, je savais où chercher. C’était ma façon de coder à l’ancienne.",
    storyGames: "Après des années de backend, je vois une place vide dans le bus scolaire et je me demande dans quelle table enregistrer son état. En créant After School, une autre question m’est venue. Où est passé l’élève qui était assis là hier ?",
    storyAI: "Puis j’ai découvert le vibe coding. J’ai donné mon avatar à l’IA pour voir courir mon double en pixels. Voilà comment je me suis retrouvé à courir après les étoiles en lunettes de soleil dans Star Dash. Je recharge toujours la page toutes les deux ou trois lignes. Avant, je guettais le 1. Maintenant, j’en profite pour refaire une partie.",
    storyPlay: "Jouer à Star Dash",
    how: 'Scanne le code avec WeChat ou appuie longuement dessus dans WeChat.'
  },
  ja: {
    name: '日本語',
    menu: ['自己紹介','ゲーム作品',"私の話",'ミニゲーム','こんにちは、','バックエンドエンジニア','ゲーム開発者','ゲームを見る','プレイ動画','学園生活シミュレーション','ドット絵サバイバル','体験版を入手','作品紹介','今すぐ遊ぶ','WeChat'],
    bio: 'ベテランプログラマーで、レトロゲームが大好きです。出発点は PHP。最近は Vibe Coding に夢中で、とうとうドット絵の自分をゲームに登場させました。',
    schoolText: '初めて乗ったスクールバスでは窓際の席を探した。学期が終わる頃、真っ先に見るのは一番後ろの席。メープルウッド高校での4年間、午後3時からどこへ行くか、誰を待つかは君次第。',
    mengziText: 'すぐ戻ると言った先生が、校庭でゾンビに囲まれていた！ 飛び交う本のページとお弁当を味方に、8つのステージで24人を救おう。',
    academyText: '母さんからの200元と407号室のカードキー。新しいルームメイト3人と初めての記念撮影。3年後の卒業写真にも、4人そろって写っているかな？',
    storyTitle: "手書きの PHP から Vibe Coding へ",
    storyPhp: "PHP を書き始めた頃、私のデバッガーはたった一行でした。まず echo 1 と書いてページを更新。1 が出たら数行先に echo 2 を追加する。画面に 1 しか出なければ、探す場所はもうわかります。これが私流の昔ながらのプログラミングです。",
    storyGames: "バックエンドの仕事が長いせいか、スクールバスの空席を見ると「この席の状態はどのテーブルに入れよう」と考えてしまいます。ところが『After School』を作っていると、ふと別のことが気になりました。昨日ここに座っていた子、今日はどうしたんだろう。",
    storyAI: "最近は Vibe Coding で、ドット絵になった自分が走るところを見たくて AI にアバターを渡しました。そうして生まれたのが『Star Dash』。サングラス姿で星を追いかけているのが私です。今でも数行書くたびにページを更新します。昔は 1 を確認するため。今は、もう一回遊ぶためです。",
    storyPlay: "Star Dash で遊ぶ",
    how: 'WeChat でスキャンするか、WeChat 内で画像を長押ししてください。'
  },
  ko: {
    name: '한국어',
    menu: ['소개','게임',"나의 이야기",'미니게임','안녕하세요,','백엔드 엔지니어','게임 개발자','게임 둘러보기','플레이 영상','학교생활 시뮬레이션','픽셀 서바이벌','체험판 받기','게임 소개','바로 플레이','위챗'],
    bio: '베테랑 프로그래머이자 레트로 게임 팬입니다. PHP로 시작해 요즘은 바이브 코딩에 푹 빠졌어요. 급기야 픽셀로 만든 저를 게임 주인공으로 삼았죠.',
    schoolText: '첫날에는 통학 버스 창가 자리를 골랐다. 한 학기가 지나자 가장 먼저 뒷자리를 바라본다. 메이플우드 고등학교에서 보내는 4년, 매일 오후 3시에 어디로 갈지 누구를 기다릴지 정해 보자.',
    mengziText: '금방 돌아오겠다던 선생님이 운동장에서 좀비에게 포위됐다! 날아다니는 책장과 따뜻한 도시락의 도움을 받아 여덟 스테이지에서 24명을 구하자.',
    academyText: '엄마가 주신 200위안과 407호 카드 키. 새 룸메이트 세 명과 찍은 첫 사진. 3년 뒤 졸업 사진에도 넷이 함께 있을까?',
    storyTitle: "손으로 쓰던 PHP에서 Vibe Coding까지",
    storyPhp: "처음 PHP를 쓸 때 제 디버거는 딱 한 줄이었어요. 코드 중간에 echo 1을 넣고 새로 고침을 합니다. 1이 보이면 몇 줄 아래에 echo 2를 넣었죠. 여전히 1만 보이면 어디를 살펴봐야 할지 알 수 있었어요. 제가 말하는 옛날식 코딩이 바로 이런 거예요.",
    storyGames: "백엔드 일을 오래 하다 보니 통학 버스 빈자리를 보고도 좌석 상태를 어느 테이블에 저장할지부터 생각하게 돼요. 그런데 After School을 만들다 문득 이런 생각이 들었죠. 어제 여기 앉았던 친구는 오늘 왜 안 왔을까?",
    storyAI: "요즘은 바이브 코딩에 빠져 픽셀로 만든 제가 달리는 모습이 궁금해 AI에 아바타를 건넸어요. 그렇게 Star Dash에서 선글라스를 쓰고 별을 쫓게 됐죠. 지금도 몇 줄 쓰면 새로 고침을 해요. 예전엔 1이 떴는지 보려고 그랬고, 요즘은 한 판 더 하려고요.",
    storyPlay: "Star Dash 한 판 하기",
    how: '위챗으로 스캔하거나 위챗에서 이미지를 길게 누르세요.'
  },
  pt: {
    name: 'Português',
    menu: ['Sobre mim','Jogos',"Minha história",'Minijogo','Olá, eu sou','Engenheiro backend','Desenvolvedor de jogos','Ver jogos','Gameplay','Simulação escolar','Sobrevivência pixelada','Baixar demo','Página do jogo','Jogar','WeChat'],
    bio: 'Sou programador da velha guarda e adoro jogos retrô. Comecei com PHP. Ultimamente estou tão vidrado em vibe coding que até minha versão em pixels ganhou um jogo.',
    schoolText: 'No primeiro dia, você escolhe a janela do ônibus escolar. Um semestre depois, olha primeiro para a última fileira. São quatro anos em Maplewood High. Todo dia às três, você decide aonde ir e por quem esperar.',
    mengziText: 'A professora disse que já voltava. Agora está cercada de zumbis na quadra! Conte com páginas voadoras e um lanche para resgatar 24 pessoas em oito fases.',
    academyText: 'Duzentos yuans da sua mãe, o cartão do quarto 407 e uma foto com três novos colegas de quarto. Daqui a três anos, os quatro vão aparecer na foto de formatura?',
    storyTitle: "Do PHP ao Vibe Coding",
    storyPhp: "Meu primeiro depurador de PHP cabia em uma linha. Eu colocava um echo 1 no código e atualizava a página. Se aparecesse o 1, acrescentava echo 2 algumas linhas abaixo. Se continuasse aparecendo só o 1, eu já sabia onde procurar. Era o meu jeito de programar à moda antiga.",
    storyGames: "Depois de tantos anos trabalhando com backend, vejo um banco vazio no ônibus escolar e me pergunto em qual tabela guardaria o estado daquele assento. Ao criar After School, comecei a pensar em outra coisa. Por onde anda a pessoa que sentou aqui ontem?",
    storyAI: "Aí descobri o vibe coding. Passei meu avatar para a IA porque queria ver a minha versão em pixels correndo. Foi assim que acabei de óculos escuros, atrás das estrelas em Star Dash. Ainda atualizo a página a cada poucas linhas. Antes eu procurava o 1. Hoje aproveito para jogar mais uma partida.",
    storyPlay: "Jogar Star Dash",
    how: 'Escaneie com o WeChat ou mantenha a imagem pressionada no WeChat.'
  },
  ru: {
    name: 'Русский',
    menu: ['Обо мне','Игры',"Моя история",'Мини-игра','Привет, я','Бэкенд-инженер','Разработчик игр','Мои игры','Геймплей','Школьный симулятор','Пиксельное выживание','Скачать демо','Об игре','Играть','WeChat'],
    bio: 'Я программист со стажем и поклонник ретроигр. Начинал с PHP. Теперь так увлёкся вайб-кодингом, что даже сделал себя героем пиксельной игры.',
    schoolText: 'В первый день в школьном автобусе ты ищешь место у окна. Через семестр первым делом смотришь на задний ряд. Четыре года в школе Мейплвуд, и каждый день в три часа ты решаешь, куда пойти и кого подождать.',
    mengziText: 'Учительница обещала скоро вернуться, а теперь она в окружении зомби на стадионе! Летающие страницы учебника и вкусный обед помогут спасти 24 человека за восемь уровней.',
    academyText: 'Мама оставила тебе 200 юаней. В руках ключ от комнаты 407 и первое фото с тремя соседями. Через три года вы все четверо будете на выпускном снимке?',
    storyTitle: "От PHP до вайб-кодинга",
    storyPhp: "Мой первый отладчик на PHP умещался в одной строке. Я вставлял в код echo 1 и обновлял страницу. Появилась единица? Тогда на несколько строк ниже ставил echo 2. Если на экране по-прежнему была только единица, я уже знал, где искать. Вот так я программировал по старинке.",
    storyGames: "За годы работы над бэкендом я привык, глядя на пустое место в школьном автобусе, прикидывать, в какой таблице хранить его статус. А когда делал After School, вдруг задумался о другом. Почему сегодня не пришёл тот, кто сидел здесь вчера?",
    storyAI: "Потом я увлёкся вайб-кодингом. Мне стало интересно, как будет бегать моя пиксельная копия, и я дал ИИ свой аватар. Так я оказался в Star Dash, где в солнечных очках гоняюсь за звёздами. Я по-прежнему обновляю страницу через каждые несколько строк. Раньше я искал единицу. Теперь играю ещё один раунд.",
    storyPlay: "Сыграть в Star Dash",
    how: 'Отсканируй код в WeChat или нажми и удерживай изображение в WeChat.'
  },
  zh: {
    "name": "中文",
    "menu": [
        "关于我",
        "游戏作品",
        "我的故事",
        "小游戏",
        "你好，我是",
        "后端工程师",
        "游戏开发者",
        "看看我的游戏",
        "实机演示",
        "像素校园生活模拟",
        "像素动作生存",
        "下载试玩",
        "游戏主页",
        "在线试玩",
        "微信扫码"
    ],
    "bio": "我是个老程序员，也是个复古游戏迷。写 PHP 起家，最近沉迷 Vibe Coding，连自己的像素分身都安排进了游戏。",
    "school": "放学以后",
    "schoolText": "开学第一天，你在校车上挑了个靠窗的座位。一个学期后，你上车先看向最后一排。枫木高中的四年里，每天下午三点，去哪儿、等谁，都由你决定。",
    "mengzi": "萌子物语",
    "mengziText": "老师说去去就回，课文读了三遍也没见人。跑到操场一看，老师被丧尸围住了！冲进黄圈救人，带上会飞的书页和暖心便当，闯过八关，救回 24 位师生。",
    "academy": "不良学院",
    "academyText": "开学第一天，兜里有妈妈留下的 200 元，手里是 407 的寝室卡。你和三位室友拍下了第一张合照。三年后，毕业照里还会是你们四个吗？",
    storyTitle: "从手写 PHP 到 Vibe Coding",
    storyPhp: "刚开始写 PHP 时，我有一套很朴素的调试方法。找个地方塞一句 echo 1，刷新。看见 1 了，往下挪几行，再来个 echo 2。要是页面上只有 1，我就知道该去哪里翻了。这大概就是我说的「古法编程」。",
    storyGames: "写后端久了，看到校车上有个空座位，我的第一反应可能是「这座位的状态该存哪张表？」做《放学以后》时，盯着同一个空座位，我突然想问「昨天坐在这儿的那个人，今天怎么没来？」",
    storyAI: "最近玩起了 Vibe Coding。我把头像交给 AI，想看看像素版的自己跑起来什么样。于是有了《追星夜跑》，还有那个戴着墨镜、满街接星星的小人。我还是改两行就刷新一次。以前是看那个 1 出来没，现在嘛，再玩一局。",
    storyPlay: "玩一局《追星夜跑》",
    "how": "用微信扫一扫，或在微信里长按识别小程序码。"
}
}

const lang = [new URLSearchParams(location.search).get('lang'), 'en']
  .find(l => Object.hasOwn(languages,l))
const t = languages[lang]
{
  const copy = {school:'After School',mengzi:'Mengzi Story',academy:'Rotten Academy',...t}
  labels.forEach((key,i) => { copy[key] = t.menu[i] })
  all('[data-key]').forEach(node => { if (copy[node.dataset.key]) node.textContent = copy[node.dataset.key] })
  const paragraph = $('[data-key="storyPhp"]')
  const chunks = paragraph.textContent.split(/(echo [12])/)
  paragraph.replaceChildren(...chunks.map(part => {
    if (!/^echo [12]$/.test(part)) return part
    const code = document.createElement('code')
    code.textContent = part
    return code
  }))
  document.documentElement.lang = lang==='zh'?'zh-CN':lang
  document.title = 'watson · ' + copy.backend + ' & ' + copy.developer
  $('meta[name="description"]').content = copy.bio
}
all('[data-dest]').forEach(a=>{
  const href = new URL(a.href)
  href.searchParams.set('lang', a.dataset.dest==='school' && lang !== 'zh' ? 'en' : lang)
  a.href = href
})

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

const dialog = $('dialog'), video = $('video')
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
  video.poster = link.querySelector('img').src
  video.src = link.href
  video.play().catch(()=>{video.controls=true})
}
all('.art').forEach(link=>{link.onclick=play})
$('#wechat').onclick=e=>{
  if(!intercept(e))return
  e.preventDefault()
  openDialog('figure',$('#wechat').textContent)
}
const stills = [1,2,3,4].map(n=>'assets/academy-'+n+'.webp')
const portraitUrl = $('.print').href
let selected = 0, active = 0, slides = []
function feature(i) {
  selected = i
  $('#featured img').src = $('#featured').href = stills[i]
  all('#stills button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))
}
stills.forEach((src,i)=>{
  const b=document.createElement('button'), img = new Image()
  img.src = src
  img.alt = $('#academy h3').textContent + ' · 0'+(i+1)
  img.loading = 'lazy'
  b.append(img)
  b.onclick=()=>feature(i)
  $('#stills').append(b)
})
feature(0)
function slide(i) {
  active = (i+slides.length)%slides.length
  $('#large').src = slides[active]
  $('#large').alt = slides.length === 1 ? 'watson' : $('#caption').textContent+' · '+(active+1)
  $('output').textContent = (active+1)+' / '+slides.length
}
all('[data-gallery]').forEach(a=>{
  a.onclick=e=>{
    if(!intercept(e))return
    e.preventDefault()
    const academy=a.dataset.gallery==='academy'
    slides = academy ? stills : [portraitUrl]
    $('.paging').hidden = !academy
    openDialog('#lightbox',academy ? $('#academy h3').textContent : 'watson')
    slide(academy ? selected : 0)
  }
})
$('#prev').onclick=()=>slide(active-1)
$('#next').onclick=()=>slide(active+1)
dialog.onkeydown=e=>{
  if($('#lightbox').hidden || slides.length < 2)return
  if(e.key==='ArrowLeft')slide(active-1)
  if(e.key==='ArrowRight')slide(active+1)
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{
  const b=dialog.getBoundingClientRect()
  if(e.target===dialog && (e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))dialog.close()
}
dialog.onclose=()=>{
  video.pause()
  video.removeAttribute('src')
  video.load()
  if(!$('#lightbox').hidden && slides===stills)feature(active)
}
