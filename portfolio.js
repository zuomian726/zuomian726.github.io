'use strict'

const $ = selector => document.querySelector(selector)
const all = selector => document.querySelectorAll(selector)
const labels = 'about games photos arcade hello backend developer explore watch life action download project play scan'.split(' ')
const languages = {
  en: {
    name: 'English',
    menu: ['About','Games','Off screen','Mini game','Hi, I’m','Backend Engineer','Game Developer','Explore games','Gameplay','School life sim','Pixel survival','Get the demo','Game page','Play now','WeChat'],
    bio: 'I’m a veteran programmer from China and a retro game fan. I started out writing every line of code by hand. These days I’m hooked on AI-assisted web coding.',
    schoolText: 'On day one, you pick a window seat on the school bus. A term later, you look straight to the back row. Four years at Maplewood High, and every day at three you get to decide where to go and who to wait for.',
    mengziText: '“I’ll be right back,” said your teacher. Three readings later, she’s still missing. The playground is crawling with zombies! Rescue 24 friends across eight stages with a little help from flying book pages and a packed lunch.',
    academyText: 'Your first day. Two hundred yuan from Mum, a keycard for room 407 and a photo with your three new roommates. Three years from now, will all four of you be in the graduation picture?',
    lifeText: 'Tank top or winter jacket, the sunglasses never miss a day.',
    how: 'Scan with WeChat or press and hold the code inside WeChat.'
  },
  de: {
    name: 'Deutsch',
    menu: ['Über mich','Spiele','Unterwegs','Minispiel','Hallo, ich bin','Backend-Entwickler','Spieleentwickler','Spiele ansehen','Spielvideo','Schulsimulation','Pixel-Survival','Demo laden','Spielseite','Jetzt spielen','WeChat'],
    bio: 'Ich bin ein erfahrener Programmierer aus China und liebe Retrospiele. Ich habe noch ganz klassisch alles von Hand programmiert. Zurzeit hat mich die Webentwicklung mit KI gepackt.',
    schoolText: 'Am ersten Tag nimmst du im Schulbus einen Fensterplatz. Ein Halbjahr später schaust du zuerst in die letzte Reihe. Vier Jahre an der Maplewood High. Jeden Tag um drei entscheidest du, wohin du gehst und auf wen du wartest.',
    mengziText: 'Die Lehrerin wollte gleich zurück sein. Jetzt steht sie mitten unter Zombies! Rette in acht Leveln 24 Menschen. Fliegende Buchseiten und ein Pausenbrot helfen dir dabei.',
    academyText: '200 Yuan von Mama, die Schlüsselkarte für Zimmer 407 und ein Foto mit deinen drei neuen Mitbewohnern. Seid ihr in drei Jahren auf dem Abschlussfoto noch zu viert?',
    lifeText: 'Mal im Tanktop, mal in der Winterjacke. Die Sonnenbrille ist immer dabei.',
    how: 'Scanne den Code mit WeChat oder halte ihn in WeChat gedrückt.'
  },
  es: {
    name: 'Español',
    menu: ['Sobre mí','Juegos','Fuera de pantalla','Minijuego','Hola, soy','Ingeniero backend','Desarrollador de juegos','Ver juegos','Partida','Simulación escolar','Supervivencia retro','Descargar demo','Página del juego','Jugar','WeChat'],
    bio: 'Soy un programador veterano de China y un apasionado de los juegos retro. Vengo de la época de escribir todo el código a mano. Últimamente me tiene enganchado el desarrollo web con IA.',
    schoolText: 'El primer día eliges la ventanilla del autobús. Un semestre más tarde, miras primero hacia la última fila. Cuatro años en Maplewood High y cada tarde a las tres decides adónde ir y a quién esperar.',
    mengziText: 'La profe dijo que volvía enseguida. ¡Ahora la rodean zombis en el patio! Con páginas que vuelan y una buena merienda, rescata a 24 personas a lo largo de ocho niveles.',
    academyText: '200 yuanes de mamá, la tarjeta de la habitación 407 y una foto con tus tres nuevos compañeros. ¿Seguiréis juntos en la foto de graduación dentro de tres años?',
    lifeText: 'Camiseta de tirantes o abrigo, las gafas de sol nunca faltan.',
    how: 'Escanea con WeChat o mantén pulsada la imagen en WeChat.'
  },
  fr: {
    name: 'Français',
    menu: ['À propos','Jeux','Hors écran','Mini-jeu','Bonjour, moi c’est','Ingénieur backend','Développeur de jeux','Voir les jeux','Partie','Simulation scolaire','Survie en pixels','Démo','Fiche du jeu','Jouer','WeChat'],
    bio: 'Développeur chinois de la vieille école, je suis fan de jeux rétro. J’ai commencé quand on écrivait encore tout le code à la main. En ce moment, je me passionne pour le développement web avec l’IA.',
    schoolText: 'Le premier jour, tu choisis une place près de la fenêtre du bus. Un semestre plus tard, tu regardes d’abord le dernier rang. Quatre ans à Maplewood High et chaque jour, à 15 h, tu décides où aller et qui attendre.',
    mengziText: 'La maîtresse devait revenir tout de suite. La voilà encerclée de zombies dans la cour ! Des pages volantes et un bon goûter t’aideront à sauver 24 personnes en huit niveaux.',
    academyText: '200 yuans de maman, la carte de la chambre 407 et une photo avec tes trois camarades de chambrée. Serez-vous encore quatre sur la photo de fin d’études dans trois ans ?',
    lifeText: 'Débardeur ou anorak, les lunettes de soleil sont toujours de sortie.',
    how: 'Scanne le code avec WeChat ou appuie longuement dessus dans WeChat.'
  },
  ja: {
    name: '日本語',
    menu: ['自己紹介','ゲーム作品','画面の外で','ミニゲーム','こんにちは、','バックエンドエンジニア','ゲーム開発者','ゲームを見る','プレイ動画','学園生活シミュレーション','ドット絵サバイバル','体験版を入手','作品紹介','今すぐ遊ぶ','WeChat'],
    bio: '中国のベテランプログラマーで、レトロゲームが大好きです。何もかも手でコードを書いていた時代からの古参で、最近は AI を使った Web 開発に夢中です。',
    schoolText: '初めて乗ったスクールバスでは窓際の席を探した。学期が終わる頃、真っ先に見るのは一番後ろの席。メープルウッド高校での4年間、午後3時からどこへ行くか、誰を待つかは君次第。',
    mengziText: 'すぐ戻ると言った先生が、校庭でゾンビに囲まれていた！ 飛び交う本のページとお弁当を味方に、8つのステージで24人を救おう。',
    academyText: '母さんからの200元と407号室のカードキー。新しいルームメイト3人と初めての記念撮影。3年後の卒業写真にも、4人そろって写っているかな？',
    lifeText: 'タンクトップの日も、防寒ジャケットの日も、サングラスは皆勤賞。',
    how: 'WeChat でスキャンするか、WeChat 内で画像を長押ししてください。'
  },
  ko: {
    name: '한국어',
    menu: ['소개','게임','화면 밖에서','미니게임','안녕하세요,','백엔드 엔지니어','게임 개발자','게임 둘러보기','플레이 영상','학교생활 시뮬레이션','픽셀 서바이벌','체험판 받기','게임 소개','바로 플레이','위챗'],
    bio: '중국에서 온 베테랑 프로그래머이자 레트로 게임 팬입니다. 코드를 한 줄씩 직접 쓰던 시절부터 개발해 왔고 요즘은 AI로 웹을 만드는 재미에 푹 빠졌습니다.',
    schoolText: '첫날에는 통학 버스 창가 자리를 골랐다. 한 학기가 지나자 가장 먼저 뒷자리를 바라본다. 메이플우드 고등학교에서 보내는 4년, 매일 오후 3시에 어디로 갈지 누구를 기다릴지 정해 보자.',
    mengziText: '금방 돌아오겠다던 선생님이 운동장에서 좀비에게 포위됐다! 날아다니는 책장과 따뜻한 도시락의 도움을 받아 여덟 스테이지에서 24명을 구하자.',
    academyText: '엄마가 주신 200위안과 407호 카드 키. 새 룸메이트 세 명과 찍은 첫 사진. 3년 뒤 졸업 사진에도 넷이 함께 있을까?',
    lifeText: '민소매를 입어도 겨울 재킷을 입어도 선글라스는 늘 함께.',
    how: '위챗으로 스캔하거나 위챗에서 이미지를 길게 누르세요.'
  },
  pt: {
    name: 'Português',
    menu: ['Sobre mim','Jogos','Fora da tela','Minijogo','Olá, eu sou','Engenheiro backend','Desenvolvedor de jogos','Ver jogos','Gameplay','Simulação escolar','Sobrevivência pixelada','Baixar demo','Página do jogo','Jogar','WeChat'],
    bio: 'Sou um programador veterano da China e fã de jogos retrô. Comecei quando ainda se escrevia todo o código à mão. Ultimamente estou vidrado em desenvolver para a web com IA.',
    schoolText: 'No primeiro dia, você escolhe a janela do ônibus escolar. Um semestre depois, olha primeiro para a última fileira. São quatro anos em Maplewood High. Todo dia às três, você decide aonde ir e por quem esperar.',
    mengziText: 'A professora disse que já voltava. Agora está cercada de zumbis na quadra! Conte com páginas voadoras e um lanche para resgatar 24 pessoas em oito fases.',
    academyText: 'Duzentos yuans da sua mãe, o cartão do quarto 407 e uma foto com três novos colegas de quarto. Daqui a três anos, os quatro vão aparecer na foto de formatura?',
    lifeText: 'De regata ou casaco de inverno, sempre de óculos escuros.',
    how: 'Escaneie com o WeChat ou mantenha a imagem pressionada no WeChat.'
  },
  ru: {
    name: 'Русский',
    menu: ['Обо мне','Игры','Вне экрана','Мини-игра','Привет, я','Бэкенд-инженер','Разработчик игр','Мои игры','Геймплей','Школьный симулятор','Пиксельное выживание','Скачать демо','Об игре','Играть','WeChat'],
    bio: 'Я программист со стажем из Китая и поклонник ретроигр. Начинал ещё в те времена, когда весь код писали вручную. Сейчас увлёкся веб-разработкой с помощью ИИ.',
    schoolText: 'В первый день в школьном автобусе ты ищешь место у окна. Через семестр первым делом смотришь на задний ряд. Четыре года в школе Мейплвуд, и каждый день в три часа ты решаешь, куда пойти и кого подождать.',
    mengziText: 'Учительница обещала скоро вернуться, а теперь она в окружении зомби на стадионе! Летающие страницы учебника и вкусный обед помогут спасти 24 человека за восемь уровней.',
    academyText: 'Мама оставила тебе 200 юаней. В руках ключ от комнаты 407 и первое фото с тремя соседями. Через три года вы все четверо будете на выпускном снимке?',
    lifeText: 'Майка или зимняя куртка, а солнечные очки всегда со мной.',
    how: 'Отсканируй код в WeChat или нажми и удерживай изображение в WeChat.'
  },
  zh: {
    "name": "中文",
    "menu": [
        "关于我",
        "游戏作品",
        "屏幕之外",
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
    "bio": "来自中国，复古游戏爱好者。从古法编程时代一路走来的老程序员，最近沉迷 AI Web Coding。",
    "school": "放学以后",
    "schoolText": "开学第一天，你在校车上挑了个靠窗的座位。一个学期后，你上车先看向最后一排。枫木高中的四年里，每天下午三点，去哪儿、等谁，都由你决定。",
    "mengzi": "萌子物语",
    "mengziText": "老师说去去就回，课文读了三遍也没见人。跑到操场一看，老师被丧尸围住了！冲进黄圈救人，带上会飞的书页和暖心便当，闯过八关，救回 24 位师生。",
    "academy": "不良学院",
    "academyText": "开学第一天，兜里有妈妈留下的 200 元，手里是 407 的寝室卡。你和三位室友拍下了第一张合照。三年后，毕业照里还会是你们四个吗？",
    "lifeText": "背心和冲锋衣轮流上场，墨镜全勤。",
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
  a.href = '?lang='+code
  a.lang = a.hreflang = code
  a.textContent = language.name
  if (code===lang) a.setAttribute('aria-current','page')
  $('#languages').append(a)
  $('#choices').append(a.cloneNode(true))
}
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
const photos = [...all('.prints a')].map(a=>a.href)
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
  $('#large').alt = $('#caption').textContent+' · '+(active+1)
  $('output').textContent = (active+1)+' / '+slides.length
}
all('[data-gallery]').forEach(a=>{
  a.onclick=e=>{
    if(!intercept(e))return
    e.preventDefault()
    const academy=a.dataset.gallery==='academy'
    slides = academy ? stills : photos
    openDialog('#lightbox',academy ? $('#academy h3').textContent : $('#photos h2').textContent)
    slide(academy ? selected : photos.indexOf(a.href))
  }
})
$('#prev').onclick=()=>slide(active-1)
$('#next').onclick=()=>slide(active+1)
dialog.onkeydown=e=>{
  if($('#lightbox').hidden)return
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
