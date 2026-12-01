/* Cellar Atlas — more drinks. Same shape as data.js. A house year (y) is left empty when it is not certain. */
window.DRINKS = (window.DRINKS || []).concat([
{
  id: "vodka", cat: "spirit", glass: "shot", color: "#8FAAB6", abv: "37,5–50%",
  name: ["Горілка", "Vodka & horilka", "Vodka et horilka"],
  base: ["Зерно, картопля, буряк", "Grain, potatoes, beet", "Céréales, pomme de terre, betterave"],
  summary: [
    "Чистий, майже нейтральний дистилят. Характер дають сировина, вода і фільтрація.",
    "A clean, almost neutral spirit. Its character comes from the raw material, the water and the filtering.",
    "Une eau-de-vie pure, presque neutre. Son caractère vient de la matière première, de l’eau et de la filtration."
  ],
  history: [
    "Польські судові записи 1405 року вже згадують слово «wódka». В Україні горілку гнали з жита й пшениці з XV–XVI ст.; давня назва «оковита» походить від латинського aqua vitae — «вода життя». Горілка з перцем стала класикою українського столу. Шведська Absolut 1979 року перетворила горілку на преміальний світовий бренд.",
    "Polish court records of 1405 already mention the word wódka. In Ukraine horilka was distilled from rye and wheat from the 15th–16th centuries; the old name okovyta comes from the Latin aqua vitae, “water of life”. Horilka with chilli pepper became a Ukrainian table classic. Sweden’s Absolut turned vodka into a global premium brand in 1979.",
    "Des registres judiciaires polonais de 1405 mentionnent déjà le mot wódka. En Ukraine, la horilka est distillée à partir de seigle et de blé dès les XVe–XVIe siècles ; son vieux nom, okovyta, vient du latin aqua vitae. La horilka au piment est un classique ukrainien. En 1979, le suédois Absolut fait de la vodka une marque premium mondiale."
  ],
  process: [
    { n: ["Бродіння", "Fermentation", "Fermentation"], d: ["Зерно чи картоплю затирають, крохмаль стає цукром, дріжджі зброджують брагу.", "Grain or potatoes are mashed, starch becomes sugar and yeast ferments the wash.", "Céréales ou pommes de terre sont brassées, l’amidon devient sucre et les levures fermentent le moût."] },
    { n: ["Ректифікація", "Rectification", "Rectification"], d: ["Перегонка в колонах до ~96%: спирт стає майже чистим.", "Column distillation to ~96% makes the spirit almost pure.", "La distillation en colonne jusqu’à ~96 % rend l’alcool presque pur."] },
    { n: ["Фільтрація", "Filtering", "Filtration"], d: ["Через березове вугілля, кварц чи навіть срібло, щоб пом’якшити смак.", "Through birch charcoal, quartz or even silver to soften the taste.", "À travers du charbon de bouleau, du quartz, voire de l’argent, pour adoucir le goût."] },
    { n: ["Розведення", "Reduction", "Réduction"], d: ["М’якою водою до 40%; від води дуже залежить смак.", "Soft water brings it to 40%; the water shapes the taste a lot.", "Une eau douce l’amène à 40 % ; l’eau compte beaucoup dans le goût."] }
  ],
  types: [
    { n: ["Житня", "Rye", "Seigle"], d: ["Пряна, хлібна; класика Польщі.", "Spicy and bready; a Polish classic.", "Épicée, notes de pain ; un classique polonais."] },
    { n: ["Пшенична", "Wheat", "Blé"], d: ["М’яка, злегка солодкувата.", "Soft and slightly sweet.", "Douce, légèrement sucrée."] },
    { n: ["Картопляна", "Potato", "Pomme de terre"], d: ["Кремова, масляниста текстура.", "A creamy, oily texture.", "Texture crémeuse et onctueuse."] },
    { n: ["Горілка з перцем", "Horilka with pepper", "Horilka au piment"], d: ["Українська класика: стручок перцю в пляшці, часто з медом.", "A Ukrainian classic: a chilli pod in the bottle, often with honey.", "Un classique ukrainien : un piment dans la bouteille, souvent avec du miel."] },
    { n: ["Настояна", "Flavoured", "Aromatisée"], d: ["Наприклад, Żubrówka з травинкою зубрівки з Біловезької пущі.", "For example Żubrówka, with a blade of bison grass from Białowieża Forest.", "Par exemple la Żubrówka, avec un brin d’herbe de bison de Białowieża."] }
  ],
  regions: [
    { n: ["Польща", "Poland", "Pologne"], c: [21.0, 52.23], d: ["Житня й картопляна горілка, «горілчаний пояс».", "Rye and potato vodka at the heart of the vodka belt.", "Vodka de seigle et de pomme de terre, cœur de la « ceinture de la vodka »."] },
    { n: ["Україна", "Ukraine", "Ukraine"], c: [28.84, 48.97], d: ["Пшенична горілка, горілка з перцем і медом.", "Wheat horilka, horilka with pepper and honey.", "Horilka de blé, au piment et au miel."] },
    { n: ["Швеція (Огус)", "Sweden (Åhus)", "Suède (Åhus)"], c: [14.29, 55.93], d: ["Озима пшениця для Absolut.", "Winter wheat for Absolut.", "Blé d’hiver pour Absolut."] },
    { n: ["Пікардія, Франція", "Picardy, France", "Picardie, France"], c: [2.3, 49.9], d: ["Пшениця для французьких преміальних горілок.", "Wheat for French premium vodkas.", "Blé des vodkas premium françaises."] }
  ],
  houses: [
    { n: "Absolut", y: "1879", r: ["Швеція", "Sweden", "Suède"], p: 1, d: ["Коріння — у «Absolut rent bränvin» Ларса Ульссона Сміта 1879 року; пляшка-аптечка 1979-го.", "Rooted in Lars Olsson Smith’s “Absolut rent bränvin” of 1879; the apothecary bottle came in 1979.", "Issue de l’« Absolut rent bränvin » de Lars Olsson Smith (1879) ; la bouteille d’apothicaire date de 1979."] },
    { n: "Grey Goose", y: "1997", r: ["Франція", "France", "France"], p: 1, d: ["Французька пшенична горілка, створена як преміум з першого дня.", "French wheat vodka, built as premium from day one.", "Vodka française de blé, pensée premium dès le départ."] },
    { n: "Belvedere", y: "1993", r: ["Польща", "Poland", "Pologne"], p: 1, d: ["Житня горілка з польського жита Dankowskie.", "Rye vodka from Polish Dankowskie rye.", "Vodka de seigle polonais Dankowskie."] },
    { n: "Nemiroff", y: "1872", r: ["Немирів, Україна", "Nemyriv, Ukraine", "Nemyriv, Ukraine"], p: 1, d: ["Найвідоміша українська горілка; символ — «Медова з перцем».", "Ukraine’s best-known horilka; its emblem is Honey Pepper.", "La horilka ukrainienne la plus connue, emblème : Honey Pepper."] },
    { n: "Żubrówka", y: "1928", r: ["Польща", "Poland", "Pologne"], p: 1, d: ["Травинка зубрівки в кожній пляшці.", "A blade of bison grass in every bottle.", "Un brin d’herbe de bison dans chaque bouteille."] },
    { n: "Chopin", y: "1993", r: ["Польща", "Poland", "Pologne"], p: 0, d: ["Картопляна горілка з ремісничої винокурні в Кшеську.", "Potato vodka from a craft distillery in Krzesk.", "Vodka de pomme de terre d’une distillerie artisanale à Krzesk."] },
    { n: "Haku (Suntory)", y: "2018", r: ["Японія", "Japan", "Japon"], p: 0, d: ["Японська рисова горілка, фільтрована через бамбукове вугілля.", "Japanese rice vodka filtered through bamboo charcoal.", "Vodka japonaise de riz filtrée au charbon de bambou."] }
  ]
},
{
  id: "sherry", cat: "wine", glass: "wine", color: "#B8863A", abv: "15–22%",
  name: ["Херес", "Sherry", "Xérès"],
  base: ["Паломіно, Педро Хіменес", "Palomino, Pedro Ximénez", "Palomino, pedro ximénez"],
  summary: [
    "Кріплене вино з андалузького «трикутника хересу». Дозріває під шаром дріжджів флор і в системі солера.",
    "Fortified wine from Andalusia’s sherry triangle, aged under a veil of flor yeast and in the solera system.",
    "Vin muté du triangle andalou du xérès, élevé sous un voile de levures (flor) et en solera."
  ],
  history: [
    "Фінікійці садили лозу біля Хереса понад 3000 років тому. Англійці полюбили «sack» з XVI ст.; 1587 року Френсіс Дрейк вивіз із Кадіса близько 2900 бочок. Система солера склалася у XVIII–XIX ст., а апеласьйон хересу 1933 року став одним з перших в Іспанії.",
    "The Phoenicians planted vines near Jerez more than 3,000 years ago. The English loved “sack” from the 16th century; in 1587 Francis Drake seized some 2,900 casks at Cádiz. The solera system took shape in the 18th–19th centuries, and sherry’s 1933 appellation was one of Spain’s first.",
    "Les Phéniciens ont planté la vigne près de Jerez il y a plus de 3 000 ans. Les Anglais adorent le « sack » dès le XVIe siècle ; en 1587, Francis Drake s’empare d’environ 2 900 fûts à Cadix. La solera se met en place aux XVIIIe–XIXe siècles, et l’appellation de 1933 compte parmi les premières d’Espagne."
  ],
  process: [
    { n: ["Альбаріса", "Albariza", "Albariza"], d: ["Паломіно росте на білій крейдяній землі, що тримає вологу.", "Palomino grows on white chalky albariza soil that holds moisture.", "Le palomino pousse sur l’albariza, terre blanche crayeuse qui retient l’eau."] },
    { n: ["Кріплення", "Fortification", "Mutage"], d: ["Сухе вино кріплять до 15% для фіно або 17% для олоросо.", "The dry wine is fortified to 15% for fino or 17% for oloroso.", "Le vin sec est muté à 15 % pour le fino, 17 % pour l’oloroso."] },
    { n: ["Флор", "Flor", "Flor"], d: ["Шар дріжджів на поверхні захищає вино від кисню й дає солоні, мигдальні ноти.", "A layer of yeast on top shields the wine from oxygen and adds salty, almond notes.", "Un voile de levures protège le vin de l’oxygène et apporte des notes salines et amandées."] },
    { n: ["Солера", "Solera", "Solera"], d: ["Бочки стоять ярусами: з нижнього ряду відбирають, з верхнього доливають, і вина різних років змішуються.", "Casks stand in tiers: wine is drawn from the bottom row and topped up from above, blending many years.", "Les fûts sont étagés : on tire en bas, on complète par le haut, et les années se mêlent."] }
  ],
  types: [
    { n: ["Fino", "Fino", "Fino"], d: ["Сухий, світлий, під флором; подавати холодним.", "Dry, pale, aged under flor; serve chilled.", "Sec, pâle, élevé sous flor ; à servir frais."] },
    { n: ["Manzanilla", "Manzanilla", "Manzanilla"], d: ["Фіно з приморського Санлукара, солоний.", "Fino from seaside Sanlúcar, with a salty edge.", "Fino de Sanlúcar, au bord de la mer, salin."] },
    { n: ["Amontillado", "Amontillado", "Amontillado"], d: ["Спершу під флором, потім окислювальна витримка: лісовий горіх.", "First under flor, then oxidative ageing: hazelnut.", "D’abord sous flor, puis oxydatif : noisette."] },
    { n: ["Oloroso", "Oloroso", "Oloroso"], d: ["Без флору, темний, сухий, горіхи й шкіра.", "No flor; dark and dry, with walnut and leather.", "Sans flor ; sombre et sec, noix et cuir."] },
    { n: ["Pedro Ximénez", "Pedro Ximénez", "Pedro ximénez"], d: ["Дуже солодкий з в’яленого винограду: родзинки, фініки.", "Very sweet, from sun-dried grapes: raisins, dates.", "Très doux, de raisins passerillés : raisins secs, dattes."] }
  ],
  regions: [
    { n: ["Херес-де-ла-Фронтера", "Jerez de la Frontera", "Jerez de la Frontera"], c: [-6.14, 36.69], d: ["Столиця хересу і його погребів.", "The sherry capital and home of its bodegas.", "Capitale du xérès et de ses bodegas."] },
    { n: ["Санлукар-де-Баррамеда", "Sanlúcar de Barrameda", "Sanlúcar de Barrameda"], c: [-6.35, 36.78], d: ["Морський бриз і товстий флор: мансанілья.", "Sea breeze and thick flor: manzanilla.", "Brise marine et flor épaisse : la manzanilla."] },
    { n: ["Ель-Пуерто-де-Санта-Марія", "El Puerto de Santa María", "El Puerto de Santa María"], c: [-6.23, 36.6], d: ["Третя вершина трикутника, легкі фіно.", "The third corner of the triangle, light finos.", "Troisième pointe du triangle, finos légers."] }
  ],
  houses: [
    { n: "González Byass (Tío Pepe)", y: "1835", r: ["Херес", "Jerez", "Jerez"], p: 1, d: ["Tío Pepe — найвідоміший фіно світу.", "Tío Pepe is the world’s best-known fino.", "Tío Pepe est le fino le plus connu au monde."] },
    { n: "Osborne", y: "1772", r: ["Пуерто-де-Санта-Марія", "El Puerto", "El Puerto"], p: 1, d: ["Силует бика на дорогах Іспанії — їхня реклама.", "The bull silhouettes along Spanish roads are its adverts.", "Les silhouettes de taureau des routes espagnoles sont ses publicités."] },
    { n: "Lustau", y: "1896", r: ["Херес", "Jerez", "Jerez"], p: 1, d: ["Широка гама стилів, серія Almacenista від малих погребів.", "A wide range of styles, including the Almacenista series from small cellars.", "Large gamme de styles, dont la série Almacenista de petits chais."] },
    { n: "Hidalgo La Gitana", y: "1792", r: ["Санлукар", "Sanlúcar", "Sanlúcar"], p: 1, d: ["Класична мансанілья La Gitana.", "The classic La Gitana manzanilla.", "La manzanilla classique La Gitana."] },
    { n: "Equipo Navazos", y: "2005", r: ["Херес", "Jerez", "Jerez"], p: 0, d: ["Розливає окремі унікальні бочки — серія La Bota.", "Bottles single exceptional casks: the La Bota series.", "Met en bouteille des fûts uniques : la série La Bota."] },
    { n: "Bodegas Tradición", y: "1998", r: ["Херес", "Jerez", "Jerez"], p: 0, d: ["Лише дуже старі хереси категорій VOS і VORS (20 і 30+ років).", "Only very old VOS and VORS sherries (20 and 30+ years).", "Uniquement de très vieux xérès VOS et VORS (20 et 30 ans et plus)."] }
  ]
},
{
  id: "madeira", cat: "wine", glass: "wine", color: "#8E5220", abv: "17–22%",
  name: ["Мадера", "Madeira", "Madère"],
  base: ["Серсіал, Верделью, Боал, Мальвазія", "Sercial, Verdelho, Boal, Malvasia", "Sercial, verdelho, boal, malvoisie"],
  summary: [
    "Кріплене вино з португальського острова Мадейра, яке навмисно нагрівають. Тому воно майже не псується і живе століття.",
    "Fortified wine from the Portuguese island of Madeira, deliberately heated. That makes it almost indestructible and able to last for centuries.",
    "Vin muté de l’île portugaise de Madère, volontairement chauffé. Il devient presque indestructible et peut vivre des siècles."
  ],
  history: [
    "У XVII–XVIII ст. бочки мадери пливли через тропіки й поверталися кращими, ніж були. Так відкрили, що тепло покращує це вино. Мадерою піднімали тост за Декларацію незалежності США 1776 року. У XIX ст. оїдіум і філоксера майже знищили виноградники острова.",
    "In the 17th and 18th centuries casks of Madeira crossed the tropics and came back better than before. That is how heat was found to improve the wine. Madeira was used to toast the US Declaration of Independence in 1776. In the 19th century oidium and phylloxera nearly wiped out the island’s vineyards.",
    "Aux XVIIe et XVIIIe siècles, les fûts de madère traversaient les tropiques et revenaient meilleurs. On découvrit ainsi que la chaleur améliorait le vin. On porta un toast au madère à la Déclaration d’indépendance américaine en 1776. Au XIXe siècle, l’oïdium et le phylloxéra faillirent détruire le vignoble."
  ],
  process: [
    { n: ["Бродіння й кріплення", "Fermentation and fortification", "Fermentation et mutage"], d: ["Що раніше додати спирт, то солодше вино.", "The earlier the spirit is added, the sweeter the wine.", "Plus l’alcool est ajouté tôt, plus le vin est doux."] },
    { n: ["Естуфажен", "Estufagem", "Estufagem"], d: ["Нагрів у резервуарах до 45–50 °C щонайменше 3 місяці.", "Heating in tanks at 45–50 °C for at least 3 months.", "Chauffage en cuve à 45–50 °C pendant au moins 3 mois."] },
    { n: ["Кантейру", "Canteiro", "Canteiro"], d: ["Найкращі вина роками повільно гріються в бочках на теплих горищах.", "The best wines warm slowly in casks in hot lofts for years.", "Les meilleurs vins chauffent lentement des années en fût dans des greniers."] }
  ],
  types: [
    { n: ["Sercial", "Sercial", "Sercial"], d: ["Найсухіша, гостра кислотність.", "The driest, with sharp acidity.", "Le plus sec, acidité vive."] },
    { n: ["Verdelho", "Verdelho", "Verdelho"], d: ["Напівсуха, димна.", "Medium-dry and smoky.", "Demi-sec et fumé."] },
    { n: ["Boal / Bual", "Boal / Bual", "Boal / bual"], d: ["Напівсолодка, карамель і родзинки.", "Medium-sweet, caramel and raisins.", "Demi-doux, caramel et raisins secs."] },
    { n: ["Malmsey (Malvasia)", "Malmsey (Malvasia)", "Malmsey (malvoisie)"], d: ["Солодка, кава й шоколад, але завжди з кислотністю.", "Sweet, coffee and chocolate, always with acidity.", "Doux, café et chocolat, toujours avec de l’acidité."] },
    { n: ["Frasqueira", "Frasqueira", "Frasqueira"], d: ["Вінтажна мадера: щонайменше 20 років у бочці.", "Vintage Madeira: at least 20 years in cask.", "Madère millésimé : au moins 20 ans en fût."] }
  ],
  regions: [
    { n: ["Фуншал", "Funchal", "Funchal"], c: [-16.91, 32.65], d: ["Столиця острова, де стоять погреби.", "The island’s capital, home of the lodges.", "La capitale de l’île et de ses chais."] },
    { n: ["Північ острова", "Northern Madeira", "Nord de Madère"], c: [-17.05, 32.8], d: ["Прохолодніші схили для Серсіал і Верделью.", "Cooler slopes for Sercial and Verdelho.", "Pentes plus fraîches pour sercial et verdelho."] }
  ],
  houses: [
    { n: "Blandy’s", y: "1811", r: ["Фуншал", "Funchal", "Funchal"], p: 1, d: ["Родина Бленді досі керує домом.", "Still run by the Blandy family.", "Toujours dirigée par la famille Blandy."] },
    { n: "Henriques & Henriques", y: "1850", r: ["Камара-ді-Лобуш", "Câmara de Lobos", "Câmara de Lobos"], p: 1, d: ["Один із найбільших виробників з власними виноградниками.", "One of the largest producers, with its own vineyards.", "L’un des plus grands producteurs, avec ses propres vignes."] },
    { n: "Barbeito", y: "1946", r: ["Камара-ді-Лобуш", "Câmara de Lobos", "Câmara de Lobos"], p: 0, d: ["Новатор: без карамелі, вина окремих бочок.", "An innovator: no caramel, single-cask wines.", "Novateur : sans caramel, vins de fût unique."] },
    { n: "D’Oliveiras", y: "1850", r: ["Фуншал", "Funchal", "Funchal"], p: 0, d: ["Величезні запаси старих вінтажів, деякі з XIX ст.", "Huge stocks of old vintages, some from the 19th century.", "D’immenses stocks de vieux millésimes, certains du XIXe siècle."] }
  ]
},
{
  id: "vermouth", cat: "liqueur", glass: "wine", color: "#9A3220", abv: "15–22%",
  name: ["Вермут і аперитиви", "Vermouth & aperitifs", "Vermouth et apéritifs"],
  base: ["Вино, полин, трави", "Wine, wormwood, herbs", "Vin, absinthe, herbes"],
  summary: [
    "Ароматизоване кріплене вино з полином (нім. Wermut) і травами. Основа Негроні та Мартіні.",
    "Aromatised fortified wine with wormwood (German Wermut) and herbs. The base of the Negroni and the Martini.",
    "Vin muté aromatisé à l’absinthe (allemand Wermut) et aux herbes. La base du negroni et du martini."
  ],
  history: [
    "1786 року Антоніо Бенедетто Карпано в Турині створив сучасний солодкий вермут. Французький сухий вермут прославив Noilly Prat з Марсейяна (1813). Аперитиви на хінній корі, як-от Lillet і Dubonnet, спершу пропонували як засіб від малярії.",
    "In 1786 Antonio Benedetto Carpano created modern sweet vermouth in Turin. Noilly Prat of Marseillan (1813) made French dry vermouth famous. Aperitifs with quinine bark, such as Lillet and Dubonnet, were first sold as a remedy for malaria.",
    "En 1786, Antonio Benedetto Carpano invente à Turin le vermouth doux moderne. Noilly Prat, à Marseillan (1813), fait la gloire du vermouth sec français. Les apéritifs au quinquina, comme Lillet et Dubonnet, furent d’abord vendus contre le paludisme."
  ],
  process: [
    { n: ["Базове вино", "Base wine", "Vin de base"], d: ["Найчастіше легке біле вино, навіть для червоного вермуту.", "Usually a light white wine, even for red vermouth.", "Le plus souvent un vin blanc léger, même pour le vermouth rouge."] },
    { n: ["Ботаніка", "Botanicals", "Botaniques"], d: ["Полин, кора хінного дерева, цитрусова цедра, ваніль, спеції настоюють у спирті.", "Wormwood, cinchona bark, citrus peel, vanilla and spices are steeped in spirit.", "Absinthe, quinquina, zestes, vanille et épices macèrent dans l’alcool."] },
    { n: ["Кріплення й солодкість", "Fortifying and sweetening", "Mutage et sucrage"], d: ["Додають настій, спирт, цукор або карамель і дають відпочити.", "The infusion, spirit and sugar or caramel are added, then left to rest.", "On ajoute l’infusion, l’alcool, le sucre ou le caramel, puis on laisse reposer."] }
  ],
  types: [
    { n: ["Rosso", "Rosso", "Rosso"], d: ["Солодкий червоний, італійський стиль; для Негроні й Манхеттена.", "Sweet red, Italian style; for the Negroni and Manhattan.", "Rouge doux, style italien ; pour negroni et manhattan."] },
    { n: ["Dry", "Dry", "Dry"], d: ["Сухий білий, французький стиль; для Мартіні.", "Dry white, French style; for the Martini.", "Blanc sec, style français ; pour le martini."] },
    { n: ["Bianco", "Bianco", "Bianco"], d: ["Білий, але солодкий, з ваніллю.", "White but sweet, with vanilla.", "Blanc mais doux, vanillé."] },
    { n: ["Хінні аперитиви", "Quinquina aperitifs", "Quinquinas"], d: ["Lillet, Dubonnet: вино з хінною корою.", "Lillet, Dubonnet: wine with cinchona bark.", "Lillet, Dubonnet : vin au quinquina."] },
    { n: ["Гіркі аперитиви", "Bitter aperitifs", "Bitters apéritifs"], d: ["Campari, Aperol — технічно лікери, але п’ються так само.", "Campari, Aperol: technically liqueurs, but drunk the same way.", "Campari, Aperol : des liqueurs, mais bues de la même façon."] }
  ],
  regions: [
    { n: ["Турин", "Turin", "Turin"], c: [7.69, 45.07], d: ["Батьківщина солодкого вермуту, Vermouth di Torino.", "The home of sweet vermouth, Vermouth di Torino.", "Berceau du vermouth doux, le Vermouth di Torino."] },
    { n: ["Марсейян", "Marseillan", "Marseillan"], c: [3.53, 43.35], d: ["Сухий вермут, бочки витримують просто неба.", "Dry vermouth, with casks aged outdoors.", "Vermouth sec, fûts vieillis en plein air."] },
    { n: ["Шамбері", "Chambéry", "Chambéry"], c: [5.92, 45.57], d: ["Єдиний вермут із власним апеласьйоном (1932).", "The only vermouth with its own appellation (1932).", "Le seul vermouth à appellation propre (1932)."] },
    { n: ["Подансак", "Podensac", "Podensac"], c: [-0.36, 44.65], d: ["Дім Lillet біля Бордо.", "The home of Lillet near Bordeaux.", "La maison Lillet près de Bordeaux."] }
  ],
  houses: [
    { n: "Martini & Rossi", y: "1863", r: ["Турин", "Turin", "Turin"], p: 1, d: ["Найвідоміший вермут у світі.", "The world’s best-known vermouth.", "Le vermouth le plus connu au monde."] },
    { n: "Cinzano", y: "1757", r: ["Турин", "Turin", "Turin"], p: 1, d: ["Одна з найстаріших туринських марок.", "One of the oldest Turin brands.", "L’une des plus anciennes marques turinoises."] },
    { n: "Noilly Prat", y: "1813", r: ["Марсейян", "Marseillan", "Marseillan"], p: 1, d: ["Класичний французький сухий вермут.", "The classic French dry vermouth.", "Le vermouth sec français classique."] },
    { n: "Lillet", y: "1872", r: ["Подансак", "Podensac", "Podensac"], p: 1, d: ["Аперитив з вина Бордо й фруктових лікерів.", "An aperitif of Bordeaux wine and fruit liqueurs.", "Apéritif de vin de Bordeaux et de liqueurs de fruits."] },
    { n: "Campari", y: "1860", r: ["Мілан", "Milan", "Milan"], p: 1, d: ["Яскраво-червоний гіркий аперитив для Негроні.", "The bright-red bitter aperitif for the Negroni.", "L’amer rouge vif du negroni."] },
    { n: "Dolin", y: "1821", r: ["Шамбері", "Chambéry", "Chambéry"], p: 0, d: ["Легкий альпійський вермут з апеласьйоном Шамбері.", "Light Alpine vermouth with the Chambéry appellation.", "Vermouth alpin léger, appellation Chambéry."] },
    { n: "Cocchi", y: "1891", r: ["Асті", "Asti", "Asti"], p: 0, d: ["Відроджений Vermouth di Torino і хінний Americano.", "A revived Vermouth di Torino and the quinine Americano.", "Vermouth di Torino ressuscité et l’Americano au quinquina."] }
  ]
},
{
  id: "liqueur", cat: "liqueur", glass: "cup", color: "#962A4C", abv: "15–40%",
  name: ["Лікери та наливки", "Liqueurs", "Liqueurs"],
  base: ["Спирт, цукор, фрукти, трави", "Spirit, sugar, fruit, herbs", "Alcool, sucre, fruits, herbes"],
  summary: [
    "Спирт, цукор (у ЄС щонайменше 100 г/л) і смак: фрукти, трави, горіхи, кава чи вершки.",
    "Spirit, sugar (at least 100 g/L in the EU) and flavour: fruit, herbs, nuts, coffee or cream.",
    "Alcool, sucre (au moins 100 g/L dans l’UE) et saveur : fruits, herbes, noix, café ou crème."
  ],
  history: [
    "Ченці й аптекарі середньовіччя робили лікувальні еліксири на травах. Картузіанці досі готують Шартрез за рукописом 1605 року, а нідерландський дім Bols (1575) — одна з найстаріших марок світу. В Україні здавна роблять наливки й настоянки: вишнівку, сливянку, «спотикач».",
    "Medieval monks and apothecaries made herbal healing elixirs. Carthusian monks still make Chartreuse from a manuscript of 1605, and the Dutch house of Bols (1575) is one of the world’s oldest brands. Ukraine has a long tradition of fruit nalyvkas and infusions: cherry vyshnivka, plum slyvianka, spotykach.",
    "Moines et apothicaires du Moyen Âge préparaient des élixirs de plantes. Les chartreux font toujours la Chartreuse d’après un manuscrit de 1605, et la maison hollandaise Bols (1575) est l’une des plus anciennes marques du monde. L’Ukraine a une longue tradition de nalyvkas aux fruits : vychnivka, slyvianka, spotykach."
  ],
  process: [
    { n: ["Мацерація", "Maceration", "Macération"], d: ["Фрукти чи трави тижнями настоюють у спирті.", "Fruit or herbs steep in spirit for weeks.", "Fruits ou herbes macèrent dans l’alcool pendant des semaines."] },
    { n: ["Перегонка", "Distillation", "Distillation"], d: ["Трав’яні настої часто переганяють, щоб отримати чистий аромат.", "Herbal infusions are often distilled for a cleaner aroma.", "Les infusions d’herbes sont souvent distillées pour un arôme net."] },
    { n: ["Підсолоджування", "Sweetening", "Sucrage"], d: ["Додають цукор, мед або сироп.", "Sugar, honey or syrup is added.", "On ajoute sucre, miel ou sirop."] },
    { n: ["Відпочинок", "Resting", "Repos"], d: ["Лікер відпочиває, щоб смаки з’єдналися, потім його фільтрують.", "The liqueur rests so the flavours marry, then it is filtered.", "La liqueur repose pour fondre les saveurs, puis elle est filtrée."] }
  ],
  types: [
    { n: ["Фруктові", "Fruit", "Fruits"], d: ["Cointreau (апельсин), крем-де-касіс (чорна смородина), мараскіно (вишня мараска).", "Cointreau (orange), crème de cassis (blackcurrant), maraschino (marasca cherry).", "Cointreau (orange), crème de cassis, marasquin (cerise marasque)."] },
    { n: ["Трав’яні", "Herbal", "Plantes"], d: ["Chartreuse, Bénédictine, Jägermeister, італійські амаро.", "Chartreuse, Bénédictine, Jägermeister, Italian amari.", "Chartreuse, Bénédictine, Jägermeister, amari italiens."] },
    { n: ["Горіхові й кавові", "Nut & coffee", "Noix et café"], d: ["Amaretto, Frangelico, Kahlúa.", "Amaretto, Frangelico, Kahlúa.", "Amaretto, Frangelico, Kahlúa."] },
    { n: ["Вершкові", "Cream", "Crème"], d: ["Baileys: ірландський віскі з вершками.", "Baileys: Irish whiskey with cream.", "Baileys : whiskey irlandais et crème."] },
    { n: ["Наливки", "Nalyvkas", "Nalyvkas"], d: ["Українська традиція: ягоди чи фрукти з цукром, часто без додаткового спирту.", "A Ukrainian tradition: berries or fruit with sugar, often with little or no added spirit.", "Une tradition ukrainienne : baies ou fruits avec du sucre, souvent peu ou pas d’alcool ajouté."] }
  ],
  regions: [
    { n: ["Діжон", "Dijon", "Dijon"], c: [5.04, 47.32], d: ["Крем-де-касіс з бургундської смородини.", "Crème de cassis from Burgundy blackcurrants.", "Crème de cassis de Bourgogne."] },
    { n: ["Вуарон (Шартрез)", "Voiron (Chartreuse)", "Voiron (Chartreuse)"], c: [5.59, 45.36], d: ["Лікер ченців з гір Шартрез.", "The monks’ liqueur from the Chartreuse mountains.", "La liqueur des moines du massif de la Chartreuse."] },
    { n: ["Фекан", "Fécamp", "Fécamp"], c: [0.37, 49.76], d: ["Палац Бенедиктину в Нормандії.", "The Bénédictine palace in Normandy.", "Le palais Bénédictine en Normandie."] },
    { n: ["Україна", "Ukraine", "Ukraine"], c: [30.52, 50.45], d: ["Домашні наливки й настоянки.", "Home-made nalyvkas and infusions.", "Nalyvkas et infusions maison."] }
  ],
  houses: [
    { n: "Cointreau", y: "1849", r: ["Анже", "Angers", "Angers"], p: 1, d: ["Апельсиновий лікер, без якого немає Маргарити.", "The orange liqueur no Margarita can do without.", "La liqueur d’orange indispensable à la margarita."] },
    { n: "Chartreuse", y: "1737", r: ["Шартрез", "Chartreuse", "Chartreuse"], p: 1, d: ["130 трав; рецепт знають лише двоє ченців.", "130 plants; only two monks know the recipe.", "130 plantes ; seuls deux moines connaissent la recette."] },
    { n: "Bénédictine", y: "1863", r: ["Фекан", "Fécamp", "Fécamp"], p: 1, d: ["Трав’яний лікер з 27 рослин і спецій.", "A herbal liqueur of 27 plants and spices.", "Liqueur de 27 plantes et épices."] },
    { n: "Baileys", y: "1974", r: ["Ірландія", "Ireland", "Irlande"], p: 1, d: ["Перший вершковий лікер у світі.", "The world’s first cream liqueur.", "La première liqueur à la crème au monde."] },
    { n: "Bols", y: "1575", r: ["Амстердам", "Amsterdam", "Amsterdam"], p: 1, d: ["Одна з найстаріших алкогольних марок світу.", "One of the oldest drinks brands in the world.", "L’une des plus anciennes marques d’alcool au monde."] },
    { n: "Luxardo", y: "1821", r: ["Торрелья", "Torreglia", "Torreglia"], p: 0, d: ["Мараскіно з вишні мараска; заснований у Задарі.", "Maraschino from marasca cherries; founded in Zadar.", "Marasquin de cerises marasques ; fondé à Zadar."] },
    { n: "Strega", y: "1860", r: ["Беневенто", "Benevento", "Bénévent"], p: 0, d: ["«Відьмин» жовтий лікер із шафраном.", "The yellow “witch” liqueur with saffron.", "La liqueur jaune « sorcière » au safran."] }
  ]
},
{
  id: "absinthe", cat: "spirit", glass: "highball", color: "#6F9A4A", abv: "40–72%",
  name: ["Абсент і анісові", "Absinthe & anise spirits", "Absinthe et anisés"],
  base: ["Полин, аніс, фенхель", "Wormwood, anise, fennel", "Absinthe, anis, fenouil"],
  summary: [
    "Дистиляти з анісом, а в абсенті ще й з полином. Від холодної води мутніють: ефірні олії випадають білою емульсією.",
    "Spirits flavoured with anise, plus wormwood in absinthe. Cold water turns them cloudy as the oils fall out as a white emulsion.",
    "Eaux-de-vie anisées, avec de l’absinthe pour l’absinthe. L’eau froide les trouble : les huiles forment une émulsion blanche."
  ],
  history: [
    "Абсент виник у швейцарській долині Валь-де-Травер наприкінці XVIII ст.; 1805 року Pernod відкрив фабрику в Понтарльє. «Зелена фея» стала напоєм паризької богеми. Через міфи про божевілля абсент заборонили у Швейцарії (1910) і Франції (1915). На заміну з’явився пастис (Ricard, 1932). У 2000-х абсент знову дозволили.",
    "Absinthe was born in Switzerland’s Val-de-Travers in the late 18th century; in 1805 Pernod opened a factory in Pontarlier. The “green fairy” became the drink of Parisian bohemia. Myths of madness got it banned in Switzerland (1910) and France (1915). Pastis replaced it (Ricard, 1932). Absinthe was allowed again in the 2000s.",
    "L’absinthe naît dans le Val-de-Travers suisse à la fin du XVIIIe siècle ; en 1805, Pernod ouvre une usine à Pontarlier. La « fée verte » devient la boisson de la bohème parisienne. Des mythes sur la folie la font interdire en Suisse (1910) et en France (1915). Le pastis la remplace (Ricard, 1932). L’absinthe revient dans les années 2000."
  ],
  process: [
    { n: ["Мацерація", "Maceration", "Macération"], d: ["Полин, аніс і фенхель настоюють у виноградному чи нейтральному спирті.", "Wormwood, anise and fennel steep in grape or neutral spirit.", "Absinthe, anis et fenouil macèrent dans un alcool de raisin ou neutre."] },
    { n: ["Перегонка", "Distillation", "Distillation"], d: ["Перегонка дає безбарвний спирт — «la bleue».", "Distillation gives a clear spirit, “la bleue”.", "La distillation donne un alcool incolore, « la bleue »."] },
    { n: ["Колорування", "Colouring", "Coloration"], d: ["Зелений колір дають трави: ісоп, меліса, малий полин.", "Herbs such as hyssop, lemon balm and petite wormwood give the green colour.", "Hysope, mélisse et petite absinthe donnent la couleur verte."] },
    { n: ["Подача", "Serving", "Service"], d: ["Холодну воду крапають через цукор на ложці.", "Cold water drips over a sugar cube on a slotted spoon.", "On verse l’eau froide goutte à goutte sur un sucre posé sur une cuillère."] }
  ],
  types: [
    { n: ["Абсент", "Absinthe", "Absinthe"], d: ["Зелений (verte) або безбарвний (blanche), 45–72%.", "Green (verte) or clear (blanche), 45–72%.", "Verte ou blanche, 45 à 72 %."] },
    { n: ["Пастис", "Pastis", "Pastis"], d: ["Марсельський анісовий напій з лакрицею.", "Marseille’s anise drink with liquorice.", "L’anisé marseillais à la réglisse."] },
    { n: ["Узо", "Ouzo", "Ouzo"], d: ["Грецький, пити з водою й мезе.", "Greek; drunk with water and meze.", "Grec ; avec de l’eau et des mezze."] },
    { n: ["Ракі", "Rakı", "Raki"], d: ["Турецький, на виноградному спирті, «левове молоко».", "Turkish, on grape spirit; “lion’s milk”.", "Turc, à base de raisin ; « lait de lion »."] },
    { n: ["Самбука", "Sambuca", "Sambuca"], d: ["Італійський солодкий анісовий лікер.", "A sweet Italian anise liqueur.", "Liqueur anisée italienne sucrée."] }
  ],
  regions: [
    { n: ["Валь-де-Травер", "Val-de-Travers", "Val-de-Travers"], c: [6.6, 46.9], d: ["Батьківщина абсенту.", "The birthplace of absinthe.", "Le berceau de l’absinthe."] },
    { n: ["Понтарльє", "Pontarlier", "Pontarlier"], c: [6.35, 46.9], d: ["Столиця французького абсенту.", "The capital of French absinthe.", "La capitale de l’absinthe française."] },
    { n: ["Марсель", "Marseille", "Marseille"], c: [5.37, 43.3], d: ["Місто пастису.", "The city of pastis.", "La ville du pastis."] },
    { n: ["Лесбос", "Lesbos", "Lesbos"], c: [26.4, 39.1], d: ["Найвідоміші узо, зокрема з Плумарі.", "The most famous ouzos, including Plomari.", "Les ouzos les plus réputés, dont Plomari."] }
  ],
  houses: [
    { n: "Pernod", y: "1805", r: ["Понтарльє", "Pontarlier", "Pontarlier"], p: 1, d: ["Перша промислова фабрика абсенту.", "The first industrial absinthe distillery.", "La première distillerie industrielle d’absinthe."] },
    { n: "Ricard", y: "1932", r: ["Марсель", "Marseille", "Marseille"], p: 1, d: ["Справжній марсельський пастис Поля Рікара.", "Paul Ricard’s “true pastis of Marseille”.", "Le « vrai pastis de Marseille » de Paul Ricard."] },
    { n: "Ouzo Plomari", y: "1894", r: ["Лесбос", "Lesbos", "Lesbos"], p: 1, d: ["Класичне узо з острова Лесбос.", "The classic ouzo from Lesbos.", "L’ouzo classique de Lesbos."] },
    { n: "Emile Pernot", y: "1889", r: ["Понтарльє", "Pontarlier", "Pontarlier"], p: 0, d: ["Старовинні мідні куби й традиційні рецепти.", "Antique copper stills and traditional recipes.", "Alambics anciens et recettes traditionnelles."] },
    { n: "Kübler", y: "1863", r: ["Валь-де-Травер", "Val-de-Travers", "Val-de-Travers"], p: 0, d: ["Чесна швейцарська «la bleue» з батьківщини абсенту.", "Honest Swiss “la bleue” from absinthe’s birthplace.", "Une « bleue » suisse authentique, du berceau de l’absinthe."] }
  ]
},
{
  id: "grappa", cat: "spirit", glass: "flute", color: "#B7AC82", abv: "37,5–60%",
  name: ["Граппа і чача", "Grappa & pomace brandy", "Grappa et marc"],
  base: ["Виноградні вичавки", "Grape pomace", "Marc de raisin"],
  summary: [
    "Бренді з вичавок винограду (шкірки й кісточки), що лишаються після вина, а не з самого вина.",
    "Brandy made from grape pomace, the skins and seeds left after winemaking, not from the wine itself.",
    "Eau-de-vie de marc : peaux et pépins restant après le vin, et non le vin lui-même."
  ],
  history: [
    "Селяни переганяли залишки після пресування, щоб нічого не пропадало. Граппа — захищена назва Італії; у Франції це марк (marc de Bourgogne), у Грузії — чача. 1973 року родина Ноніно вперше перегнала вичавки одного сорту, Піколіт, і змінила імідж граппи з дешевої на вишукану.",
    "Farmers distilled what was left after pressing so nothing went to waste. Grappa is a protected Italian name; in France it is marc (marc de Bourgogne), in Georgia chacha. In 1973 the Nonino family first distilled pomace from a single grape, Picolit, and turned grappa from rough to refined.",
    "Les paysans distillaient les restes du pressurage pour ne rien perdre. La grappa est un nom protégé italien ; en France on parle de marc (marc de Bourgogne), en Géorgie de tchatcha. En 1973, la famille Nonino distille pour la première fois le marc d’un seul cépage, le picolit, et rend la grappa raffinée."
  ],
  process: [
    { n: ["Вичавки", "Pomace", "Marc"], d: ["Беруть свіжі, ще вологі шкірки й кісточки.", "Fresh, still-moist skins and seeds are used.", "On utilise peaux et pépins frais, encore humides."] },
    { n: ["Перегонка паром", "Steam distillation", "Distillation à la vapeur"], d: ["Твердий матеріал переганяють парою, щоб не пригорів.", "The solid mass is distilled with steam so it does not burn.", "La matière solide est distillée à la vapeur pour ne pas brûler."] },
    { n: ["Відпочинок або витримка", "Resting or ageing", "Repos ou vieillissement"], d: ["У сталі для білої граппи або в дубі для витриманої.", "In steel for white grappa or in oak for aged grappa.", "En inox pour la grappa blanche, en fût pour la vieillie."] }
  ],
  types: [
    { n: ["Giovane", "Giovane", "Giovane"], d: ["Біла, молода, ароматна.", "White, young and aromatic.", "Blanche, jeune et aromatique."] },
    { n: ["Riserva", "Riserva", "Riserva"], d: ["Щонайменше 18 місяців у дереві.", "At least 18 months in wood.", "Au moins 18 mois en fût."] },
    { n: ["Сортова", "Single-variety", "Monocépage"], d: ["Вичавки одного сорту: Москато, Амароне, Піколіт.", "Pomace from one grape: Moscato, Amarone, Picolit.", "Marc d’un seul cépage : moscato, amarone, picolit."] },
    { n: ["Марк", "Marc", "Marc"], d: ["Французький аналог: Бургундія, Шампань, Ельзас.", "The French counterpart: Burgundy, Champagne, Alsace.", "L’équivalent français : Bourgogne, Champagne, Alsace."] },
    { n: ["Чача", "Chacha", "Tchatcha"], d: ["Грузинська виноградна горілка, часто дуже міцна.", "Georgian grape spirit, often very strong.", "Eau-de-vie géorgienne, souvent très forte."] }
  ],
  regions: [
    { n: ["Бассано-дель-Граппа", "Bassano del Grappa", "Bassano del Grappa"], c: [11.73, 45.77], d: ["Історичне серце граппи у Венето.", "Grappa’s historic heart in the Veneto.", "Le cœur historique de la grappa, en Vénétie."] },
    { n: ["Фріулі", "Friuli", "Frioul"], c: [13.2, 46.0], d: ["Сортові граппи родини Ноніно.", "Single-variety grappas of the Nonino family.", "Grappas monocépage de la famille Nonino."] },
    { n: ["Грузія", "Georgia", "Géorgie"], c: [44.8, 41.7], d: ["Батьківщина чачі.", "The home of chacha.", "La patrie de la tchatcha."] }
  ],
  houses: [
    { n: "Nonino", y: "1897", r: ["Фріулі", "Friuli", "Frioul"], p: 1, d: ["Першими зробили сортову граппу (1973).", "Made the first single-variety grappa (1973).", "Premiers à créer une grappa monocépage (1973)."] },
    { n: "Nardini", y: "1779", r: ["Бассано", "Bassano", "Bassano"], p: 1, d: ["Найстаріша граппова винокурня Італії.", "Italy’s oldest grappa distillery.", "La plus ancienne distillerie de grappa d’Italie."] },
    { n: "Poli", y: "1898", r: ["Скьявон", "Schiavon", "Schiavon"], p: 1, d: ["Сімейна винокурня з Музеєм граппи.", "A family distillery with a Grappa Museum.", "Distillerie familiale avec un musée de la grappa."] },
    { n: "Capovilla", y: "", r: ["Бассано", "Bassano", "Bassano"], p: 0, d: ["Ремісничі партії граппи й фруктових спиртів.", "Small craft batches of grappa and fruit spirits.", "Petits lots artisanaux de grappa et d’eaux-de-vie de fruits."] },
    { n: "Marolo", y: "1977", r: ["П’ємонт", "Piedmont", "Piémont"], p: 0, d: ["Граппа з вичавок Бароло й Москато.", "Grappa from Barolo and Moscato pomace.", "Grappa de marc de barolo et de moscato."] }
  ]
},
{
  id: "pisco", cat: "spirit", glass: "shot", color: "#C8B25E", abv: "30–48%",
  name: ["Піско", "Pisco", "Pisco"],
  base: ["Виноград: Кебранта, Італія, Торонтель", "Grapes: Quebranta, Italia, Torontel", "Raisin : quebranta, italia, torontel"],
  summary: [
    "Виноградний бренді Перу та Чилі. Перуанське піско не витримують у дереві й не розводять водою.",
    "Grape brandy from Peru and Chile. Peruvian pisco is never aged in wood or diluted with water.",
    "Eau-de-vie de raisin du Pérou et du Chili. Le pisco péruvien ne voit ni bois ni eau."
  ],
  history: [
    "Іспанці привезли лозу до Перу в XVI ст., а бренді вивозили через порт Піско. Перу й Чилі досі сперечаються, чия це назва. Коктейль Pisco Sour з’явився в Лімі в 1920-х роках.",
    "The Spanish brought vines to Peru in the 16th century, and the brandy was shipped through the port of Pisco. Peru and Chile still argue over the name. The Pisco Sour cocktail appeared in Lima in the 1920s.",
    "Les Espagnols apportent la vigne au Pérou au XVIe siècle, et l’eau-de-vie part par le port de Pisco. Le Pérou et le Chili se disputent toujours le nom. Le pisco sour naît à Lima dans les années 1920."
  ],
  process: [
    { n: ["Бродіння", "Fermentation", "Fermentation"], d: ["Сусло з ароматних сортів бродить кілька тижнів.", "Must from aromatic grapes ferments for a few weeks.", "Le moût de cépages aromatiques fermente quelques semaines."] },
    { n: ["Одна перегонка", "Single distillation", "Distillation unique"], d: ["У Перу одразу до міцності розливу, без додавання води.", "In Peru straight to bottling strength, with no water added.", "Au Pérou, directement au degré final, sans eau."] },
    { n: ["Відпочинок", "Resting", "Repos"], d: ["Щонайменше 3 місяці в нейтральних ємностях.", "At least 3 months in neutral vessels.", "Au moins 3 mois en cuves neutres."] }
  ],
  types: [
    { n: ["Puro", "Puro", "Puro"], d: ["Один сорт, найчастіше Кебранта.", "One grape, most often Quebranta.", "Un seul cépage, souvent quebranta."] },
    { n: ["Acholado", "Acholado", "Acholado"], d: ["Купаж кількох сортів.", "A blend of several grapes.", "Assemblage de plusieurs cépages."] },
    { n: ["Mosto Verde", "Mosto Verde", "Mosto verde"], d: ["Перегонка недобродженого сусла: шовкова текстура.", "Distilled before fermentation ends: a silky texture.", "Distillé avant la fin de la fermentation : texture soyeuse."] },
    { n: ["Чилійське піско", "Chilean pisco", "Pisco chilien"], d: ["Можна дуб і розведення водою.", "Oak ageing and dilution are allowed.", "Le fût et l’ajout d’eau sont permis."] }
  ],
  regions: [
    { n: ["Іка (Перу)", "Ica (Peru)", "Ica (Pérou)"], c: [-75.73, -14.07], d: ["Пустельні оази, серце перуанського піско.", "Desert oases, the heart of Peruvian pisco.", "Oasis du désert, cœur du pisco péruvien."] },
    { n: ["Піско (Перу)", "Pisco (Peru)", "Pisco (Pérou)"], c: [-76.2, -13.71], d: ["Порт, що дав назву напою.", "The port that named the drink.", "Le port qui a donné son nom."] },
    { n: ["Долина Ельки (Чилі)", "Elqui Valley (Chile)", "Vallée d’Elqui (Chili)"], c: [-70.8, -30.0], d: ["Серце чилійського піско.", "The heart of Chilean pisco.", "Le cœur du pisco chilien."] }
  ],
  houses: [
    { n: "Capel", y: "1938", r: ["Чилі", "Chile", "Chili"], p: 1, d: ["Найбільший кооператив чилійського піско.", "The largest Chilean pisco cooperative.", "La plus grande coopérative de pisco chilien."] },
    { n: "BarSol", y: "", r: ["Іка", "Ica", "Ica"], p: 1, d: ["Популярне перуанське піско для коктейлів.", "A popular Peruvian pisco for cocktails.", "Un pisco péruvien populaire pour les cocktails."] },
    { n: "Pisco Portón", y: "", r: ["Іка", "Ica", "Ica"], p: 0, d: ["Робиться на Асьєнда-Ла-Каравед, одній з найстаріших винокурень Америки (1684).", "Made at Hacienda La Caravedo, one of the oldest distilleries in the Americas (1684).", "Produit à l’Hacienda La Caravedo, l’une des plus anciennes distilleries des Amériques (1684)."] }
  ]
},
{
  id: "fruitbrandy", cat: "spirit", glass: "shot", color: "#5E4588", abv: "40–50%",
  name: ["Фруктові бренді", "Fruit brandies", "Eaux-de-vie de fruits"],
  base: ["Слива, вишня, груша, абрикос", "Plum, cherry, pear, apricot", "Prune, cerise, poire, abricot"],
  summary: [
    "Дистиляти зі зброджених фруктів. Зазвичай безбарвні, щоб зберегти чистий аромат плоду.",
    "Spirits from fermented fruit, usually clear to keep the pure aroma of the fruit.",
    "Eaux-de-vie de fruits fermentés, souvent incolores pour garder l’arôme pur du fruit."
  ],
  history: [
    "Сливовицю 2022 року внесли до списку нематеріальної спадщини ЮНЕСКО як сербську традицію. Угорська палінка захищена ЄС з 2004 року: лише з угорських фруктів. Кірш зі Шварцвальду — частина торта «Шварцвальд». На Закарпатті та Буковині здавна гонять сливовицю й палінку.",
    "In 2022 UNESCO listed slivovitz as Serbian intangible heritage. Hungarian pálinka has EU protection since 2004 and must use Hungarian fruit. Black Forest kirsch goes into Black Forest cake. In Ukraine’s Zakarpattia and Bukovyna, slivovitz and palinka have long been home-distilled.",
    "En 2022, l’UNESCO inscrit la slivovitz au patrimoine immatériel serbe. La pálinka hongroise est protégée par l’UE depuis 2004 et ne vient que de fruits hongrois. Le kirsch de Forêt-Noire parfume la forêt-noire. En Transcarpatie et en Bucovine, on distille depuis longtemps slivovitz et palinka."
  ],
  process: [
    { n: ["Фрукти", "Fruit", "Fruits"], d: ["Лише дуже стиглі фрукти; на літр може піти понад 10 кг.", "Only very ripe fruit; a litre can take over 10 kg.", "Uniquement des fruits très mûrs ; plus de 10 kg pour un litre."] },
    { n: ["Бродіння", "Fermentation", "Fermentation"], d: ["Фрукти бродять з кісточками чи без них.", "The fruit ferments with or without its stones.", "Les fruits fermentent avec ou sans noyaux."] },
    { n: ["Перегонка", "Distillation", "Distillation"], d: ["Зазвичай подвійна, у мідних кубах.", "Usually twice, in copper stills.", "Généralement deux fois, en alambic de cuivre."] },
    { n: ["Відпочинок", "Resting", "Repos"], d: ["У скляних бутлях або в шовковичних і дубових бочках.", "In glass demijohns or mulberry and oak casks.", "En dames-jeannes ou en fûts de mûrier et de chêne."] }
  ],
  types: [
    { n: ["Сливовиця", "Slivovitz", "Slivovitz"], d: ["Слива: Сербія, Чехія, Закарпаття.", "Plum: Serbia, Czechia, Zakarpattia.", "Prune : Serbie, Tchéquie, Transcarpatie."] },
    { n: ["Палінка", "Pálinka", "Pálinka"], d: ["Угорщина: абрикос, слива, груша, айва.", "Hungary: apricot, plum, pear, quince.", "Hongrie : abricot, prune, poire, coing."] },
    { n: ["Кірш", "Kirsch", "Kirsch"], d: ["Вишня, Шварцвальд і Ельзас.", "Cherry, Black Forest and Alsace.", "Cerise, Forêt-Noire et Alsace."] },
    { n: ["Poire Williams", "Poire Williams", "Poire williams"], d: ["Груша, іноді ціла в пляшці.", "Pear, sometimes a whole one in the bottle.", "Poire, parfois entière dans la bouteille."] }
  ],
  regions: [
    { n: ["Шумадія, Сербія", "Šumadija, Serbia", "Šumadija, Serbie"], c: [20.9, 44.0], d: ["Сливові сади і сливовиця.", "Plum orchards and slivovitz.", "Vergers de pruniers et slivovitz."] },
    { n: ["Кечкемет, Угорщина", "Kecskemét, Hungary", "Kecskemét, Hongrie"], c: [19.69, 46.9], d: ["Абрикосова палінка.", "Apricot pálinka.", "Pálinka d’abricot."] },
    { n: ["Шварцвальд", "Black Forest", "Forêt-Noire"], c: [7.95, 47.95], d: ["Кірш і грушеві спирти.", "Kirsch and pear spirits.", "Kirsch et eaux-de-vie de poire."] },
    { n: ["Закарпаття", "Zakarpattia", "Transcarpatie"], c: [22.3, 48.62], d: ["Українська сливовиця й палінка.", "Ukrainian slivovitz and palinka.", "Slivovitz et palinka ukrainiennes."] }
  ],
  houses: [
    { n: "Zwack", y: "1840", r: ["Угорщина", "Hungary", "Hongrie"], p: 1, d: ["Палінки й трав’яний Unicum.", "Pálinkas and the herbal Unicum.", "Pálinkas et l’amer Unicum."] },
    { n: "Schladerer", y: "1844", r: ["Шварцвальд", "Black Forest", "Forêt-Noire"], p: 1, d: ["Класичні кірш і Williams.", "Classic kirsch and Williams pear.", "Kirsch et williams classiques."] },
    { n: "Metté", y: "", r: ["Ельзас", "Alsace", "Alsace"], p: 0, d: ["Понад 90 фруктових і трав’яних спиртів.", "More than 90 fruit and herb spirits.", "Plus de 90 eaux-de-vie de fruits et de plantes."] },
    { n: "Reisetbauer", y: "", r: ["Австрія", "Austria", "Autriche"], p: 0, d: ["Австрійський майстер фруктових бренді світового рівня.", "A world-class Austrian fruit-brandy maker.", "Un maître autrichien des eaux-de-vie de fruits."] }
  ]
},
{
  id: "cachaca", cat: "spirit", glass: "tumbler", color: "#BFA75C", abv: "38–48%",
  name: ["Кашаса", "Cachaça", "Cachaça"],
  base: ["Свіжий сік цукрової тростини", "Fresh sugarcane juice", "Jus de canne frais"],
  summary: [
    "Бразильський дистилят зі свіжого соку цукрової тростини. Основа кайпіріньї.",
    "Brazil’s spirit distilled from fresh sugarcane juice. The base of the caipirinha.",
    "L’eau-de-vie brésilienne de jus de canne frais. La base de la caïpirinha."
  ],
  history: [
    "Кашасу гнали на цукрових плантаціях Бразилії з XVI ст., тож це один з найстаріших дистилятів Америки. Португальська корона намагалася її забороняти, щоб захистити продаж своїх вин. Назву «кашаса» Бразилія закріпила законом 2001 року.",
    "Cachaça has been distilled on Brazilian sugar plantations since the 16th century, making it one of the oldest spirits in the Americas. The Portuguese crown tried to ban it to protect sales of its own wine. Brazil fixed the name cachaça in law in 2001.",
    "La cachaça est distillée dans les plantations brésiliennes depuis le XVIe siècle : l’une des plus anciennes eaux-de-vie d’Amérique. La couronne portugaise tenta de l’interdire pour protéger ses vins. Le Brésil a protégé le nom en 2001."
  ],
  process: [
    { n: ["Сік", "Juice", "Jus"], d: ["Тростину пресують одразу після зрізання.", "Cane is pressed right after cutting.", "La canne est pressée juste après la coupe."] },
    { n: ["Бродіння", "Fermentation", "Fermentation"], d: ["Лише 24–36 годин.", "Only 24–36 hours.", "Seulement 24 à 36 heures."] },
    { n: ["Перегонка", "Distillation", "Distillation"], d: ["Ремісничу — у мідних кубах, промислову — у колонах.", "Craft cachaça in copper pot stills, industrial in columns.", "L’artisanale en alambic de cuivre, l’industrielle en colonne."] },
    { n: ["Витримка", "Ageing", "Vieillissement"], d: ["У дубі або в бразильських деревах: амбурана, бальзам.", "In oak or Brazilian woods such as amburana and balsam.", "En chêne ou en bois brésiliens : amburana, baume."] }
  ],
  types: [
    { n: ["Prata / Branca", "Prata / Branca", "Prata / branca"], d: ["Без витримки, для коктейлів.", "Unaged, for cocktails.", "Non vieillie, pour les cocktails."] },
    { n: ["Ouro / Amarela", "Ouro / Amarela", "Ouro / amarela"], d: ["Витримана в дереві.", "Aged in wood.", "Vieillie en bois."] },
    { n: ["Premium", "Premium", "Premium"], d: ["Щонайменше 1 рік у бочці.", "At least 1 year in cask.", "Au moins 1 an en fût."] },
    { n: ["Extra Premium", "Extra Premium", "Extra premium"], d: ["Щонайменше 3 роки.", "At least 3 years.", "Au moins 3 ans."] }
  ],
  regions: [
    { n: ["Салінас, Мінас-Жерайс", "Salinas, Minas Gerais", "Salinas, Minas Gerais"], c: [-42.17, -16.17], d: ["Столиця ремісничої кашаси.", "The capital of craft cachaça.", "La capitale de la cachaça artisanale."] },
    { n: ["Параті", "Paraty", "Paraty"], c: [-44.71, -23.22], d: ["Колоніальне місто з давніми винокурнями.", "A colonial town with old distilleries.", "Ville coloniale aux anciennes distilleries."] },
    { n: ["Сан-Паулу", "São Paulo", "São Paulo"], c: [-46.63, -23.55], d: ["Центр промислової кашаси.", "The centre of industrial cachaça.", "Le centre de la cachaça industrielle."] }
  ],
  houses: [
    { n: "Cachaça 51", y: "", r: ["Сан-Паулу", "São Paulo", "São Paulo"], p: 1, d: ["Найпродаваніша кашаса Бразилії.", "Brazil’s best-selling cachaça.", "La cachaça la plus vendue au Brésil."] },
    { n: "Ypióca", y: "1846", r: ["Сеара", "Ceará", "Ceará"], p: 1, d: ["Одна з найстаріших марок кашаси.", "One of the oldest cachaça brands.", "L’une des plus anciennes marques de cachaça."] },
    { n: "Avuá", y: "2013", r: ["Ріо-де-Жанейро", "Rio de Janeiro", "Rio de Janeiro"], p: 0, d: ["Витримка в рідкісних бразильських деревах.", "Aged in rare Brazilian woods.", "Vieillie dans des bois brésiliens rares."] },
    { n: "Novo Fogo", y: "", r: ["Парана", "Paraná", "Paraná"], p: 0, d: ["Органічна кашаса з атлантичного лісу.", "Organic cachaça from the Atlantic forest.", "Cachaça bio de la forêt atlantique."] }
  ]
},
{
  id: "baijiu", cat: "spirit", glass: "shot", color: "#A8904F", abv: "40–60%",
  name: ["Байцзю", "Baijiu", "Baijiu"],
  base: ["Сорго, рис, пшениця", "Sorghum, rice, wheat", "Sorgho, riz, blé"],
  summary: [
    "Найбільш вживаний дистилят світу. Китайський напій із сорго, що бродить у твердому стані, а не в рідині.",
    "The world’s most consumed spirit: Chinese, made mostly from sorghum that ferments as a solid rather than a liquid.",
    "L’eau-de-vie la plus bue au monde : chinoise, surtout de sorgho fermenté à l’état solide."
  ],
  history: [
    "Перегонка в Китаї відома щонайменше з часів династії Юань (XIII–XIV ст.). Маотай подавали на банкеті Ніксона й Чжоу Еньлая 1972 року. Kweichow Moutai — одна з найдорожчих алкогольних компаній світу.",
    "Distilling in China dates back at least to the Yuan dynasty (13th–14th centuries). Moutai was served at the 1972 banquet for Nixon and Zhou Enlai. Kweichow Moutai is one of the world’s most valuable drinks companies.",
    "La distillation en Chine remonte au moins à la dynastie Yuan (XIIIe–XIVe siècles). Le Moutai fut servi au banquet Nixon–Zhou Enlai en 1972. Kweichow Moutai est l’une des entreprises d’alcool les plus valorisées au monde."
  ],
  process: [
    { n: ["Цю (закваска)", "Qu (starter)", "Qu (ferment)"], d: ["Цеглини зерна з пліснявою й дріжджами.", "Bricks of grain carrying mould and yeast.", "Des briques de céréales porteuses de moisissures et levures."] },
    { n: ["Тверде бродіння", "Solid-state fermentation", "Fermentation solide"], d: ["Зерно бродить у земляних ямах або глиняних глеках тижнями.", "Grain ferments in earthen pits or clay jars for weeks.", "Le grain fermente des semaines dans des fosses en terre ou des jarres."] },
    { n: ["Перегонка", "Distillation", "Distillation"], d: ["Твердою масою пропускають пару; цикл повторюють кілька разів.", "Steam is passed through the solid mash; the cycle repeats several times.", "La vapeur traverse la masse solide ; le cycle est répété plusieurs fois."] },
    { n: ["Витримка", "Ageing", "Vieillissement"], d: ["Роками в глиняних глеках.", "For years in clay jars.", "Des années en jarres de terre."] }
  ],
  types: [
    { n: ["Соусовий аромат", "Sauce aroma", "Arôme sauce"], d: ["Цзянсян: умамі, соєвий соус, гриби — Маотай.", "Jiangxiang: umami, soy sauce, mushroom; Moutai.", "Jiangxiang : umami, sauce soja, champignon ; Moutai."] },
    { n: ["Міцний аромат", "Strong aroma", "Arôme fort"], d: ["Нунсян: ананас, тропічні фрукти — Wuliangye.", "Nongxiang: pineapple and tropical fruit; Wuliangye.", "Nongxiang : ananas, fruits tropicaux ; Wuliangye."] },
    { n: ["Легкий аромат", "Light aroma", "Arôme léger"], d: ["Цінсян: чистий, квітковий — Fenjiu.", "Qingxiang: clean and floral; Fenjiu.", "Qingxiang : net et floral ; Fenjiu."] },
    { n: ["Рисовий аромат", "Rice aroma", "Arôme riz"], d: ["Місян: м’який, з рису, Гуйлінь.", "Mixiang: soft, rice-based, from Guilin.", "Mixiang : doux, de riz, de Guilin."] }
  ],
  regions: [
    { n: ["Маотай, Гуйчжоу", "Maotai, Guizhou", "Maotai, Guizhou"], c: [106.38, 27.86], d: ["Річка Чішуй і соусовий аромат.", "The Chishui river and sauce aroma.", "La rivière Chishui et l’arôme sauce."] },
    { n: ["Сичуань (Ібінь, Лучжоу)", "Sichuan (Yibin, Luzhou)", "Sichuan (Yibin, Luzhou)"], c: [104.64, 28.77], d: ["Міцний аромат і давні бродильні ями.", "Strong aroma and ancient fermentation pits.", "Arôme fort et fosses de fermentation anciennes."] },
    { n: ["Фен’ян, Шаньсі", "Fenyang, Shanxi", "Fenyang, Shanxi"], c: [111.78, 37.27], d: ["Легкий аромат Fenjiu.", "Fenjiu’s light aroma.", "L’arôme léger du Fenjiu."] }
  ],
  houses: [
    { n: "Kweichow Moutai", y: "", r: ["Гуйчжоу", "Guizhou", "Guizhou"], p: 1, d: ["Державний напій Китаю для банкетів.", "China’s state banquet spirit.", "L’alcool des banquets d’État chinois."] },
    { n: "Wuliangye", y: "", r: ["Сичуань", "Sichuan", "Sichuan"], p: 1, d: ["П’ять зерен: сорго, рис, клейкий рис, пшениця, кукурудза.", "Five grains: sorghum, rice, glutinous rice, wheat and corn.", "Cinq céréales : sorgho, riz, riz gluant, blé, maïs."] },
    { n: "Luzhou Laojiao", y: "1573", r: ["Сичуань", "Sichuan", "Sichuan"], p: 1, d: ["Бродильні ями, що працюють з 1573 року.", "Fermentation pits in use since 1573.", "Des fosses de fermentation en service depuis 1573."] },
    { n: "Fenjiu", y: "", r: ["Шаньсі", "Shanxi", "Shanxi"], p: 1, d: ["Класика легкого аромату.", "The classic of light aroma.", "Le classique de l’arôme léger."] },
    { n: "Ming River", y: "2019", r: ["Сичуань", "Sichuan", "Sichuan"], p: 0, d: ["Байцзю, створений для західних коктейлів.", "A baijiu made for Western cocktails.", "Un baijiu pensé pour les cocktails occidentaux."] }
  ]
},
{
  id: "soju", cat: "spirit", glass: "shot", color: "#84A88E", abv: "16–45%",
  name: ["Соджу та сьотю", "Soju & shochu", "Soju et shōchū"],
  base: ["Рис, ячмінь, батат, тапіока", "Rice, barley, sweet potato, tapioca", "Riz, orge, patate douce, tapioca"],
  summary: [
    "Східноазійські дистиляти: корейський соджу (часто легкий, 16–20%) і японський сьотю з батату, ячменю чи рису.",
    "East Asian spirits: Korean soju (often light, 16–20%) and Japanese shochu from sweet potato, barley or rice.",
    "Eaux-de-vie d’Asie de l’Est : le soju coréen (souvent léger, 16–20 %) et le shōchū japonais de patate douce, d’orge ou de riz."
  ],
  history: [
    "Монголи принесли перегонку до Кореї в XIII ст.; місто Андон зберегло традиційний міцний соджу. У 1965–1999 роках у Кореї заборонили гнати соджу з рису через його нестачу, і з’явився легкий розбавлений соджу. Jinro — найпродаваніша алкогольна марка світу. Батат-сьотю — гордість префектури Кагосіма.",
    "The Mongols brought distilling to Korea in the 13th century; the city of Andong kept traditional strong soju alive. From 1965 to 1999 Korea banned making soju from rice because of shortages, and light diluted soju took over. Jinro is the world’s best-selling spirits brand. Sweet-potato shochu is the pride of Kagoshima.",
    "Les Mongols apportent la distillation en Corée au XIIIe siècle ; la ville d’Andong conserve le soju traditionnel. De 1965 à 1999, la Corée interdit le soju de riz faute de riz, et le soju léger dilué s’impose. Jinro est la marque d’alcool la plus vendue au monde. Le shōchū de patate douce fait la fierté de Kagoshima."
  ],
  process: [
    { n: ["Сировина", "Raw material", "Matière première"], d: ["Рис, ячмінь, батат, гречка або тапіока.", "Rice, barley, sweet potato, buckwheat or tapioca.", "Riz, orge, patate douce, sarrasin ou tapioca."] },
    { n: ["Кодзі й бродіння", "Koji and fermentation", "Koji et fermentation"], d: ["Як у саке, крохмаль перетворює кодзі.", "As in sake, koji converts the starch.", "Comme pour le saké, le koji transforme l’amidon."] },
    { n: ["Перегонка", "Distillation", "Distillation"], d: ["Одна перегонка для справжнього сьотю (honkaku), ректифікація — для масового соджу.", "A single distillation for authentic honkaku shochu; rectification for mass-market soju.", "Une seule distillation pour le shōchū honkaku ; rectification pour le soju de masse."] }
  ],
  types: [
    { n: ["Розбавлений соджу", "Diluted soju", "Soju dilué"], d: ["16–20%, зелені пляшки, часто з фруктовими смаками.", "16–20%, green bottles, often fruit-flavoured.", "16–20 %, bouteilles vertes, souvent fruité."] },
    { n: ["Традиційний соджу", "Traditional soju", "Soju traditionnel"], d: ["Андонський, з рису, близько 45%.", "From Andong, rice-based, around 45%.", "D’Andong, de riz, environ 45 %."] },
    { n: ["Імо-сьотю", "Imo shochu", "Imo shōchū"], d: ["З батату: землистий, солодкуватий.", "From sweet potato: earthy and sweetish.", "De patate douce : terreux et doux."] },
    { n: ["Мугі-сьотю", "Mugi shochu", "Mugi shōchū"], d: ["З ячменю: легкий, злаковий.", "From barley: light and grainy.", "D’orge : léger, céréalier."] },
    { n: ["Аваморі", "Awamori", "Awamori"], d: ["Окінава: тайський рис і чорне кодзі.", "Okinawa: Thai rice and black koji.", "Okinawa : riz thaï et koji noir."] }
  ],
  regions: [
    { n: ["Сеул", "Seoul", "Séoul"], c: [126.98, 37.57], d: ["Батьківщина Jinro.", "Home of Jinro.", "Le berceau de Jinro."] },
    { n: ["Андон", "Andong", "Andong"], c: [128.73, 36.57], d: ["Традиційний міцний соджу.", "Traditional strong soju.", "Le soju fort traditionnel."] },
    { n: ["Кагосіма", "Kagoshima", "Kagoshima"], c: [130.56, 31.6], d: ["Батат-сьотю.", "Sweet-potato shochu.", "Shōchū de patate douce."] },
    { n: ["Окінава", "Okinawa", "Okinawa"], c: [127.68, 26.21], d: ["Аваморі.", "Awamori.", "Awamori."] }
  ],
  houses: [
    { n: "Jinro", y: "1924", r: ["Сеул", "Seoul", "Séoul"], p: 1, d: ["Найпродаваніша алкогольна марка світу.", "The world’s best-selling spirits brand.", "La marque d’alcool la plus vendue au monde."] },
    { n: "Chum Churum", y: "2006", r: ["Корея", "Korea", "Corée"], p: 1, d: ["М’який соджу на лужній воді.", "A smooth soju made with alkaline water.", "Soju doux à l’eau alcaline."] },
    { n: "Iichiko", y: "1979", r: ["Оїта", "Ōita", "Ōita"], p: 1, d: ["Найвідоміший ячмінний сьотю.", "The best-known barley shochu.", "Le shōchū d’orge le plus connu."] },
    { n: "Hwayo", y: "2005", r: ["Корея", "Korea", "Corée"], p: 0, d: ["Преміальний соджу з корейського рису, кубова перегонка.", "Premium soju from Korean rice, pot-distilled.", "Soju premium de riz coréen, distillé en alambic."] },
    { n: "Andong Soju (Jo Ok-hwa)", y: "", r: ["Андон", "Andong", "Andong"], p: 0, d: ["Родинний рецепт традиційного 45% соджу.", "A family recipe for traditional 45% soju.", "Une recette familiale de soju traditionnel à 45 %."] }
  ]
},
{
  id: "cider", cat: "brew", glass: "tumbler", color: "#D99A2E", abv: "2–8%",
  name: ["Сидр і пуаре", "Cider & perry", "Cidre et poiré"],
  base: ["Яблука, груші", "Apples, pears", "Pommes, poires"],
  summary: [
    "Зброджений яблучний (сидр) або грушевий (пуаре) сік. Від сухого до солодкого, часто ігристий.",
    "Fermented apple juice (cider) or pear juice (perry). Dry to sweet, often sparkling.",
    "Jus de pomme (cidre) ou de poire (poiré) fermenté. Du sec au doux, souvent pétillant."
  ],
  history: [
    "Сидр знали ще кельти й римляни. У Нормандії та Бретані він із середньовіччя був щоденним напоєм, а в Англії частину зарплати робітникам платили сидром аж до 1887 року. В іспанській Астурії сидр наливають з висоти, щоб він «прокинувся».",
    "Celts and Romans already knew cider. In Normandy and Brittany it was an everyday drink from the Middle Ages, and in England farm workers were partly paid in cider until 1887. In Spain’s Asturias cider is poured from a height to wake it up.",
    "Celtes et Romains connaissaient déjà le cidre. En Normandie et en Bretagne, c’est une boisson quotidienne dès le Moyen Âge ; en Angleterre, les ouvriers agricoles étaient en partie payés en cidre jusqu’en 1887. Dans les Asturies, on le verse de haut pour le réveiller."
  ],
  process: [
    { n: ["Яблука", "Apples", "Pommes"], d: ["Сидрові сорти: солодкі, гіркі, кислі й гірко-солодкі.", "Cider varieties: sweet, sharp, bitter and bittersweet.", "Variétés à cidre : douces, acidulées, amères et douces-amères."] },
    { n: ["Пресування", "Pressing", "Pressurage"], d: ["Подрібнені яблука пресують, сік стікає в чани.", "Milled apples are pressed and the juice runs into vats.", "Les pommes broyées sont pressées, le jus coule en cuve."] },
    { n: ["Бродіння", "Fermentation", "Fermentation"], d: ["Природне на диких дріжджах або на культурних, тижні чи місяці.", "Wild or cultured yeast, over weeks or months.", "Levures indigènes ou sélectionnées, des semaines ou des mois."] },
    { n: ["Бульбашки", "Sparkle", "Prise de mousse"], d: ["Друге бродіння в пляшці або газування.", "A second fermentation in bottle, or carbonation.", "Seconde fermentation en bouteille ou gazéification."] }
  ],
  types: [
    { n: ["Cidre brut / doux", "Cidre brut / doux", "Cidre brut / doux"], d: ["Французький: сухий (brut) чи солодкий (doux), часто з низьким спиртом.", "French: dry (brut) or sweet (doux), often low in alcohol.", "Français : brut ou doux, souvent peu alcoolisé."] },
    { n: ["Англійський сухий", "English dry", "Anglais sec"], d: ["Сомерсет і Герефордшир: танінний, фермерський.", "Somerset and Herefordshire: tannic, farmhouse.", "Somerset et Herefordshire : tannique, fermier."] },
    { n: ["Sidra natural", "Sidra natural", "Sidra natural"], d: ["Астурія: без газу, кислий.", "Asturias: still and tart.", "Asturies : tranquille et acidulé."] },
    { n: ["Пуаре", "Perry", "Poiré"], d: ["З груш: делікатний, квітковий.", "From pears: delicate and floral.", "De poires : délicat et floral."] },
    { n: ["Крижаний сидр", "Ice cider", "Cidre de glace"], d: ["Квебек: з морожених яблук, солодкий.", "Québec: from frozen apples, sweet.", "Québec : de pommes gelées, liquoreux."] }
  ],
  regions: [
    { n: ["Бретань", "Brittany", "Bretagne"], c: [-3.0, 48.1], d: ["Сидр до млинців.", "Cider with crêpes.", "Le cidre des crêpes."] },
    { n: ["Нормандія", "Normandy", "Normandie"], c: [0.0, 49.0], d: ["Сидр, пуаре й кальвадос.", "Cider, perry and Calvados.", "Cidre, poiré et calvados."] },
    { n: ["Сомерсет", "Somerset", "Somerset"], c: [-2.9, 51.1], d: ["Англійський фермерський сидр.", "English farmhouse cider.", "Le cidre fermier anglais."] },
    { n: ["Астурія", "Asturias", "Asturies"], c: [-5.85, 43.36], d: ["Сидр, налитий з висоти.", "Cider poured from a height.", "Le cidre versé de haut."] },
    { n: ["Квебек", "Québec", "Québec"], c: [-73.0, 45.3], d: ["Крижаний сидр.", "Ice cider.", "Le cidre de glace."] }
  ],
  houses: [
    { n: "Aspall", y: "1728", r: ["Саффолк", "Suffolk", "Suffolk"], p: 1, d: ["Одна з найстаріших сидрових ферм Англії.", "One of England’s oldest cider farms.", "L’une des plus anciennes cidreries d’Angleterre."] },
    { n: "Westons", y: "1880", r: ["Герефордшир", "Herefordshire", "Herefordshire"], p: 1, d: ["Сімейна сидроварня, класичні англійські сидри.", "A family cider mill making classic English ciders.", "Cidrerie familiale de cidres anglais classiques."] },
    { n: "Strongbow", y: "1960", r: ["Англія", "England", "Angleterre"], p: 1, d: ["Найпродаваніший сидр світу.", "The world’s best-selling cider.", "Le cidre le plus vendu au monde."] },
    { n: "Eric Bordelet", y: "", r: ["Домфронте", "Domfrontais", "Domfrontais"], p: 0, d: ["Колишній сомельє, біодинамічні сидри й пуаре з дуже старих дерев.", "A former sommelier making biodynamic ciders and perries from very old trees.", "Ancien sommelier : cidres et poirés en biodynamie, de très vieux arbres."] },
    { n: "Tom Oliver", y: "", r: ["Герефордшир", "Herefordshire", "Herefordshire"], p: 0, d: ["Культовий виробник пуаре й фермерських сидрів.", "A cult maker of perry and farmhouse cider.", "Un producteur culte de poiré et de cidre fermier."] }
  ]
},
{
  id: "mead", cat: "brew", glass: "cup", color: "#D39A1E", abv: "8–18%",
  name: ["Медовуха", "Mead", "Hydromel"],
  base: ["Мед, вода, дріжджі", "Honey, water, yeast", "Miel, eau, levure"],
  summary: [
    "Зброджений мед із водою. Можливо, найдавніший алкогольний напій людства.",
    "Honey fermented with water. Possibly humanity’s oldest alcoholic drink.",
    "Du miel fermenté avec de l’eau. Peut-être la plus ancienne boisson alcoolisée de l’humanité."
  ],
  history: [
    "Медові напої відомі тисячоліттями. В Україні й Русі варили «мед питний» для свят і бенкетів, про нього згадують літописи. Скандинавські саги повні меду, а в Ефіопії досі п’ють тедж. У Польщі медовуху класифікують за часткою меду: пултораки, двуйняки, труйняки й чвурняки.",
    "Honey drinks have been made for thousands of years. In Ukraine and Kyivan Rus, drinking mead was brewed for feasts and is mentioned in the chronicles. Norse sagas overflow with mead, and Ethiopia still drinks tej. Poland grades mead by its honey share: półtorak, dwójniak, trójniak and czwórniak.",
    "Les boissons au miel existent depuis des millénaires. En Ukraine et dans la Rus’ de Kyiv, on brassait l’hydromel pour les fêtes ; les chroniques en parlent. Les sagas nordiques en débordent, et l’Éthiopie boit toujours le tej. La Pologne classe l’hydromel selon la part de miel : półtorak, dwójniak, trójniak, czwórniak."
  ],
  process: [
    { n: ["Розведення меду", "Diluting honey", "Dilution du miel"], d: ["Мед змішують з водою: від 1:0,5 до 1:3.", "Honey is mixed with water, from 1:0.5 to 1:3.", "Le miel est mêlé à l’eau, de 1:0,5 à 1:3."] },
    { n: ["Смаки", "Flavouring", "Aromatisation"], d: ["За бажанням додають фрукти, спеції, хміль.", "Fruit, spices or hops can be added.", "On peut ajouter fruits, épices ou houblon."] },
    { n: ["Бродіння", "Fermentation", "Fermentation"], d: ["Від тижнів до місяців: мед бродить повільно.", "Weeks to months: honey ferments slowly.", "Des semaines à des mois : le miel fermente lentement."] },
    { n: ["Витримка", "Ageing", "Vieillissement"], d: ["Від місяців до років, іноді в дубі.", "Months to years, sometimes in oak.", "Des mois à des années, parfois en fût."] }
  ],
  types: [
    { n: ["Традиційна", "Traditional", "Traditionnel"], d: ["Лише мед, вода й дріжджі.", "Only honey, water and yeast.", "Seulement miel, eau et levure."] },
    { n: ["Меломель", "Melomel", "Mélomel"], d: ["З фруктами чи ягодами.", "With fruit or berries.", "Aux fruits ou aux baies."] },
    { n: ["Метеглін", "Metheglin", "Metheglin"], d: ["Зі спеціями й травами.", "With spices and herbs.", "Aux épices et aux herbes."] },
    { n: ["Польські класи", "Polish grades", "Classes polonaises"], d: ["Пултораки (мед : вода = 1 : 0,5), двуйняки (1 : 1), труйняки (1 : 2), чвурняки (1 : 3).", "Półtorak (honey : water 1 : 0.5), dwójniak (1 : 1), trójniak (1 : 2), czwórniak (1 : 3).", "Półtorak (miel : eau 1 : 0,5), dwójniak (1 : 1), trójniak (1 : 2), czwórniak (1 : 3)."] },
    { n: ["Тедж", "Tej", "Tej"], d: ["Ефіопська медовуха з листям гешо.", "Ethiopian honey wine flavoured with gesho leaves.", "Hydromel éthiopien aux feuilles de gesho."] }
  ],
  regions: [
    { n: ["Україна", "Ukraine", "Ukraine"], c: [31.0, 49.0], d: ["Мед питний — давня традиція свят.", "Drinking mead is an old feast tradition.", "L’hydromel est une vieille tradition des fêtes."] },
    { n: ["Польща", "Poland", "Pologne"], c: [19.94, 50.06], d: ["Захищені традиційні медовухи ЄС.", "EU-protected traditional meads.", "Hydromels traditionnels protégés par l’UE."] },
    { n: ["Швеція", "Sweden", "Suède"], c: [18.07, 59.33], d: ["Скандинавський «мьод» із саг.", "The mjöd of the Norse sagas.", "Le mjöd des sagas nordiques."] },
    { n: ["Ефіопія", "Ethiopia", "Éthiopie"], c: [38.74, 9.03], d: ["Тедж у колбах-беррелє.", "Tej served in berele flasks.", "Le tej servi en berele."] }
  ],
  houses: [
    { n: "Apis", y: "", r: ["Польща", "Poland", "Pologne"], p: 1, d: ["Один із найбільших польських медоварів.", "One of Poland’s largest mead makers.", "L’un des plus grands hydromeliers polonais."] },
    { n: "Chaucer’s", y: "", r: ["Каліфорнія", "California", "Californie"], p: 1, d: ["Найпоширеніша медовуха в США.", "The most widely sold mead in the US.", "L’hydromel le plus diffusé aux États-Unis."] },
    { n: "Moonlight Meadery", y: "2010", r: ["Нью-Гемпшир", "New Hampshire", "New Hampshire"], p: 0, d: ["Десятки сучасних смаків медовухи.", "Dozens of modern mead styles.", "Des dizaines d’hydromels modernes."] },
    { n: "Schramm’s Mead", y: "", r: ["Мічиган", "Michigan", "Michigan"], p: 0, d: ["Меломелі з рідкісних фруктів, культ серед поціновувачів.", "Melomels from rare fruit, a cult among enthusiasts.", "Mélomels de fruits rares, culte chez les amateurs."] }
  ]
}
]);
