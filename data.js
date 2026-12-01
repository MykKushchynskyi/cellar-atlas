/* Cellar Atlas — content. Every text is [uk, en, fr]. Map coordinates are [lon, lat]. */
window.DRINKS = [
{
  id: "wine", cat: "wine", glass: "wine", color: "#7A1E32", abv: "11–15%",
  name: ["Вино", "Wine", "Vin"],
  base: ["Виноград", "Grapes", "Raisin"],
  summary: [
    "Зброджений виноградний сік. Стиль визначають сорт, теруар, клімат і рука винороба.",
    "Fermented grape juice. Its style comes from grape variety, terroir, climate and the winemaker’s hand.",
    "Jus de raisin fermenté. Son style dépend du cépage, du terroir, du climat et du travail du vigneron."
  ],
  history: [
    "Найдавніші сліди виноробства знайдено в Грузії, близько 6000 р. до н. е.: вино бродило в глиняних глеках-квеврі. Греки й римляни поширили лозу Середземномор’ям, а ченці середньовічної Бургундії першими описали «клімат» — окрему ділянку з власним характером. Класифікація Бордо 1855 року досі впливає на ціни. У XIX ст. філоксера знищила більшість виноградників Європи; їх урятувало щеплення лози на американські підщепи.",
    "The oldest traces of winemaking come from Georgia, around 6000 BC, where wine fermented in clay qvevri jars. Greeks and Romans spread the vine around the Mediterranean, and monks in medieval Burgundy first described the climat, a plot with its own character. The 1855 Bordeaux Classification still shapes prices today. In the 19th century phylloxera destroyed most of Europe’s vineyards; grafting vines onto American rootstock saved them.",
    "Les plus anciennes traces de vinification viennent de Géorgie, vers 6000 av. J.-C., où le vin fermentait dans des jarres qvevri. Grecs et Romains ont diffusé la vigne autour de la Méditerranée, et les moines de la Bourgogne médiévale ont défini la notion de climat, une parcelle au caractère propre. Le classement de Bordeaux de 1855 influence encore les prix. Au XIXe siècle, le phylloxéra a détruit la plupart des vignobles européens ; le greffage sur porte-greffes américains les a sauvés."
  ],
  process: [
    { n: ["Збір", "Harvest", "Vendange"], d: ["Виноград збирають вручну або машиною, коли цукор і кислотність у балансі.", "Grapes are picked by hand or by machine when sugar and acidity are in balance.", "Le raisin est récolté à la main ou à la machine quand sucre et acidité sont équilibrés."] },
    { n: ["Пресування", "Crushing and pressing", "Foulage et pressurage"], d: ["Для білого вина сік одразу відділяють від шкірки. Червоне бродить разом зі шкіркою, яка дає колір і танін.", "For white wine the juice is separated from the skins at once. Red wine ferments with its skins, which give colour and tannin.", "Pour le blanc, le jus est séparé des peaux aussitôt. Le rouge fermente avec ses peaux, qui donnent couleur et tanins."] },
    { n: ["Бродіння", "Fermentation", "Fermentation"], d: ["Дріжджі перетворюють цукор на спирт і CO₂ за 1–4 тижні.", "Yeast turns sugar into alcohol and CO₂ over 1–4 weeks.", "Les levures transforment le sucre en alcool et en CO₂ en 1 à 4 semaines."] },
    { n: ["Витримка", "Ageing", "Élevage"], d: ["У сталі, бетоні, амфорах чи дубових бочках, від кількох місяців до років.", "In steel, concrete, amphorae or oak barrels, from a few months to several years.", "En cuve inox, béton, amphore ou fût de chêne, de quelques mois à plusieurs années."] },
    { n: ["Розлив", "Bottling", "Mise en bouteille"], d: ["Вино освітлюють, фільтрують (або ні) і розливають у пляшки.", "The wine is fined, filtered (or not) and bottled.", "Le vin est collé, filtré (ou non) puis mis en bouteille."] }
  ],
  types: [
    { n: ["Червоне", "Red", "Rouge"], d: ["Бродить зі шкіркою: Каберне Совіньйон, Піно Нуар, Санджовезе, Мальбек.", "Fermented on its skins: Cabernet Sauvignon, Pinot Noir, Sangiovese, Malbec.", "Fermenté avec les peaux : cabernet sauvignon, pinot noir, sangiovese, malbec."] },
    { n: ["Біле", "White", "Blanc"], d: ["Сік без шкірки: Шардоне, Совіньйон Блан, Рислінг.", "Juice without skins: Chardonnay, Sauvignon Blanc, Riesling.", "Jus sans les peaux : chardonnay, sauvignon blanc, riesling."] },
    { n: ["Рожеве", "Rosé", "Rosé"], d: ["Короткий контакт сусла зі шкіркою червоного винограду, кілька годин.", "A short contact with red grape skins, just a few hours.", "Un court contact avec les peaux de raisin noir, quelques heures."] },
    { n: ["Оранжеве", "Orange", "Orange"], d: ["Біле вино, яке бродить зі шкіркою, як червоне. Грузинська традиція квеврі.", "White wine fermented on its skins like a red. A Georgian qvevri tradition.", "Vin blanc fermenté avec ses peaux comme un rouge. Une tradition géorgienne du qvevri."] },
    { n: ["Солодке", "Sweet", "Liquoreux"], d: ["Сотерн і Токай роблять з винограду, ураженого благородною пліснявою.", "Sauternes and Tokaji are made from grapes touched by noble rot.", "Sauternes et Tokaji naissent de raisins atteints de pourriture noble."] }
  ],
  regions: [
    { n: ["Бордо", "Bordeaux", "Bordeaux"], c: [-0.58, 44.84], d: ["Купажі Каберне й Мерло; лівий і правий береги Жиронди.", "Cabernet and Merlot blends; the Left and Right Banks of the Gironde.", "Assemblages cabernet-merlot ; rive gauche et rive droite de la Gironde."] },
    { n: ["Бургундія", "Burgundy", "Bourgogne"], c: [4.84, 47.02], d: ["Піно Нуар і Шардоне з сотень окремих «кліматів».", "Pinot Noir and Chardonnay from hundreds of separate climats.", "Pinot noir et chardonnay issus de centaines de climats."] },
    { n: ["Тоскана", "Tuscany", "Toscane"], c: [11.25, 43.47], d: ["Санджовезе: К’янті Класіко, Брунелло ді Монтальчино.", "Sangiovese: Chianti Classico, Brunello di Montalcino.", "Sangiovese : chianti classico, brunello di montalcino."] },
    { n: ["Ріоха", "Rioja", "Rioja"], c: [-2.45, 42.47], d: ["Темпранільо з довгою витримкою в дубі.", "Tempranillo with long oak ageing.", "Tempranillo au long élevage en fût."] },
    { n: ["Напа-Веллі", "Napa Valley", "Napa Valley"], c: [-122.29, 38.5], d: ["Потужний каліфорнійський Каберне Совіньйон.", "Powerful Californian Cabernet Sauvignon.", "Cabernet sauvignon californien puissant."] },
    { n: ["Мендоса", "Mendoza", "Mendoza"], c: [-68.84, -32.89], d: ["Мальбек з виноградників на висоті до 1500 м.", "Malbec from vineyards up to 1,500 m high.", "Malbec de vignobles situés jusqu’à 1 500 m."] },
    { n: ["Кахетія", "Kakheti", "Kakhétie"], c: [45.7, 41.9], d: ["Колиска вина: квеврі та сорт Сапераві.", "The cradle of wine: qvevri and the Saperavi grape.", "Berceau du vin : qvevri et cépage saperavi."] },
    { n: ["Шабо, Одещина", "Shabo, Odesa region", "Chabo, région d’Odessa"], c: [30.38, 46.13], d: ["Причорноморські вина Бессарабії, Україна.", "Black Sea wines of Bessarabia, Ukraine.", "Vins de Bessarabie au bord de la mer Noire, Ukraine."] }
  ],
  houses: [
    { n: "Château Margaux", y: "1855", r: ["Бордо", "Bordeaux", "Bordeaux"], p: 1, d: ["Один із п’яти Перших гран крю класифікації 1855 року; славиться елегантністю.", "One of the five First Growths of the 1855 classification, known for elegance.", "L’un des cinq Premiers grands crus classés de 1855, réputé pour son élégance."] },
    { n: "Domaine de la Romanée-Conti", y: "1869", r: ["Бургундія", "Burgundy", "Bourgogne"], p: 1, d: ["Найдорожчі вина світу з крихітних гран крю Вон-Романе.", "The world’s most expensive wines, from tiny grand cru plots in Vosne-Romanée.", "Les vins les plus chers du monde, issus de minuscules grands crus de Vosne-Romanée."] },
    { n: "Marchesi Antinori", y: "1385", r: ["Тоскана", "Tuscany", "Toscane"], p: 1, d: ["Сімейна справа з 1385 року; творці «супертосканця» Тіньянелло.", "A family business since 1385 and creators of the Super Tuscan Tignanello.", "Entreprise familiale depuis 1385, créatrice du super toscan Tignanello."] },
    { n: "Penfolds", y: "1844", r: ["Австралія", "Australia", "Australie"], p: 1, d: ["Grange — ікона австралійського Шираза.", "Its Grange is the icon of Australian Shiraz.", "Son Grange est l’icône de la syrah australienne."] },
    { n: "Château Musar", y: "1930", r: ["Ліван", "Lebanon", "Liban"], p: 0, d: ["Вино з долини Бекаа, яке робили навіть під час громадянської війни; живе десятиліттями.", "Bekaa Valley wine made even through the civil war; it ages for decades.", "Vin de la Bekaa produit même pendant la guerre civile ; il vieillit des décennies."] },
    { n: "Pheasant’s Tears", y: "2007", r: ["Кахетія", "Kakheti", "Kakhétie"], p: 0, d: ["Вина в квеврі, що допомогли відродити автохтонні сорти Грузії.", "Qvevri wines that helped revive Georgia’s native grapes.", "Des vins en qvevri qui ont aidé à faire renaître les cépages géorgiens."] },
    { n: "Shabo", y: "1822", r: ["Одещина", "Odesa region", "Région d’Odessa"], p: 0, d: ["Винний центр у селі, заснованому швейцарськими колоністами 1822 року.", "A wine centre in a village founded by Swiss settlers in 1822.", "Un centre viticole dans un village fondé par des colons suisses en 1822."] },
    { n: "Beykush", y: "2010", r: ["Миколаївщина", "Mykolaiv region", "Région de Mykolaïv"], p: 0, d: ["Мала виноробня на березі лиману; відома автохтонним сортом Тельті-Курук.", "A small estate on an estuary, known for the native Telti-Kuruk grape.", "Petit domaine au bord d’un liman, connu pour le cépage autochtone telti-kourouk."] }
  ]
},
{
  id: "champagne", cat: "wine", glass: "flute", color: "#D4B964", abv: "11–12,5%",
  name: ["Шампанське та ігристі", "Champagne & sparkling", "Champagne et effervescents"],
  base: ["Шардоне, Піно Нуар, Піно Меньє", "Chardonnay, Pinot Noir, Pinot Meunier", "Chardonnay, pinot noir, pinot meunier"],
  summary: [
    "Ігристе вино з регіону Шампань: бульбашки народжуються під час другого бродіння прямо в пляшці.",
    "Sparkling wine from the Champagne region, where the bubbles are born in a second fermentation inside the bottle.",
    "Vin effervescent de Champagne, dont les bulles naissent d’une seconde fermentation en bouteille."
  ],
  history: [
    "Холодна зима Шампані часто зупиняла бродіння, і навесні вино «оживало» в пляшках. Спершу це вважали вадою. Чернець Дом Періньон (1638–1715) не винайшов ігристого, але вдосконалив купажування. Англієць Крістофер Мерет ще 1662 року описав додавання цукру для бульбашок. Вдова Кліко 1816 року придумала стіл для ремюажу, а 1818-го створила перше купажоване рожеве шампанське.",
    "Champagne’s cold winters often stopped fermentation, and in spring the wine came back to life in the bottle. At first this was seen as a fault. The monk Dom Pérignon (1638–1715) did not invent sparkling wine, but he refined blending. The Englishman Christopher Merret described adding sugar for bubbles as early as 1662. The widow Clicquot devised the riddling table in 1816 and made the first blended rosé Champagne in 1818.",
    "Les hivers froids de Champagne stoppaient souvent la fermentation, et au printemps le vin reprenait vie en bouteille. On y voyait d’abord un défaut. Le moine Dom Pérignon (1638–1715) n’a pas inventé l’effervescence, mais il a perfectionné l’assemblage. L’Anglais Christopher Merret décrivait dès 1662 l’ajout de sucre pour obtenir des bulles. La veuve Clicquot a conçu la table de remuage en 1816 et le premier rosé d’assemblage en 1818."
  ],
  process: [
    { n: ["Перше бродіння", "First fermentation", "Première fermentation"], d: ["Сухе базове вино окремо з кожного сорту та ділянки.", "A dry base wine from each grape and plot separately.", "Un vin de base sec, séparément pour chaque cépage et parcelle."] },
    { n: ["Асамбляж", "Blending", "Assemblage"], d: ["Змішують десятки вин, часто з резервних запасів, щоб тримати стиль дому.", "Dozens of wines are blended, often with reserve wines, to keep the house style.", "On assemble des dizaines de vins, souvent avec des vins de réserve, pour garder le style de la maison."] },
    { n: ["Тираж", "Tirage", "Tirage"], d: ["У пляшку додають цукор і дріжджі (liqueur de tirage) і закривають кронковою кришкою.", "Sugar and yeast (liqueur de tirage) are added and the bottle is crown-capped.", "On ajoute sucre et levures (liqueur de tirage) et on capsule la bouteille."] },
    { n: ["Друге бродіння", "Second fermentation", "Prise de mousse"], d: ["У пляшці утворюється CO₂ з тиском близько 6 атмосфер.", "CO₂ builds up in the bottle to about 6 atmospheres.", "Le CO₂ se forme en bouteille, environ 6 atmosphères."] },
    { n: ["Витримка на осаді", "Ageing on lees", "Vieillissement sur lies"], d: ["Мінімум 15 місяців для невінтажного, 36 — для вінтажного. Дає тони бріоші.", "At least 15 months for non-vintage and 36 for vintage. It brings brioche notes.", "Au moins 15 mois pour un non millésimé, 36 pour un millésimé. Notes de brioche."] },
    { n: ["Ремюаж і дегоржаж", "Riddling and disgorging", "Remuage et dégorgement"], d: ["Пляшки поступово повертають шийкою вниз, заморожують осад у шийці й видаляють його.", "Bottles are turned neck-down step by step; the sediment is frozen in the neck and removed.", "Les bouteilles passent peu à peu pointe en bas ; le dépôt est gelé dans le col puis expulsé."] },
    { n: ["Дозаж", "Dosage", "Dosage"], d: ["Доливають liqueur d’expédition, вона визначає солодкість: від Brut Nature до Doux.", "Liqueur d’expédition is added; it sets the sweetness, from Brut Nature to Doux.", "On ajoute la liqueur d’expédition, qui fixe la douceur, du brut nature au doux."] }
  ],
  types: [
    { n: ["Brut", "Brut", "Brut"], d: ["До 12 г/л цукру. Найпоширеніший стиль.", "Up to 12 g/L of sugar. The most common style.", "Jusqu’à 12 g/L de sucre. Le style le plus courant."] },
    { n: ["Extra Brut / Brut Nature", "Extra Brut / Brut Nature", "Extra brut / brut nature"], d: ["0–6 г/л: максимально сухе і чисте.", "0–6 g/L: as dry and pure as it gets.", "0 à 6 g/L : le plus sec et le plus pur."] },
    { n: ["Blanc de Blancs", "Blanc de Blancs", "Blanc de blancs"], d: ["Лише Шардоне: легке, мінеральне.", "Chardonnay only: light and mineral.", "Uniquement du chardonnay : léger et minéral."] },
    { n: ["Blanc de Noirs", "Blanc de Noirs", "Blanc de noirs"], d: ["Біле вино з червоних сортів Піно: насичене, повне.", "White wine from the red Pinot grapes: rich and full.", "Vin blanc issu des pinots noirs : riche et ample."] },
    { n: ["Rosé", "Rosé", "Rosé"], d: ["Найчастіше купаж білого вина з невеликою часткою червоного.", "Usually a blend of white wine with a little red wine.", "Le plus souvent un assemblage de blanc et d’un peu de rouge."] },
    { n: ["Інші ігристі", "Other sparkling", "Autres effervescents"], d: ["Креман і Кава — тим самим методом у пляшці; Просекко — методом Шарма в резервуарах.", "Crémant and Cava use the same bottle method; Prosecco uses the Charmat tank method.", "Crémant et cava suivent la méthode traditionnelle ; le prosecco, la méthode Charmat en cuve."] }
  ],
  regions: [
    { n: ["Монтань-де-Реймс", "Montagne de Reims", "Montagne de Reims"], c: [4.03, 49.15], d: ["Піно Нуар: сила і структура.", "Pinot Noir: power and structure.", "Pinot noir : puissance et structure."] },
    { n: ["Валле-де-ла-Марн", "Vallée de la Marne", "Vallée de la Marne"], c: [3.85, 49.07], d: ["Піно Меньє: фрукт і округлість.", "Pinot Meunier: fruit and roundness.", "Pinot meunier : fruit et rondeur."] },
    { n: ["Кот-де-Блан", "Côte des Blancs", "Côte des Blancs"], c: [4.0, 48.95], d: ["Шардоне на крейді: Ле-Мениль, Крамон, Авіз.", "Chardonnay on chalk: Le Mesnil, Cramant, Avize.", "Chardonnay sur craie : Le Mesnil, Cramant, Avize."] },
    { n: ["Кот-де-Бар", "Côte des Bar", "Côte des Bar"], c: [4.4, 48.1], d: ["Південь Шампані, ближче до Бургундії; Піно Нуар.", "The south of Champagne, near Burgundy; Pinot Noir.", "Le sud de la Champagne, proche de la Bourgogne ; pinot noir."] },
    { n: ["Вальдоббьядене (Просекко)", "Valdobbiadene (Prosecco)", "Valdobbiadene (prosecco)"], c: [12.0, 45.9], d: ["Пагорби, де роблять найкраще Просекко із сорту Глера.", "The hills of the finest Prosecco, from the Glera grape.", "Les collines du meilleur prosecco, issu du cépage glera."] },
    { n: ["Пенедес (Кава)", "Penedès (Cava)", "Penedès (cava)"], c: [1.7, 41.35], d: ["Каталонська Кава з сортів Макабео, Шарело, Парельяда.", "Catalan Cava from Macabeo, Xarel·lo and Parellada.", "Cava catalan de macabeo, xarel·lo et parellada."] }
  ],
  houses: [
    { n: "Moët & Chandon", y: "1743", r: ["Еперне", "Épernay", "Épernay"], p: 1, d: ["Найбільший дім Шампані; йому належить престиж-кюве Dom Pérignon.", "The largest Champagne house; it owns the prestige cuvée Dom Pérignon.", "La plus grande maison de Champagne, propriétaire de la cuvée Dom Pérignon."] },
    { n: "Veuve Clicquot", y: "1772", r: ["Реймс", "Reims", "Reims"], p: 1, d: ["Жовта етикетка і дім вдови, яка змінила технологію шампанського.", "The yellow label, and the house of the widow who changed how Champagne is made.", "L’étiquette jaune, et la maison de la veuve qui a changé la technique du champagne."] },
    { n: "Krug", y: "1843", r: ["Реймс", "Reims", "Reims"], p: 1, d: ["Grande Cuvée складають з понад 120 вин різних років.", "Its Grande Cuvée is blended from more than 120 wines of different years.", "Sa Grande Cuvée assemble plus de 120 vins de différentes années."] },
    { n: "Bollinger", y: "1829", r: ["Аї", "Aÿ", "Aÿ"], p: 1, d: ["Бродіння в дубових бочках і насичений стиль з перевагою Піно Нуар.", "Barrel fermentation and a rich, Pinot Noir-led style.", "Fermentation en fût et un style vineux dominé par le pinot noir."] },
    { n: "Jacquesson", y: "1798", r: ["Дізі", "Dizy", "Dizy"], p: 0, d: ["Один із найстаріших домів; кюве серії 700 будують навколо одного врожаю.", "One of the oldest houses; its 700 series cuvées are built around a single harvest.", "L’une des plus anciennes maisons ; ses cuvées 700 reposent sur une seule récolte."] },
    { n: "Pierre Péters", y: "1919", r: ["Ле-Мениль-сюр-Оже", "Le Mesnil-sur-Oger", "Le Mesnil-sur-Oger"], p: 0, d: ["Сімейний виноградар; кришталевий Blanc de Blancs з гран крю.", "A family grower making crystalline grand cru Blanc de Blancs.", "Vigneron familial, blanc de blancs grand cru cristallin."] },
    { n: "Larmandier-Bernier", y: "1971", r: ["Вертю", "Vertus", "Vertus"], p: 0, d: ["Біодинамічний виноградар, мінімальний дозаж.", "A biodynamic grower using very little dosage.", "Vigneron en biodynamie, dosage minimal."] }
  ]
},
{
  id: "cognac", cat: "spirit", glass: "snifter", color: "#B0601E", abv: "40%+",
  name: ["Коньяк", "Cognac", "Cognac"],
  base: ["Виноград Юньї Блан", "Ugni Blanc grapes", "Raisin ugni blanc"],
  summary: [
    "Виноградний бренді з Шаранти й Приморської Шаранти, двічі перегнаний у мідних кубах і витриманий у французькому дубі.",
    "Grape brandy from Charente and Charente-Maritime, double-distilled in copper pot stills and aged in French oak.",
    "Eau-de-vie de raisin de Charente et Charente-Maritime, distillée deux fois en alambic de cuivre et vieillie en chêne français."
  ],
  history: [
    "У XVI–XVII ст. голландські купці купували вина з долини Шаранти, але ті псувалися в дорозі. Вино почали переганяти — «brandewijn», «палене вино», — і з’ясували, що в дубових бочках воно стає лише кращим. Межі регіону визначено 1909 року: тільки бренді звідси має право називатися коньяком.",
    "In the 16th and 17th centuries Dutch traders bought wine from the Charente valley, but it spoiled on the voyage. They began distilling it into brandewijn, “burnt wine”, and found that it only improved in oak barrels. The region’s borders were fixed in 1909: only brandy from here may be called Cognac.",
    "Aux XVIe et XVIIe siècles, les marchands hollandais achetaient les vins de Charente, mais ils s’abîmaient en mer. On se mit à les distiller en brandewijn, « vin brûlé », et l’on découvrit qu’ils s’amélioraient en fût de chêne. Les limites de la région sont fixées en 1909 : seule l’eau-de-vie d’ici peut s’appeler cognac."
  ],
  process: [
    { n: ["Вино", "Wine", "Vin"], d: ["Кисле легке біле вино (~9%) з Юньї Блан, без сульфітів.", "A tart, light white wine (~9%) from Ugni Blanc, with no sulphites.", "Un vin blanc acide et léger (~9 %) d’ugni blanc, sans sulfites."] },
    { n: ["Перша перегонка", "First distillation", "Première chauffe"], d: ["У мідному шарантському аламбіку отримують «брує» міцністю 28–32%.", "The copper Charentais still yields the brouillis at 28–32%.", "L’alambic charentais en cuivre donne le brouillis, à 28–32 %."] },
    { n: ["Друга перегонка", "Second distillation", "Bonne chauffe"], d: ["Дає спирт ~70%; у витримку йде лише «серце». Перегонку треба завершити до 31 березня.", "It gives a ~70% spirit; only the heart goes into oak. Distilling must end by 31 March.", "Elle donne une eau-de-vie à ~70 % ; seul le cœur est conservé. La distillation s’achève avant le 31 mars."] },
    { n: ["Витримка", "Ageing", "Vieillissement"], d: ["Мінімум 2 роки в дубі з Лімузену чи Тронсе. Щороку випаровується ~2% — «частка ангелів».", "At least 2 years in Limousin or Tronçais oak. About 2% evaporates each year, the angels’ share.", "Au moins 2 ans en chêne du Limousin ou de Tronçais. Environ 2 % s’évaporent chaque année : la part des anges."] },
    { n: ["Купаж", "Blending", "Assemblage"], d: ["Майстер погребу змішує спирти різного віку та крю і доводить водою до ~40%.", "The cellar master blends spirits of different ages and crus and brings them down to ~40% with water.", "Le maître de chai assemble des eaux-de-vie d’âges et de crus différents et les réduit à ~40 %."] }
  ],
  types: [
    { n: ["VS", "VS", "VS"], d: ["Наймолодший спирт у купажі — мінімум 2 роки.", "The youngest spirit in the blend is at least 2 years old.", "L’eau-de-vie la plus jeune a au moins 2 ans."] },
    { n: ["VSOP", "VSOP", "VSOP"], d: ["Мінімум 4 роки.", "At least 4 years.", "Au moins 4 ans."] },
    { n: ["XO", "XO", "XO"], d: ["Мінімум 10 років (з 2018 року).", "At least 10 years (since 2018).", "Au moins 10 ans (depuis 2018)."] },
    { n: ["Fine Champagne", "Fine Champagne", "Fine Champagne"], d: ["Купаж Гранд- і Петіт-Шампані, де Гранд — понад 50%. Назва від крейдяних ґрунтів, а не від вина.", "A blend of Grande and Petite Champagne, over 50% Grande. The name comes from chalky soils, not the wine.", "Assemblage de Grande et Petite Champagne, plus de 50 % de Grande. Le nom vient des sols crayeux, pas du vin."] }
  ],
  regions: [
    { n: ["Гранд-Шампань", "Grande Champagne", "Grande Champagne"], c: [-0.25, 45.62], d: ["Найпрестижніший крю: крейда, повільне довге дозрівання.", "The most prestigious cru: chalk and slow, long maturing.", "Le cru le plus prestigieux : craie et vieillissement long."] },
    { n: ["Петіт-Шампань", "Petite Champagne", "Petite Champagne"], c: [-0.43, 45.48], d: ["Схожа крейда, трохи легші спирти.", "Similar chalk and slightly lighter spirits.", "Craie proche, eaux-de-vie un peu plus légères."] },
    { n: ["Бордері", "Borderies", "Borderies"], c: [-0.45, 45.77], d: ["Найменший крю; ноти фіалки й горіха.", "The smallest cru, with violet and nutty notes.", "Le plus petit cru, notes de violette et de noisette."] },
    { n: ["Фен-Буа", "Fins Bois", "Fins Bois"], c: [-0.05, 45.82], d: ["Найбільший крю, фруктові коньяки, що швидше дозрівають.", "The largest cru, with fruity, quicker-maturing spirits.", "Le plus grand cru, eaux-de-vie fruitées et plus précoces."] },
    { n: ["Місто Коньяк", "Cognac town", "Ville de Cognac"], c: [-0.33, 45.69], d: ["Столиця: тут погреби Hennessy, Martell і Rémy Martin.", "The capital, home to the cellars of Hennessy, Martell and Rémy Martin.", "La capitale, avec les chais de Hennessy, Martell et Rémy Martin."] }
  ],
  houses: [
    { n: "Hennessy", y: "1765", r: ["Коньяк", "Cognac", "Cognac"], p: 1, d: ["Найбільший коньячний дім світу; засновник — ірландський офіцер Річард Хеннессі.", "The world’s largest Cognac house, founded by the Irish officer Richard Hennessy.", "La plus grande maison de cognac, fondée par l’officier irlandais Richard Hennessy."] },
    { n: "Martell", y: "1715", r: ["Коньяк", "Cognac", "Cognac"], p: 1, d: ["Найстаріший із великих домів; любить спирти Бордері.", "The oldest of the big houses, fond of Borderies spirits.", "La plus ancienne des grandes maisons, attachée aux Borderies."] },
    { n: "Rémy Martin", y: "1724", r: ["Коньяк", "Cognac", "Cognac"], p: 1, d: ["Працює лише з Гранд- і Петіт-Шампанню (Fine Champagne).", "Works only with Grande and Petite Champagne (Fine Champagne).", "Ne travaille que la Grande et la Petite Champagne (Fine Champagne)."] },
    { n: "Courvoisier", y: "1835", r: ["Жарнак", "Jarnac", "Jarnac"], p: 1, d: ["Дім, що вибудував свій образ навколо Наполеона.", "A house that built its image around Napoleon.", "Une maison qui a bâti son image autour de Napoléon."] },
    { n: "Frapin", y: "1270", r: ["Сегонзак", "Segonzac", "Segonzac"], p: 0, d: ["Родина на цій землі з 1270 року; лише власний виноград Гранд-Шампані.", "The family has farmed here since 1270; only its own Grande Champagne grapes.", "Famille présente depuis 1270 ; uniquement ses propres raisins de Grande Champagne."] },
    { n: "Jean Fillioux", y: "1880", r: ["Гранд-Шампань", "Grande Champagne", "Grande Champagne"], p: 0, d: ["Маленький сімейний дім; чисті спирти без барвників.", "A small family house; pure spirits with no colouring.", "Petite maison familiale ; eaux-de-vie pures, sans colorant."] },
    { n: "Pierre Ferrand", y: "1989", r: ["Ар", "Ars", "Ars"], p: 0, d: ["Відродив старовинні стилі коньяку для коктейлів, як-от Ferrand 1840.", "Revived historic Cognac styles for cocktails, such as Ferrand 1840.", "A fait renaître des styles anciens pour les cocktails, comme Ferrand 1840."] }
  ]
},
{
  id: "armagnac", cat: "spirit", glass: "snifter", color: "#7E4219", abv: "40–48%",
  name: ["Арманьяк", "Armagnac", "Armagnac"],
  base: ["Юньї Блан, Бако, Фоль Бланш, Коломбар", "Ugni Blanc, Baco, Folle Blanche, Colombard", "Ugni blanc, baco, folle blanche, colombard"],
  summary: [
    "Найстаріший бренді Франції з Гасконі. Зазвичай одна безперервна перегонка, тому більше характеру й аромату, ніж у коньяку.",
    "France’s oldest brandy, from Gascony. Usually a single continuous distillation, so it keeps more character and aroma than Cognac.",
    "La plus ancienne eau-de-vie de France, venue de Gascogne. Une seule distillation continue le plus souvent, d’où plus de caractère que le cognac."
  ],
  history: [
    "Близько 1310 року прелат Віталь дю Фур описав «40 чеснот» aqua vitae — це найраніша згадка про бренді у Франції. Арманьяк довго продавали лише на місці, тому він лишився сільським, сімейним напоєм. Апеласьйон з’явився 1936 року, а 2005-го визнали Blanche d’Armagnac — безбарвний, невитриманий варіант.",
    "Around 1310 the prelate Vital du Four listed the “40 virtues” of aqua vitae, the earliest mention of brandy in France. Armagnac was long sold only locally, so it stayed a rural, family-made spirit. Its appellation dates from 1936, and in 2005 Blanche d’Armagnac, a clear unaged version, was recognised.",
    "Vers 1310, le prélat Vital du Four décrit les « 40 vertus » de l’aqua vitae : la plus ancienne mention d’eau-de-vie en France. Longtemps vendu sur place, l’armagnac est resté un alcool rural et familial. L’appellation date de 1936 ; la blanche d’armagnac, sans vieillissement, est reconnue en 2005."
  ],
  process: [
    { n: ["Вино", "Wine", "Vin"], d: ["Біле вино з 10 дозволених сортів, найчастіше Юньї Блан і гібрид Бако 22A.", "White wine from 10 permitted grapes, mostly Ugni Blanc and the Baco 22A hybrid.", "Vin blanc de 10 cépages autorisés, surtout ugni blanc et l’hybride baco 22A."] },
    { n: ["Перегонка", "Distillation", "Distillation"], d: ["Колонний «alambic armagnacais»: одна безперервна перегонка до 52–72%.", "The column alambic armagnacais: one continuous run to 52–72%.", "L’alambic armagnacais à colonne : une distillation continue jusqu’à 52–72 %."] },
    { n: ["Витримка", "Ageing", "Vieillissement"], d: ["У чорному гасконському дубі, від року до кількох десятиліть.", "In black Gascon oak, from one year to several decades.", "En chêne noir de Gascogne, d’un an à plusieurs décennies."] },
    { n: ["Розлив", "Bottling", "Mise en bouteille"], d: ["Часто вінтажний (millésime): спирт одного врожаю.", "Often vintage-dated (millésime): spirit from a single harvest.", "Souvent millésimé : une eau-de-vie d’une seule récolte."] }
  ],
  types: [
    { n: ["Blanche d’Armagnac", "Blanche d’Armagnac", "Blanche d’armagnac"], d: ["Безбарвний, без витримки в дубі.", "Clear, with no oak ageing.", "Incolore, sans passage en fût."] },
    { n: ["VSOP", "VSOP", "VSOP"], d: ["Мінімум 4 роки в дубі.", "At least 4 years in oak.", "Au moins 4 ans en fût."] },
    { n: ["XO", "XO", "XO"], d: ["Мінімум 10 років.", "At least 10 years.", "Au moins 10 ans."] },
    { n: ["Millésime", "Millésime", "Millésime"], d: ["Спирт одного року врожаю, щонайменше 10 років у дубі.", "Spirit from a single harvest year, at least 10 years in oak.", "Eau-de-vie d’une seule année, au moins 10 ans en fût."] }
  ],
  regions: [
    { n: ["Ба-Арманьяк", "Bas-Armagnac", "Bas-Armagnac"], c: [-0.05, 43.88], d: ["Піщані ґрунти: найтонші, фруктові спирти.", "Sandy soils: the finest, fruitiest spirits.", "Sols sableux : les eaux-de-vie les plus fines et fruitées."] },
    { n: ["Тенарез", "Ténarèze", "Ténarèze"], c: [0.37, 43.96], d: ["Глина і вапняк: потужні спирти для довгої витримки.", "Clay and limestone: powerful spirits for long ageing.", "Argile et calcaire : des eaux-de-vie puissantes, de longue garde."] },
    { n: ["Верхній Арманьяк", "Haut-Armagnac", "Haut-Armagnac"], c: [0.58, 43.65], d: ["Найбільший за площею, але з найменшою кількістю виноградників.", "The largest area but with the fewest vineyards.", "La plus vaste zone, mais la moins plantée."] }
  ],
  houses: [
    { n: "Château de Laubade", y: "1870", r: ["Ба-Арманьяк", "Bas-Armagnac", "Bas-Armagnac"], p: 1, d: ["Великий маєток із власним виноградом і запасами старих вінтажів.", "A large estate with its own vines and deep stocks of old vintages.", "Grand domaine avec ses propres vignes et un stock de vieux millésimes."] },
    { n: "Domaine Tariquet", y: "1912", r: ["Ба-Арманьяк", "Bas-Armagnac", "Bas-Armagnac"], p: 1, d: ["Відомий також свіжими білими винами Côtes de Gascogne.", "Also known for fresh white Côtes de Gascogne wines.", "Connu aussi pour ses blancs frais des Côtes de Gascogne."] },
    { n: "Darroze", y: "1974", r: ["Ба-Арманьяк", "Bas-Armagnac", "Bas-Armagnac"], p: 0, d: ["Розливає спирти окремих маєтків із назвою господарства на етикетці.", "Bottles spirits from single estates, naming each farm on the label.", "Met en bouteille des eaux-de-vie de domaines précis, nommés sur l’étiquette."] },
    { n: "Domaine Boingnères", y: "1807", r: ["Ба-Арманьяк", "Bas-Armagnac", "Bas-Armagnac"], p: 0, d: ["Піонер сорту Фоль Бланш: квіткові, тонкі спирти.", "A pioneer of Folle Blanche: floral, delicate spirits.", "Pionnier de la folle blanche : eaux-de-vie florales et fines."] },
    { n: "Dartigalongue", y: "1838", r: ["Ба-Арманьяк", "Bas-Armagnac", "Bas-Armagnac"], p: 0, d: ["Один із найстаріших домів регіону.", "One of the oldest houses in the region.", "L’une des plus anciennes maisons de la région."] }
  ]
},
{
  id: "calvados", cat: "spirit", glass: "snifter", color: "#C2873A", abv: "40%+",
  name: ["Кальвадос", "Calvados", "Calvados"],
  base: ["Яблука (і груші)", "Apples (and pears)", "Pommes (et poires)"],
  summary: [
    "Нормандський бренді з сидру: яблука, іноді груші, і мінімум два роки в дубі.",
    "Normandy brandy distilled from cider: apples, sometimes pears, and at least two years in oak.",
    "Eau-de-vie normande distillée à partir de cidre : pommes, parfois poires, et au moins deux ans en fût."
  ],
  history: [
    "Перший запис про перегонку сидру в Нормандії зробив сеньйор Жиль де Губервіль 1553 року. Назва походить від департаменту Кальвадос, утвореного 1790 року. Коли наприкінці XIX ст. філоксера знищила виноградники, кальвадос замінив коньяк на столах французів.",
    "The first record of cider distilling in Normandy comes from the squire Gilles de Gouberville in 1553. The name comes from the Calvados department, created in 1790. When phylloxera wiped out vineyards in the late 19th century, Calvados replaced Cognac on French tables.",
    "La première mention de distillation de cidre en Normandie est due au sire Gilles de Gouberville en 1553. Le nom vient du département du Calvados, créé en 1790. Quand le phylloxéra a ravagé les vignes à la fin du XIXe siècle, le calvados a remplacé le cognac sur les tables françaises."
  ],
  process: [
    { n: ["Сад", "Orchard", "Verger"], d: ["Понад 200 сортів сидрових яблук: солодкі, гіркі, кислі.", "Over 200 cider apple varieties: sweet, bitter and sharp.", "Plus de 200 variétés de pommes à cidre : douces, amères, acidulées."] },
    { n: ["Сидр", "Cider", "Cidre"], d: ["Яблука подрібнюють і пресують; сік бродить щонайменше 6 тижнів.", "Apples are milled and pressed; the juice ferments for at least 6 weeks.", "Les pommes sont broyées et pressées ; le jus fermente au moins 6 semaines."] },
    { n: ["Перегонка", "Distillation", "Distillation"], d: ["Колонна (одна) для AOC Calvados або подвійна в аламбіку для Pays d’Auge.", "A single column run for AOC Calvados, or double pot-still distillation for Pays d’Auge.", "Colonne (simple) pour l’AOC Calvados, double distillation à l’alambic pour le Pays d’Auge."] },
    { n: ["Витримка", "Ageing", "Vieillissement"], d: ["Мінімум 2 роки в дубових бочках.", "At least 2 years in oak casks.", "Au moins 2 ans en fûts de chêne."] }
  ],
  types: [
    { n: ["AOC Calvados", "AOC Calvados", "AOC Calvados"], d: ["Основний апеласьйон, будь-який спосіб перегонки.", "The main appellation, any distillation method.", "L’appellation principale, tout mode de distillation."] },
    { n: ["Pays d’Auge", "Pays d’Auge", "Pays d’Auge"], d: ["Подвійна перегонка в аламбіку; найтонший стиль.", "Double pot-still distillation; the most refined style.", "Double distillation à l’alambic ; le style le plus fin."] },
    { n: ["Domfrontais", "Domfrontais", "Domfrontais"], d: ["Мінімум 30% груш, колонна, 3 роки в дубі.", "At least 30% pears, column still, 3 years in oak.", "Au moins 30 % de poires, colonne, 3 ans en fût."] },
    { n: ["Hors d’Âge", "Hors d’Âge", "Hors d’âge"], d: ["Мінімум 6 років витримки.", "At least 6 years of ageing.", "Au moins 6 ans de vieillissement."] }
  ],
  regions: [
    { n: ["Пеї-д’Ож", "Pays d’Auge", "Pays d’Auge"], c: [0.15, 49.15], d: ["Пагорби, сади й корови: серце кальвадосу.", "Hills, orchards and cows: the heart of Calvados.", "Collines, vergers et vaches : le cœur du calvados."] },
    { n: ["Домфронте", "Domfrontais", "Domfrontais"], c: [-0.65, 48.59], d: ["Край грушевих дерев і пуаре.", "Land of pear trees and perry.", "Pays des poiriers et du poiré."] }
  ],
  houses: [
    { n: "Christian Drouin", y: "1960", r: ["Пеї-д’Ож", "Pays d’Auge", "Pays d’Auge"], p: 1, d: ["Сімейний дім, відомий вінтажними кальвадосами.", "A family house known for vintage Calvados.", "Maison familiale réputée pour ses calvados millésimés."] },
    { n: "Père Magloire", y: "1821", r: ["Пон-л’Евек", "Pont-l’Évêque", "Pont-l’Évêque"], p: 1, d: ["Найвідоміша марка кальвадосу у світі.", "The best-known Calvados brand worldwide.", "La marque de calvados la plus connue au monde."] },
    { n: "Boulard", y: "1825", r: ["Пеї-д’Ож", "Pays d’Auge", "Pays d’Auge"], p: 1, d: ["Класичний дім Пеї-д’Ож.", "A classic Pays d’Auge house.", "Une maison classique du Pays d’Auge."] },
    { n: "Roger Groult", y: "1850", r: ["Пеї-д’Ож", "Pays d’Auge", "Pays d’Auge"], p: 0, d: ["П’ять поколінь; подвійна перегонка на дровах і старі бочки.", "Five generations; wood-fired double distillation and old casks.", "Cinq générations ; double distillation au feu de bois et vieux fûts."] },
    { n: "Domaine Dupont", y: "1980", r: ["Пеї-д’Ож", "Pays d’Auge", "Pays d’Auge"], p: 0, d: ["Сидр, пуаре й кальвадос з власного саду.", "Cider, perry and Calvados from its own orchard.", "Cidre, poiré et calvados de son propre verger."] },
    { n: "Lemorton", y: "1923", r: ["Домфронте", "Domfrontais", "Domfrontais"], p: 0, d: ["Грушевий кальвадос Домфронте з довгою витримкою.", "Long-aged, pear-based Calvados from Domfront.", "Calvados de Domfront à base de poire, longuement vieilli."] }
  ]
},
{
  id: "whisky", cat: "spirit", glass: "tumbler", color: "#C4933A", abv: "40–60%",
  name: ["Віскі", "Whisky", "Whisky"],
  base: ["Ячмінь, кукурудза, жито, пшениця", "Barley, corn, rye, wheat", "Orge, maïs, seigle, blé"],
  summary: [
    "Дистилят із зернового сусла, витриманий у дубі. Шотландія, Ірландія, США та Японія мають власні правила.",
    "A spirit distilled from a grain mash and aged in oak. Scotland, Ireland, the US and Japan each have their own rules.",
    "Eau-de-vie de céréales vieillie en fût de chêne. Écosse, Irlande, États-Unis et Japon ont chacun leurs règles."
  ],
  history: [
    "Назва походить від гельського uisge beatha — «вода життя». Перший письмовий запис — шотландський казначейський звіт 1494 року: «вісім болів солоду братові Джону Кору для aqua vitae». Акцизний акт 1823 року легалізував перегонку, і колишні нелегальні винокурні стали відомими марками. 1831 року Еней Коффі запатентував колонний апарат, і народився блендований скотч.",
    "The name comes from the Gaelic uisge beatha, “water of life”. The first written record is a Scottish Exchequer Roll of 1494: “eight bolls of malt to Friar John Cor to make aqua vitae”. The Excise Act of 1823 legalised distilling, and former illicit stills became famous brands. In 1831 Aeneas Coffey patented the column still, and blended Scotch was born.",
    "Le nom vient du gaélique uisge beatha, « eau de vie ». La première trace écrite est un registre de l’Échiquier écossais de 1494 : « huit bolls de malt au frère John Cor pour faire de l’aqua vitae ». L’Excise Act de 1823 légalise la distillation et d’anciens alambics clandestins deviennent des marques célèbres. En 1831, Aeneas Coffey brevète l’alambic à colonne : le blended scotch est né."
  ],
  process: [
    { n: ["Солодування", "Malting", "Maltage"], d: ["Ячмінь пророщують і сушать; на Айлі сушать торф’яним димом.", "Barley is sprouted and dried; on Islay it is dried over peat smoke.", "L’orge est germée puis séchée ; à Islay, à la fumée de tourbe."] },
    { n: ["Затирання", "Mashing", "Brassage"], d: ["Подрібнений солод заливають гарячою водою, і крохмаль стає цукром (сусло).", "Ground malt is steeped in hot water, turning starch into sugar (wort).", "Le malt moulu infuse dans l’eau chaude : l’amidon devient sucre (moût)."] },
    { n: ["Бродіння", "Fermentation", "Fermentation"], d: ["Дріжджі перетворюють сусло на «пиво» ~8% (wash).", "Yeast turns the wort into a ~8% “beer” called wash.", "Les levures transforment le moût en une « bière » à ~8 % (wash)."] },
    { n: ["Перегонка", "Distillation", "Distillation"], d: ["Двічі в мідних кубах (тричі в Ірландії) або в колоні.", "Twice in copper pot stills (three times in Ireland) or in a column.", "Deux fois en alambic de cuivre (trois en Irlande) ou en colonne."] },
    { n: ["Витримка", "Maturation", "Vieillissement"], d: ["У Шотландії та Ірландії — мінімум 3 роки в дубі, часто в бочках з-під бурбону чи хересу.", "At least 3 years in oak in Scotland and Ireland, often in ex-bourbon or sherry casks.", "Au moins 3 ans en fût en Écosse et en Irlande, souvent d’anciens fûts de bourbon ou de xérès."] }
  ],
  types: [
    { n: ["Single Malt", "Single Malt", "Single malt"], d: ["Лише ячмінний солод, одна винокурня, кубова перегонка.", "Malted barley only, one distillery, pot stills.", "Uniquement de l’orge maltée, une seule distillerie, alambics."] },
    { n: ["Blended Scotch", "Blended Scotch", "Blended scotch"], d: ["Солодові й зернові віскі разом, як-от Johnnie Walker.", "Malt and grain whiskies together, like Johnnie Walker.", "Whiskies de malt et de grain assemblés, comme Johnnie Walker."] },
    { n: ["Ірландський", "Irish", "Irlandais"], d: ["Часто потрійна перегонка; single pot still — солод і несолодований ячмінь.", "Often triple-distilled; single pot still uses malted and unmalted barley.", "Souvent triple distillé ; le single pot still mêle orge maltée et non maltée."] },
    { n: ["Бурбон", "Bourbon", "Bourbon"], d: ["США, щонайменше 51% кукурудзи, нові обпалені дубові бочки.", "US-made, at least 51% corn, new charred oak barrels.", "Américain, au moins 51 % de maïs, fûts de chêne neufs brûlés."] },
    { n: ["Житній", "Rye", "Rye"], d: ["Щонайменше 51% жита: пряний і сухий.", "At least 51% rye: spicy and dry.", "Au moins 51 % de seigle : épicé et sec."] },
    { n: ["Японський", "Japanese", "Japonais"], d: ["Шотландська школа, японська точність і бочки з дуба мідзунара.", "Scottish method, Japanese precision and Mizunara oak casks.", "Méthode écossaise, précision japonaise et fûts de chêne mizunara."] }
  ],
  regions: [
    { n: ["Спейсайд", "Speyside", "Speyside"], c: [-3.2, 57.48], d: ["Половина винокурень Шотландії: фрукти, мед, херес.", "Half of Scotland’s distilleries: fruit, honey, sherry.", "La moitié des distilleries écossaises : fruits, miel, xérès."] },
    { n: ["Айла", "Islay", "Islay"], c: [-6.2, 55.76], d: ["Торф, дим і морська сіль.", "Peat, smoke and sea salt.", "Tourbe, fumée et sel marin."] },
    { n: ["Гайлендс", "Highlands", "Highlands"], c: [-4.4, 57.2], d: ["Найбільший регіон, від легких до потужних стилів.", "The largest region, from light to powerful styles.", "La plus grande région, des styles légers aux puissants."] },
    { n: ["Кемпбелтаун", "Campbeltown", "Campbeltown"], c: [-5.6, 55.42], d: ["Колись «світова столиця віскі»; лишилося три винокурні.", "Once the “whisky capital of the world”; three distilleries remain.", "Jadis « capitale mondiale du whisky » ; il reste trois distilleries."] },
    { n: ["Кентуккі", "Kentucky", "Kentucky"], c: [-84.87, 38.2], d: ["Тут роблять близько 95% світового бурбону.", "Home to about 95% of the world’s bourbon.", "Environ 95 % du bourbon mondial y est produit."] },
    { n: ["Мідлтон, Ірландія", "Midleton, Ireland", "Midleton, Irlande"], c: [-8.17, 51.92], d: ["Найбільша винокурня Ірландії: Jameson, Redbreast.", "Ireland’s largest distillery: Jameson, Redbreast.", "La plus grande distillerie d’Irlande : Jameson, Redbreast."] },
    { n: ["Ямадзакі, Японія", "Yamazaki, Japan", "Yamazaki, Japon"], c: [135.67, 34.89], d: ["Перша солодова винокурня Японії, між Кіото й Осакою.", "Japan’s first malt distillery, between Kyoto and Osaka.", "Première distillerie de malt du Japon, entre Kyoto et Osaka."] }
  ],
  houses: [
    { n: "The Macallan", y: "1824", r: ["Спейсайд", "Speyside", "Speyside"], p: 1, d: ["Еталон витримки в хересних бочках.", "The benchmark for sherry-cask maturation.", "La référence du vieillissement en fût de xérès."] },
    { n: "Glenfiddich", y: "1887", r: ["Спейсайд", "Speyside", "Speyside"], p: 1, d: ["Один із найпродаваніших single malt; досі належить родині Грантів.", "One of the best-selling single malts, still owned by the Grant family.", "L’un des single malts les plus vendus, toujours à la famille Grant."] },
    { n: "Lagavulin", y: "1816", r: ["Айла", "Islay", "Islay"], p: 1, d: ["Класичний торф’яний 16-річний.", "The classic peated 16-year-old.", "Le 16 ans tourbé classique."] },
    { n: "Jameson", y: "1780", r: ["Ірландія", "Ireland", "Irlande"], p: 1, d: ["Найпопулярніший ірландський віскі у світі.", "The world’s most popular Irish whiskey.", "Le whiskey irlandais le plus vendu au monde."] },
    { n: "Buffalo Trace", y: "1773", r: ["Кентуккі", "Kentucky", "Kentucky"], p: 1, d: ["Працювала навіть під час сухого закону, роблячи «лікувальний» віскі.", "Kept working through Prohibition by making “medicinal” whiskey.", "A continué pendant la Prohibition en produisant du whiskey « médicinal »."] },
    { n: "Yamazaki (Suntory)", y: "1923", r: ["Японія", "Japan", "Japon"], p: 1, d: ["Перша японська солодова винокурня.", "Japan’s first malt whisky distillery.", "La première distillerie de malt japonaise."] },
    { n: "Springbank", y: "1828", r: ["Кемпбелтаун", "Campbeltown", "Campbeltown"], p: 0, d: ["Робить усе сама: від солодування до розливу.", "Does everything on site, from malting to bottling.", "Fait tout sur place, du maltage à la mise en bouteille."] },
    { n: "Kilchoman", y: "2005", r: ["Айла", "Islay", "Islay"], p: 0, d: ["Фермерська винокурня: власний ячмінь і власний торф.", "A farm distillery with its own barley and peat.", "Distillerie-ferme : son orge et sa tourbe."] },
    { n: "Redbreast", y: "1912", r: ["Ірландія", "Ireland", "Irlande"], p: 0, d: ["Еталон ірландського single pot still.", "The benchmark Irish single pot still.", "La référence du single pot still irlandais."] },
    { n: "Chichibu", y: "2008", r: ["Японія", "Japan", "Japon"], p: 0, d: ["Крихітна винокурня Ічіро Акуто, що здобула світову славу за 15 років.", "Ichiro Akuto’s tiny distillery, world-famous within 15 years.", "La petite distillerie d’Ichiro Akuto, célèbre en 15 ans."] }
  ]
},
{
  id: "rum", cat: "spirit", glass: "tumbler", color: "#7A3C15", abv: "37,5–60%",
  name: ["Ром", "Rum", "Rhum"],
  base: ["Цукрова тростина", "Sugarcane", "Canne à sucre"],
  summary: [
    "Дистилят із цукрової тростини: більшість ромів роблять з меляси, французький rhum agricole — зі свіжого соку.",
    "A sugarcane spirit: most rums come from molasses, French rhum agricole from fresh cane juice.",
    "Eau-de-vie de canne : la plupart des rhums viennent de la mélasse, le rhum agricole du jus frais."
  ],
  history: [
    "Ром з’явився на цукрових плантаціях Барбадосу в 1640-х: меляса, відхід цукрового виробництва, бродила й ставала «kill-devil». Ром був частиною трикутної торгівлі, пов’язаної з работоргівлею. Британський флот видавав морякам пайок рому з 1655 року аж до «Дня чорної чарки» 31 липня 1970 року.",
    "Rum appeared on Barbados sugar plantations in the 1640s: molasses, a by-product of sugar making, was fermented into “kill-devil”. Rum was part of the triangular trade tied to slavery. The British Navy gave sailors a rum ration from 1655 until Black Tot Day, 31 July 1970.",
    "Le rhum apparaît dans les plantations de la Barbade dans les années 1640 : la mélasse, résidu du sucre, fermentait en « kill-devil ». Il a fait partie du commerce triangulaire lié à l’esclavage. La Royal Navy a distribué une ration de rhum aux marins de 1655 jusqu’au Black Tot Day, le 31 juillet 1970."
  ],
  process: [
    { n: ["Сировина", "Raw material", "Matière première"], d: ["Меляса (густий залишок після цукру) або свіжий тростинний сік.", "Molasses (the thick residue of sugar making) or fresh cane juice.", "Mélasse (résidu épais du sucre) ou jus de canne frais."] },
    { n: ["Бродіння", "Fermentation", "Fermentation"], d: ["Від доби до двох тижнів; довге бродіння дає важкі «естерні» роми Ямайки.", "From a day to two weeks; long fermentations give Jamaica’s heavy, estery rums.", "D’un jour à deux semaines ; les longues fermentations donnent les rhums lourds de Jamaïque."] },
    { n: ["Перегонка", "Distillation", "Distillation"], d: ["Кубовий апарат дає важчий ром, колонний — легший.", "Pot stills give heavier rum, column stills lighter rum.", "L’alambic donne un rhum lourd, la colonne un rhum léger."] },
    { n: ["Витримка", "Ageing", "Vieillissement"], d: ["У тропіках «частка ангелів» 6–10% на рік, тому ром дозріває швидше.", "In the tropics the angels’ share is 6–10% a year, so rum matures faster.", "Sous les tropiques, la part des anges atteint 6–10 % par an : le rhum mûrit plus vite."] }
  ],
  types: [
    { n: ["Білий", "White", "Blanc"], d: ["Невитриманий або відфільтрований; основа коктейлів.", "Unaged or filtered; the base of cocktails.", "Non vieilli ou filtré ; base des cocktails."] },
    { n: ["Темний", "Dark", "Ambré / vieux"], d: ["Довга витримка в дубі; іноді додають карамель.", "Long oak ageing; caramel is sometimes added.", "Long vieillissement en fût ; parfois du caramel."] },
    { n: ["Rhum agricole", "Rhum agricole", "Rhum agricole"], d: ["Зі свіжого тростинного соку; AOC Мартиніка з 1996 року.", "From fresh cane juice; AOC Martinique since 1996.", "Du jus de canne frais ; AOC Martinique depuis 1996."] },
    { n: ["Ямайський кубовий", "Jamaican pot still", "Jamaïcain d’alambic"], d: ["Високі естери: «фанк» тропічних фруктів.", "High esters: tropical-fruit “funk”.", "Riche en esters : un côté « funky » de fruits tropicaux."] }
  ],
  regions: [
    { n: ["Ямайка", "Jamaica", "Jamaïque"], c: [-77.5, 18.2], d: ["Важкі, ароматні кубові роми.", "Heavy, aromatic pot-still rums.", "Rhums d’alambic lourds et aromatiques."] },
    { n: ["Барбадос", "Barbados", "Barbade"], c: [-59.54, 13.19], d: ["Батьківщина рому.", "The birthplace of rum.", "Le berceau du rhum."] },
    { n: ["Мартиніка", "Martinique", "Martinique"], c: [-61.02, 14.64], d: ["Агрікольні роми з апеласьйоном AOC.", "Agricole rums with an AOC.", "Rhums agricoles sous AOC."] },
    { n: ["Куба", "Cuba", "Cuba"], c: [-82.37, 23.1], d: ["Легкий колонний стиль.", "The light column-still style.", "Le style léger de colonne."] },
    { n: ["Гаяна", "Guyana", "Guyana"], c: [-58.15, 6.8], d: ["Ром Демерара з дерев’яних кубів XIX ст.", "Demerara rum from 19th-century wooden stills.", "Rhum Demerara issu d’alambics en bois du XIXe siècle."] }
  ],
  houses: [
    { n: "Bacardí", y: "1862", r: ["Пуерто-Рико", "Puerto Rico", "Porto Rico"], p: 1, d: ["Найбільший ромовий бренд; заснований у Сантьяго-де-Куба.", "The biggest rum brand, founded in Santiago de Cuba.", "La plus grande marque de rhum, fondée à Santiago de Cuba."] },
    { n: "Havana Club", y: "1934", r: ["Куба", "Cuba", "Cuba"], p: 1, d: ["Символ кубинського рому.", "The emblem of Cuban rum.", "L’emblème du rhum cubain."] },
    { n: "Mount Gay", y: "1703", r: ["Барбадос", "Barbados", "Barbade"], p: 1, d: ["Найстаріша задокументована ромова марка.", "The oldest documented rum brand.", "La plus ancienne marque de rhum documentée."] },
    { n: "Appleton Estate", y: "1749", r: ["Ямайка", "Jamaica", "Jamaïque"], p: 1, d: ["Класичний ямайський ром з долини Нассау.", "Classic Jamaican rum from the Nassau Valley.", "Rhum jamaïcain classique de la vallée de Nassau."] },
    { n: "Hampden Estate", y: "1753", r: ["Ямайка", "Jamaica", "Jamaïque"], p: 0, d: ["Довге природне бродіння і рекордні рівні естерів.", "Long natural fermentation and record ester levels.", "Longue fermentation naturelle et taux d’esters records."] },
    { n: "Foursquare", y: "1996", r: ["Барбадос", "Barbados", "Barbade"], p: 0, d: ["Ром без доданого цукру й ароматизаторів; культ серед барменів.", "Rum with no added sugar or flavouring; a bartender favourite.", "Rhum sans sucre ni arôme ajouté ; culte chez les barmen."] },
    { n: "Rhum J.M", y: "1845", r: ["Мартиніка", "Martinique", "Martinique"], p: 0, d: ["Агрікольний ром біля підніжжя вулкана Пеле.", "Agricole rum at the foot of Mount Pelée.", "Rhum agricole au pied de la montagne Pelée."] }
  ]
},
{
  id: "gin", cat: "spirit", glass: "highball", color: "#7FA9A0", abv: "37,5–47%",
  name: ["Джин", "Gin", "Gin"],
  base: ["Нейтральний спирт і ялівець", "Neutral spirit and juniper", "Alcool neutre et genièvre"],
  summary: [
    "Нейтральний спирт, ароматизований ялівцем і ботанікою: коріандром, цитрусовими, коренем ірису, дягелем.",
    "Neutral spirit flavoured with juniper and botanicals: coriander, citrus, orris root, angelica.",
    "Alcool neutre aromatisé au genièvre et aux botaniques : coriandre, agrumes, iris, angélique."
  ],
  history: [
    "Предок джину — нідерландський женевер XVI–XVII ст. Англійські солдати привезли з війн «голландську відвагу», а після 1689 року король Вільгельм III заохочував місцеву перегонку. Почалося лондонське «джинове божевілля» (1720–1751), яке зупинив Джиновий акт 1751 року. Британці в Індії змішували джин із тоніком, що містив хінін проти малярії.",
    "Gin’s ancestor is Dutch genever of the 16th and 17th centuries. English soldiers brought home “Dutch courage”, and after 1689 King William III encouraged local distilling. London’s Gin Craze (1720–1751) followed, ended by the Gin Act of 1751. In India the British mixed gin with tonic water that held quinine against malaria.",
    "L’ancêtre du gin est le genièvre hollandais des XVIe et XVIIe siècles. Les soldats anglais en rapportent le « courage hollandais », et après 1689 Guillaume III encourage la distillation locale. Suit la folie du gin à Londres (1720–1751), stoppée par le Gin Act de 1751. En Inde, les Britanniques mêlent le gin au tonic chargé de quinine contre le paludisme."
  ],
  process: [
    { n: ["Базовий спирт", "Base spirit", "Alcool de base"], d: ["Нейтральний спирт ~96% із зерна, меляси чи винограду.", "Neutral spirit at ~96% from grain, molasses or grapes.", "Alcool neutre à ~96 % de céréales, mélasse ou raisin."] },
    { n: ["Мацерація", "Maceration", "Macération"], d: ["Ботаніку замочують у спирті або підвішують у кошику над ним (парова інфузія).", "Botanicals steep in the spirit or hang in a basket above it (vapour infusion).", "Les botaniques macèrent dans l’alcool ou reposent dans un panier au-dessus (infusion vapeur)."] },
    { n: ["Перегонка", "Redistillation", "Redistillation"], d: ["Повторна перегонка в мідному кубі переносить аромати в спирт.", "A second run in a copper still carries the aromas into the spirit.", "Une nouvelle distillation en alambic de cuivre capte les arômes."] },
    { n: ["Розведення", "Reduction", "Réduction"], d: ["Водою до міцності розливу; у London Dry, крім води, нічого додавати не можна.", "Water brings it to bottling strength; London Dry allows nothing else to be added.", "L’eau l’amène au degré de mise en bouteille ; le London Dry n’autorise aucun autre ajout."] }
  ],
  types: [
    { n: ["London Dry", "London Dry", "London Dry"], d: ["Сухий і ялівцевий. Це стиль, а не місце походження.", "Dry and juniper-led. A style, not a place of origin.", "Sec et dominé par le genièvre. Un style, pas une origine."] },
    { n: ["Plymouth", "Plymouth", "Plymouth"], d: ["М’якший, землистий; колись мав власний географічний статус.", "Softer and earthier; it once had its own geographic status.", "Plus doux, plus terreux ; il eut sa propre indication géographique."] },
    { n: ["Old Tom", "Old Tom", "Old Tom"], d: ["Злегка підсолоджений стиль XVIII ст.", "A lightly sweetened 18th-century style.", "Un style légèrement sucré du XVIIIe siècle."] },
    { n: ["Женевер", "Genever", "Genièvre"], d: ["Нідерланди й Бельгія: солодове вино, ближче до віскі.", "Netherlands and Belgium: malt wine, closer to whisky.", "Pays-Bas et Belgique : vin de malt, proche du whisky."] },
    { n: ["Сучасний", "Contemporary", "Contemporain"], d: ["Ялівець на другому плані: огірок, троянда, місцеві трави.", "Juniper takes a back seat: cucumber, rose, local herbs.", "Le genièvre en retrait : concombre, rose, herbes locales."] }
  ],
  regions: [
    { n: ["Лондон", "London", "Londres"], c: [-0.12, 51.5], d: ["Батьківщина London Dry.", "The home of London Dry.", "Le berceau du London Dry."] },
    { n: ["Плімут", "Plymouth", "Plymouth"], c: [-4.14, 50.37], d: ["Морський джин Королівського флоту.", "The Royal Navy’s gin.", "Le gin de la Royal Navy."] },
    { n: ["Східам", "Schiedam", "Schiedam"], c: [4.4, 51.92], d: ["Столиця женеверу, колись сотні винокурень.", "The genever capital, once home to hundreds of distilleries.", "Capitale du genièvre, autrefois des centaines de distilleries."] },
    { n: ["Шварцвальд", "Black Forest", "Forêt-Noire"], c: [8.2, 48.3], d: ["Німецький джин з місцевою ботанікою.", "German gin with local botanicals.", "Gin allemand aux botaniques locales."] }
  ],
  houses: [
    { n: "Tanqueray", y: "1830", r: ["Лондон", "London", "Londres"], p: 1, d: ["Класичний London Dry з чотирма ботаніками.", "A classic London Dry with four botanicals.", "Un London Dry classique à quatre botaniques."] },
    { n: "Beefeater", y: "1863", r: ["Лондон", "London", "Londres"], p: 1, d: ["Досі дистилюється в центрі Лондона.", "Still distilled in central London.", "Toujours distillé au cœur de Londres."] },
    { n: "Hendrick’s", y: "1999", r: ["Шотландія", "Scotland", "Écosse"], p: 1, d: ["Огірок і троянда; зробив джин модним знову.", "Cucumber and rose; made gin fashionable again.", "Concombre et rose ; il a remis le gin à la mode."] },
    { n: "Plymouth Gin", y: "1793", r: ["Плімут", "Plymouth", "Plymouth"], p: 1, d: ["Найстаріша діюча джинова винокурня Англії.", "England’s oldest working gin distillery.", "La plus ancienne distillerie de gin en activité d’Angleterre."] },
    { n: "Sipsmith", y: "2009", r: ["Лондон", "London", "Londres"], p: 0, d: ["Перша нова ліцензія на мідний куб у Лондоні майже за 200 років.", "The first new copper-still licence in London in almost 200 years.", "La première licence d’alambic de cuivre à Londres depuis près de 200 ans."] },
    { n: "Monkey 47", y: "2008", r: ["Шварцвальд", "Black Forest", "Forêt-Noire"], p: 0, d: ["47 ботанік, зокрема журавлина.", "47 botanicals, including lingonberries.", "47 botaniques, dont l’airelle."] },
    { n: "Nolet", y: "1691", r: ["Східам", "Schiedam", "Schiedam"], p: 0, d: ["Понад 11 поколінь однієї родини; класичний женевер.", "More than 11 generations of one family; classic genever.", "Plus de 11 générations d’une même famille ; genièvre classique."] }
  ]
},
{
  id: "tequila", cat: "spirit", glass: "shot", color: "#9BA650", abv: "35–55%",
  name: ["Текіла та мескаль", "Tequila & mezcal", "Tequila et mezcal"],
  base: ["Агава", "Agave", "Agave"],
  summary: [
    "Мексиканські дистиляти з серцевини агави: текіла — лише з блакитної агави, мескаль — з десятків видів і часто з димом.",
    "Mexican spirits from the heart of the agave: tequila uses only blue agave, mezcal dozens of species and often smoke.",
    "Eaux-de-vie mexicaines du cœur de l’agave : la tequila n’utilise que l’agave bleu, le mezcal des dizaines d’espèces, souvent fumées."
  ],
  history: [
    "Ацтеки пили пульке — зброджений сік агави. Іспанці в XVI ст. принесли перегонку. Хосе Антоніо де Куерво отримав першу королівську ліцензію на виробництво 1795 року. Географічний захист текіли з’явився 1974 року, мескалю — 1994-го.",
    "The Aztecs drank pulque, fermented agave sap. The Spanish brought distillation in the 16th century. José Antonio de Cuervo received the first royal licence to produce in 1795. Tequila gained geographic protection in 1974, mezcal in 1994.",
    "Les Aztèques buvaient le pulque, sève d’agave fermentée. Les Espagnols ont apporté la distillation au XVIe siècle. José Antonio de Cuervo reçoit la première licence royale en 1795. La tequila est protégée en 1974, le mezcal en 1994."
  ],
  process: [
    { n: ["Агава", "Agave", "Agave"], d: ["Росте 6–10 років; хімадор зрізає листя і лишає «піню» — серцевину до 50 кг.", "It grows 6–10 years; the jimador cuts the leaves to leave the piña, a heart of up to 50 kg.", "Elle pousse 6 à 10 ans ; le jimador coupe les feuilles pour garder la piña, jusqu’à 50 kg."] },
    { n: ["Запікання", "Cooking", "Cuisson"], d: ["Текілу — у печах або автоклавах; мескаль — у земляних ямах з розпеченим камінням, звідси дим.", "Tequila in ovens or autoclaves; mezcal in earthen pits with hot stones, hence the smoke.", "Tequila en fours ou autoclaves ; mezcal dans des fosses en terre aux pierres brûlantes, d’où la fumée."] },
    { n: ["Подрібнення", "Milling", "Broyage"], d: ["Кам’яне колесо tahona або сучасні дробарки.", "A stone tahona wheel or modern shredders.", "Une meule en pierre, la tahona, ou des broyeurs modernes."] },
    { n: ["Бродіння й перегонка", "Fermentation and distillation", "Fermentation et distillation"], d: ["Сік бродить, потім проходить дві перегонки.", "The juice ferments, then is distilled twice.", "Le jus fermente puis est distillé deux fois."] },
    { n: ["Витримка", "Ageing", "Vieillissement"], d: ["Від нуля (blanco) до кількох років у дубі.", "From none (blanco) to several years in oak.", "De zéro (blanco) à plusieurs années en fût."] }
  ],
  types: [
    { n: ["Blanco", "Blanco", "Blanco"], d: ["Без витримки або до 2 місяців.", "Unaged or up to 2 months.", "Non vieillie ou jusqu’à 2 mois."] },
    { n: ["Reposado", "Reposado", "Reposado"], d: ["2–12 місяців у дубі.", "2–12 months in oak.", "2 à 12 mois en fût."] },
    { n: ["Añejo", "Añejo", "Añejo"], d: ["1–3 роки в дубі.", "1–3 years in oak.", "1 à 3 ans en fût."] },
    { n: ["100% агава і Mixto", "100% agave vs mixto", "100 % agave et mixto"], d: ["Mixto — щонайменше 51% агави, решта — інші цукри.", "Mixto is at least 51% agave, the rest other sugars.", "Le mixto contient au moins 51 % d’agave, le reste d’autres sucres."] },
    { n: ["Мескаль", "Mezcal", "Mezcal"], d: ["Будь-які види агави, ремісниче виробництво, часто з Оахаки.", "Any agave species, craft-made, often from Oaxaca.", "Toute espèce d’agave, production artisanale, souvent d’Oaxaca."] }
  ],
  regions: [
    { n: ["Текіла, Халіско", "Tequila, Jalisco", "Tequila, Jalisco"], c: [-103.84, 20.88], d: ["Вулканічні ґрунти низин: трав’яна, перцева текіла.", "Volcanic lowland soils: herbal, peppery tequila.", "Sols volcaniques des basses terres : tequila herbacée, poivrée."] },
    { n: ["Лос-Альтос", "Los Altos", "Los Altos"], c: [-102.33, 20.85], d: ["Високогір’я з червоною глиною: солодша, квіткова агава.", "Red-clay highlands: sweeter, floral agave.", "Hauts plateaux d’argile rouge : agave plus doux et floral."] },
    { n: ["Оахака", "Oaxaca", "Oaxaca"], c: [-96.72, 17.06], d: ["Тут роблять близько 90% мескалю.", "Around 90% of mezcal is made here.", "Environ 90 % du mezcal y est produit."] }
  ],
  houses: [
    { n: "José Cuervo", y: "1795", r: ["Халіско", "Jalisco", "Jalisco"], p: 1, d: ["Найстаріший виробник текіли.", "The oldest tequila producer.", "Le plus ancien producteur de tequila."] },
    { n: "Patrón", y: "1989", r: ["Лос-Альтос", "Los Altos", "Los Altos"], p: 1, d: ["Зробив преміальну текілу масовою.", "Made premium tequila mainstream.", "A popularisé la tequila premium."] },
    { n: "Don Julio", y: "1942", r: ["Лос-Альтос", "Los Altos", "Los Altos"], p: 1, d: ["Відомий витриманими añejo.", "Known for aged añejos.", "Connu pour ses añejos."] },
    { n: "Herradura", y: "1870", r: ["Халіско", "Jalisco", "Jalisco"], p: 1, d: ["Перша випустила reposado (1974).", "The first to release a reposado (1974).", "La première à lancer un reposado (1974)."] },
    { n: "Fortaleza", y: "2005", r: ["Текіла", "Tequila", "Tequila"], p: 0, d: ["Нащадки родини Сауза: кам’яна тахона і мідні куби.", "Descendants of the Sauza family: stone tahona and copper stills.", "Descendants de la famille Sauza : tahona et alambics de cuivre."] },
    { n: "G4", y: "2013", r: ["Лос-Альтос", "Los Altos", "Los Altos"], p: 0, d: ["Дощова і джерельна вода; майстер Феліпе Камарена.", "Rainwater and spring water; master distiller Felipe Camarena.", "Eau de pluie et de source ; maître distillateur Felipe Camarena."] },
    { n: "Del Maguey", y: "1995", r: ["Оахака", "Oaxaca", "Oaxaca"], p: 0, d: ["Мескаль з окремих сіл Оахаки (single village).", "Single-village mezcals from Oaxaca.", "Mezcals de villages uniques d’Oaxaca."] }
  ]
},
{
  id: "port", cat: "wine", glass: "wine", color: "#5A1630", abv: "19–22%",
  name: ["Портвейн", "Port", "Porto"],
  base: ["Туріга Насьонал та інші", "Touriga Nacional and others", "Touriga nacional et autres"],
  summary: [
    "Кріплене вино з долини Дору в Португалії: бродіння зупиняють виноградним спиртом, тому вино лишається природно солодким.",
    "Fortified wine from Portugal’s Douro valley: grape spirit stops fermentation, so the wine stays naturally sweet.",
    "Vin muté de la vallée du Douro au Portugal : l’eau-de-vie stoppe la fermentation et le vin reste naturellement doux."
  ],
  history: [
    "Під час війн XVII ст. англійці залишилися без французького вина і купували вина Дору, додаючи бренді, щоб ті пережили морську подорож. 1756 року маркіз Помбал окреслив регіон Дору — один із перших юридично визначених винних регіонів світу. Бочки спускали річкою на човнах-рабелу до складів у Віла-Нова-ді-Гая.",
    "During the 17th-century wars the English lost access to French wine and bought Douro wines, adding brandy so they survived the sea voyage. In 1756 the Marquis of Pombal defined the Douro region, one of the world’s first legally demarcated wine regions. Casks travelled downriver on rabelo boats to the lodges of Vila Nova de Gaia.",
    "Privés de vins français par les guerres du XVIIe siècle, les Anglais achètent les vins du Douro et y ajoutent de l’eau-de-vie pour le voyage. En 1756, le marquis de Pombal délimite le Douro, l’une des premières régions viticoles délimitées au monde. Les fûts descendent le fleuve sur des rabelos jusqu’aux chais de Vila Nova de Gaia."
  ],
  process: [
    { n: ["Збір", "Harvest", "Vendange"], d: ["Терасові виноградники на сланці над річкою Дору.", "Terraced schist vineyards above the Douro river.", "Vignes en terrasses sur schiste au-dessus du Douro."] },
    { n: ["Вичавлювання", "Treading", "Foulage"], d: ["Традиційно ногами в кам’яних чанах-лагарах.", "Traditionally by foot in stone lagares.", "Traditionnellement au pied dans des lagares en pierre."] },
    { n: ["Кріплення", "Fortification", "Mutage"], d: ["Посеред бродіння додають aguardente (~77%): дріжджі гинуть, цукор лишається.", "Halfway through fermentation aguardente (~77%) is added: yeast dies, sugar remains.", "À mi-fermentation on ajoute l’aguardente (~77 %) : les levures meurent, le sucre reste."] },
    { n: ["Витримка", "Ageing", "Vieillissement"], d: ["У великих чанах (Ruby) або малих бочках-піпах (Tawny) у Гаї.", "In large vats (Ruby) or small pipes (Tawny) in Gaia.", "En grands foudres (ruby) ou en petites pipas (tawny) à Gaia."] }
  ],
  types: [
    { n: ["Ruby", "Ruby", "Ruby"], d: ["Молодий і фруктовий, витримка у великих чанах.", "Young and fruity, aged in large vats.", "Jeune et fruité, élevé en grands foudres."] },
    { n: ["Tawny", "Tawny", "Tawny"], d: ["Окислювальна витримка в малих бочках: горіхи, карамель; 10, 20, 30, 40 років.", "Oxidative ageing in small casks: nuts and caramel; 10, 20, 30, 40 years.", "Vieillissement oxydatif en petits fûts : noix, caramel ; 10, 20, 30, 40 ans."] },
    { n: ["LBV", "LBV", "LBV"], d: ["Вино одного року, 4–6 років у бочці.", "Wine from a single year, 4–6 years in cask.", "Vin d’une seule année, 4 à 6 ans en fût."] },
    { n: ["Vintage", "Vintage", "Vintage"], d: ["Лише в найкращі роки: 2 роки в бочці, десятиліття в пляшці.", "Only in the best years: 2 years in cask, decades in bottle.", "Seulement les grandes années : 2 ans en fût, des décennies en bouteille."] },
    { n: ["Білий і рожевий", "White & rosé", "Blanc et rosé"], d: ["Для аперитиву, часто з тоніком.", "For aperitifs, often with tonic.", "Pour l’apéritif, souvent avec du tonic."] }
  ],
  regions: [
    { n: ["Сіма-Корго (Піньяу)", "Cima Corgo (Pinhão)", "Cima Corgo (Pinhão)"], c: [-7.55, 41.19], d: ["Серце регіону, найкращі кінти.", "The heart of the region and its best quintas.", "Le cœur de la région, les meilleures quintas."] },
    { n: ["Дору-Суперіор", "Douro Superior", "Douro Superior"], c: [-7.1, 41.1], d: ["Найспекотніша і найдикіша частина.", "The hottest and wildest part.", "La partie la plus chaude et sauvage."] },
    { n: ["Віла-Нова-ді-Гая", "Vila Nova de Gaia", "Vila Nova de Gaia"], c: [-8.61, 41.13], d: ["Склади-ложі, де портвейн витримують і продають.", "The lodges where port is aged and sold.", "Les chais où le porto vieillit et se vend."] }
  ],
  houses: [
    { n: "Taylor’s", y: "1692", r: ["Гая", "Gaia", "Gaia"], p: 1, d: ["Один із найстаріших домів; еталон Vintage Port.", "One of the oldest houses and a Vintage Port benchmark.", "L’une des plus anciennes maisons, référence du vintage."] },
    { n: "Graham’s", y: "1820", r: ["Гая", "Gaia", "Gaia"], p: 1, d: ["Насичений, солодший стиль родини Сімінгтон.", "A rich, sweeter style from the Symington family.", "Un style riche et plus doux, famille Symington."] },
    { n: "Sandeman", y: "1790", r: ["Гая", "Gaia", "Gaia"], p: 1, d: ["Силует «Дона» в плащі — один із перших винних логотипів.", "The caped “Don” silhouette is one of the first wine logos.", "La silhouette du « Don » en cape, l’un des premiers logos du vin."] },
    { n: "Fonseca", y: "1815", r: ["Гая", "Gaia", "Gaia"], p: 1, d: ["Потужні, фруктові портвейни.", "Powerful, fruit-driven ports.", "Des portos puissants et fruités."] },
    { n: "Niepoort", y: "1842", r: ["Гая", "Gaia", "Gaia"], p: 0, d: ["Незалежна сім’я; новатор і в сухих винах Дору.", "An independent family, also a pioneer of dry Douro wines.", "Famille indépendante, pionnière aussi des vins secs du Douro."] },
    { n: "Kopke", y: "1638", r: ["Гая", "Gaia", "Gaia"], p: 0, d: ["Найстаріший портвейновий дім, майстер Colheita.", "The oldest port house, a master of Colheita.", "La plus ancienne maison de porto, maître du colheita."] }
  ]
},
{
  id: "sake", cat: "brew", glass: "cup", color: "#D9CFA8", abv: "14–17%",
  name: ["Саке", "Sake", "Saké"],
  base: ["Рис, вода, кодзі", "Rice, water, koji", "Riz, eau, koji"],
  summary: [
    "Японський напій з рису, що бродить завдяки грибу кодзі та дріжджам одночасно. Технологією ближчий до пива, смаком — до вина.",
    "A Japanese rice drink fermented by koji mould and yeast at the same time. Brewed like beer, it drinks more like wine.",
    "Boisson japonaise de riz fermentée à la fois par le koji et les levures. Brassée comme une bière, elle se boit comme un vin."
  ],
  history: [
    "Рисове бродіння в Японії відоме понад тисячу років; спершу саке робили при храмах і дворі. У період Едо саке з Нади (Кобе) і Фусімі (Кіото) стали еталоном завдяки чистій воді. 1904 року відкрили державний інститут пивоваріння, а 1946-го в пивоварні Masumi знайшли дріжджі №7, якими досі користується пів країни.",
    "Rice brewing in Japan goes back more than a thousand years; sake was first made at temples and the court. In the Edo period sake from Nada (Kobe) and Fushimi (Kyoto) became the benchmark thanks to their pure water. A national brewing institute opened in 1904, and in 1946 yeast No. 7, still used by half the country, was found at the Masumi brewery.",
    "Le brassage du riz au Japon remonte à plus de mille ans ; le saké se faisait d’abord dans les temples et à la cour. À l’époque d’Edo, les sakés de Nada (Kobe) et Fushimi (Kyoto) font référence grâce à leur eau pure. Un institut national ouvre en 1904, et en 1946 la levure n° 7, encore utilisée par la moitié du pays, est découverte chez Masumi."
  ],
  process: [
    { n: ["Шліфування", "Polishing", "Polissage"], d: ["Рис полірують: залишок зерна (seimaibuai) 70% і менше. Чим менше, тим ароматніше.", "Rice is polished: the remaining grain (seimaibuai) is 70% or less. The lower, the more aromatic.", "Le riz est poli : il en reste 70 % ou moins (seimaibuai). Plus c’est bas, plus c’est aromatique."] },
    { n: ["Кодзі", "Koji", "Koji"], d: ["Гриб Aspergillus oryzae на пропареному рисі перетворює крохмаль на цукор.", "Aspergillus oryzae mould on steamed rice turns starch into sugar.", "La moisissure Aspergillus oryzae sur riz vapeur transforme l’amidon en sucre."] },
    { n: ["Паралельне бродіння", "Parallel fermentation", "Fermentation parallèle"], d: ["Цукроутворення й бродіння йдуть одночасно, тож без перегонки досягають 18–20%.", "Saccharification and fermentation happen together, reaching 18–20% without distillation.", "Saccharification et fermentation ont lieu ensemble : 18–20 % sans distillation."] },
    { n: ["Пресування", "Pressing", "Pressurage"], d: ["Брагу пресують, відділяючи саке від осаду (sake kasu).", "The mash is pressed to separate sake from the lees (sake kasu).", "Le moût est pressé pour séparer le saké des lies (sake kasu)."] },
    { n: ["Пастеризація", "Pasteurisation", "Pasteurisation"], d: ["Зазвичай двічі пастеризують і витримують близько 6 місяців.", "Usually pasteurised twice and rested for about 6 months.", "Généralement pasteurisé deux fois et reposé environ 6 mois."] }
  ],
  types: [
    { n: ["Junmai", "Junmai", "Junmai"], d: ["Лише рис, вода і кодзі, без доданого спирту.", "Only rice, water and koji, with no added alcohol.", "Uniquement riz, eau et koji, sans alcool ajouté."] },
    { n: ["Honjozo", "Honjozo", "Honjozo"], d: ["Додано трохи спирту для легкості.", "A little alcohol added for lightness.", "Un peu d’alcool ajouté pour la légèreté."] },
    { n: ["Ginjo", "Ginjo", "Ginjo"], d: ["Рис відшліфовано до 60% і менше; фруктовий аромат.", "Rice polished to 60% or less; fruity aroma.", "Riz poli à 60 % ou moins ; arôme fruité."] },
    { n: ["Daiginjo", "Daiginjo", "Daiginjo"], d: ["До 50% і менше; найвишуканіший стиль.", "50% or less; the most refined style.", "50 % ou moins ; le style le plus raffiné."] },
    { n: ["Nigori", "Nigori", "Nigori"], d: ["Нефільтроване, мутне, злегка солодке.", "Unfiltered, cloudy and slightly sweet.", "Non filtré, trouble, légèrement doux."] },
    { n: ["Namazake", "Namazake", "Namazake"], d: ["Непастеризоване, свіже, тримати в холоді.", "Unpasteurised and fresh; keep it cold.", "Non pasteurisé et frais ; à garder au froid."] }
  ],
  regions: [
    { n: ["Ніїгата", "Niigata", "Niigata"], c: [139.02, 37.9], d: ["Сніг і м’яка вода: чисте, сухе саке.", "Snow and soft water: clean, dry sake.", "Neige et eau douce : saké net et sec."] },
    { n: ["Нада, Хього", "Nada, Hyōgo", "Nada, Hyōgo"], c: [135.25, 34.72], d: ["Жорстка вода «міямідзу» і найбільше виробництво країни.", "Hard miyamizu water and Japan’s largest output.", "Eau dure miyamizu et première production du pays."] },
    { n: ["Фусімі, Кіото", "Fushimi, Kyoto", "Fushimi, Kyoto"], c: [135.76, 34.93], d: ["М’яка вода, ніжне, округле саке.", "Soft water and gentle, rounded sake.", "Eau douce, saké tendre et rond."] },
    { n: ["Ямаґуті", "Yamaguchi", "Yamaguchi"], c: [131.47, 34.18], d: ["Батьківщина Dassai.", "The home of Dassai.", "Le berceau de Dassai."] }
  ],
  houses: [
    { n: "Dassai (Asahi Shuzo)", y: "1948", r: ["Ямаґуті", "Yamaguchi", "Yamaguchi"], p: 1, d: ["Шліфує рис аж до 23%; лише junmai daiginjo.", "Polishes rice down to 23%; junmai daiginjo only.", "Polit le riz jusqu’à 23 % ; uniquement du junmai daiginjo."] },
    { n: "Gekkeikan", y: "1637", r: ["Фусімі", "Fushimi", "Fushimi"], p: 1, d: ["Одна з найстаріших компаній світу.", "One of the oldest companies in the world.", "L’une des plus anciennes entreprises du monde."] },
    { n: "Hakkaisan", y: "1922", r: ["Ніїгата", "Niigata", "Niigata"], p: 1, d: ["Чисте сухе саке з гірською талою водою.", "Clean, dry sake made with mountain snowmelt.", "Saké net et sec à l’eau de fonte des neiges."] },
    { n: "Kubota (Asahi-Shuzo)", y: "1830", r: ["Ніїгата", "Niigata", "Niigata"], p: 1, d: ["Символ стилю «тандей карайкучі» — легке й сухе.", "The icon of the tanrei karakuchi light, dry style.", "L’icône du style tanrei karakuchi, léger et sec."] },
    { n: "Masumi", y: "1662", r: ["Наґано", "Nagano", "Nagano"], p: 0, d: ["Тут знайшли дріжджі №7, якими користується пів Японії.", "Where yeast No. 7, used by half of Japan, was found.", "Là où fut découverte la levure n° 7, utilisée par la moitié du Japon."] },
    { n: "Tedorigawa (Yoshida Shuzo)", y: "1870", r: ["Ісікава", "Ishikawa", "Ishikawa"], p: 0, d: ["Майстерне ямахай-саке з природною кислотністю.", "Masterful yamahai sake with natural acidity.", "Saké yamahai maîtrisé, à l’acidité naturelle."] }
  ]
},
{
  id: "beer", cat: "brew", glass: "pint", color: "#D3952B", abv: "3–12%",
  name: ["Пиво", "Beer", "Bière"],
  base: ["Солод, хміль, вода, дріжджі", "Malt, hops, water, yeast", "Malt, houblon, eau, levure"],
  summary: [
    "Зброджене солодове сусло з хмелем. Головний поділ — ель (верхове бродіння) і лагер (низове).",
    "Fermented malt wort with hops. The main divide is ale (top-fermented) and lager (bottom-fermented).",
    "Moût de malt houblonné et fermenté. La grande division : ale (fermentation haute) et lager (fermentation basse)."
  ],
  history: [
    "Пиво варили ще в Месопотамії 5000 років тому, а робітникам видавали пивний пайок. У середньовіччі пивоварили монастирі. Баварський «Закон про чистоту» 1516 року дозволив лише воду, ячмінь і хміль — про дріжджі тоді не знали. 1842 року в Пльзені зварили перший золотистий пілснер, і світ перейшов на світлий лагер.",
    "Beer was brewed in Mesopotamia 5,000 years ago, and workers were paid in beer rations. In the Middle Ages monasteries brewed. The Bavarian Purity Law of 1516 allowed only water, barley and hops; yeast was not yet understood. In 1842 the first golden pilsner was brewed in Plzeň, and the world turned to pale lager.",
    "On brassait déjà la bière en Mésopotamie il y a 5 000 ans, et les ouvriers recevaient des rations de bière. Au Moyen Âge, les monastères brassaient. La loi de pureté bavaroise de 1516 n’autorisait qu’eau, orge et houblon ; la levure était encore inconnue. En 1842, la première pils dorée naît à Plzeň et le monde adopte la lager blonde."
  ],
  process: [
    { n: ["Солодування", "Malting", "Maltage"], d: ["Ячмінь пророщують і сушать; що сильніше обсмажують, то темніше пиво.", "Barley is sprouted and dried; the darker the roast, the darker the beer.", "L’orge est germée et séchée ; plus la torréfaction est forte, plus la bière est sombre."] },
    { n: ["Затирання", "Mashing", "Empâtage"], d: ["Солод у гарячій воді віддає цукри — так виходить сусло.", "Malt in hot water releases sugars to make wort.", "Le malt dans l’eau chaude libère ses sucres : c’est le moût."] },
    { n: ["Варіння з хмелем", "Boiling with hops", "Ébullition et houblonnage"], d: ["Сусло кип’ятять з хмелем, який дає гіркоту й аромат.", "Wort is boiled with hops for bitterness and aroma.", "Le moût bout avec le houblon pour l’amertume et l’arôme."] },
    { n: ["Бродіння", "Fermentation", "Fermentation"], d: ["Ель — верхові дріжджі при 15–24 °C; лагер — низові при 7–13 °C.", "Ale uses top-fermenting yeast at 15–24 °C; lager bottom-fermenting at 7–13 °C.", "Ale : levure haute à 15–24 °C ; lager : levure basse à 7–13 °C."] },
    { n: ["Дозрівання", "Conditioning", "Garde"], d: ["Лагер тижнями витримують на холоді (нім. lagern — «зберігати»).", "Lager is cold-aged for weeks (German lagern, “to store”).", "La lager vieillit au froid des semaines (allemand lagern, « stocker »)."] }
  ],
  types: [
    { n: ["Лагер і пілснер", "Lager & pilsner", "Lager et pils"], d: ["Чистий, свіжий, найпоширеніший стиль у світі.", "Clean and crisp, the world’s most common style.", "Net et frais, le style le plus répandu au monde."] },
    { n: ["Ель та IPA", "Ale & IPA", "Ale et IPA"], d: ["IPA — міцний охмелений ель, який британці возили до Індії.", "IPA is a strong, hoppy ale the British shipped to India.", "L’IPA est une ale forte et houblonnée expédiée par les Britanniques en Inde."] },
    { n: ["Стаут і портер", "Stout & porter", "Stout et porter"], d: ["Смажений солод: кава, шоколад.", "Roasted malt: coffee and chocolate.", "Malt torréfié : café, chocolat."] },
    { n: ["Пшеничне", "Wheat beer", "Bière de blé"], d: ["Баварське Weissbier з бананом і гвоздикою, бельгійське Witbier з коріандром і цедрою.", "Bavarian Weissbier with banana and clove; Belgian Witbier with coriander and peel.", "Weissbier bavaroise banane-girofle ; witbier belge coriandre et écorces."] },
    { n: ["Ламбік і кислі", "Lambic & sour", "Lambic et acides"], d: ["Спонтанне бродіння дикими дріжджами; Бельгія.", "Spontaneous fermentation with wild yeast; Belgium.", "Fermentation spontanée aux levures sauvages ; Belgique."] },
    { n: ["Траппістське", "Trappist", "Trappiste"], d: ["Варять у траппістських абатствах під наглядом ченців.", "Brewed in Trappist abbeys under the monks’ supervision.", "Brassée dans des abbayes trappistes sous le contrôle des moines."] }
  ],
  regions: [
    { n: ["Пльзень", "Plzeň", "Plzeň"], c: [13.37, 49.74], d: ["Батьківщина пілснера: м’яка вода, хміль із Жатця.", "The birthplace of pilsner: soft water and Žatec hops.", "Berceau de la pils : eau douce et houblon de Žatec."] },
    { n: ["Баварія", "Bavaria", "Bavière"], c: [11.58, 48.14], d: ["Лагери, пшеничне пиво й Октоберфест.", "Lagers, wheat beer and Oktoberfest.", "Lagers, bières de blé et Oktoberfest."] },
    { n: ["Пайоттенланд", "Pajottenland", "Pajottenland"], c: [4.2, 50.78], d: ["Долина Сенни, де бродять ламбіки.", "The Senne valley where lambics ferment.", "La vallée de la Senne, terre du lambic."] },
    { n: ["Дублін", "Dublin", "Dublin"], c: [-6.29, 53.34], d: ["Столиця стауту.", "The capital of stout.", "La capitale du stout."] },
    { n: ["Бертон-на-Тренті", "Burton upon Trent", "Burton upon Trent"], c: [-1.63, 52.8], d: ["Жорстка вода зробила місто батьківщиною Pale Ale.", "Hard water made it the home of pale ale.", "Son eau dure en a fait le berceau de la pale ale."] }
  ],
  houses: [
    { n: "Pilsner Urquell", y: "1842", r: ["Пльзень", "Plzeň", "Plzeň"], p: 1, d: ["Перший у світі пілснер.", "The world’s first pilsner.", "La première pils du monde."] },
    { n: "Guinness", y: "1759", r: ["Дублін", "Dublin", "Dublin"], p: 1, d: ["Артур Гіннесс підписав оренду пивоварні на 9000 років.", "Arthur Guinness signed a 9,000-year lease on the brewery.", "Arthur Guinness a signé un bail de 9 000 ans pour sa brasserie."] },
    { n: "Weihenstephaner", y: "1040", r: ["Баварія", "Bavaria", "Bavière"], p: 1, d: ["Веде історію від монастирської пивоварні 1040 року.", "Traces its history to a monastery brewery of 1040.", "Fait remonter son histoire à une brasserie monastique de 1040."] },
    { n: "Chimay", y: "1862", r: ["Бельгія", "Belgium", "Belgique"], p: 1, d: ["Траппістське абатство Скурмон: Rouge, Bleue, Triple.", "The Trappist abbey of Scourmont: Red, Blue, Triple.", "L’abbaye trappiste de Scourmont : Rouge, Bleue, Triple."] },
    { n: "Cantillon", y: "1900", r: ["Брюссель", "Brussels", "Bruxelles"], p: 0, d: ["Остання ламбікова пивоварня Брюсселя і водночас музей.", "Brussels’ last lambic brewery, also a working museum.", "Dernière brasserie de lambic à Bruxelles, aussi musée vivant."] },
    { n: "Schlenkerla", y: "1405", r: ["Бамберг", "Bamberg", "Bamberg"], p: 0, d: ["Копчене пиво (Rauchbier) з таверни, відомої з 1405 року.", "Smoked Rauchbier from a tavern first recorded in 1405.", "Rauchbier fumée d’une taverne mentionnée dès 1405."] },
    { n: "Westvleteren", y: "1838", r: ["Бельгія", "Belgium", "Belgique"], p: 0, d: ["Найрідкісніше траппістське пиво: продають лише в абатстві.", "The rarest Trappist beer, sold only at the abbey.", "La trappiste la plus rare, vendue uniquement à l’abbaye."] }
  ]
}
];
