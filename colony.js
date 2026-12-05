/*@COLONY
{
 "major": "36",
 "fields": [
  {
   "g": "Рабочие",
   "id": "maxWorkers",
   "l": "Рабочих на первом этапе (без носильщиков)",
   "h": "Больше этого числа спавн рабочих не делает.",
   "d": 6,
   "min": 1,
   "max": 30
  },
  {
   "g": "Рабочие",
   "id": "smallUntil",
   "l": "Маленькие рабочие, пока их не больше",
   "h": "Пока рабочих столько или меньше, спавн делает их из той энергии, что есть, не дожидаясь полных экстеншенов.",
   "d": 3,
   "min": 0,
   "max": 30
  },
  {
   "g": "Рабочие",
   "id": "workerMinSets",
   "l": "Комплектов в рабочем, минимум",
   "h": "С носильщиками: если до нормы не хватает меньше — спавн ждёт, иначе делит недостающее поровну.",
   "d": 3,
   "min": 1,
   "max": 16
  },
  {
   "g": "Рабочие",
   "id": "workerMaxSets",
   "l": "Комплектов WORK+CARRY+MOVE в рабочем, максимум",
   "h": "Один комплект стоит 200 энергии.",
   "d": 5,
   "min": 1,
   "max": 16
  },
  {
   "g": "Рабочие",
   "id": "workBuildSets",
   "l": "С носильщиками: комплектов рабочих, когда есть стройка",
   "h": "Стройка дома или в дальних комнатах базы (режим резерва). Рабочие сверх нормы не исчезают — просто доживают.",
   "d": 10,
   "min": 0,
   "max": 100
  },
  {
   "g": "Рабочие",
   "id": "workRepairSets",
   "l": "С носильщиками: комплектов рабочих, когда только ремонт",
   "h": "Если нечего ни строить, ни чинить — новых рабочих нет, оставшиеся улучшают контроллер.",
   "d": 3,
   "min": 0,
   "max": 100
  },
  {
   "g": "Рабочие",
   "id": "repairPercent",
   "l": "Чинить постройки при прочности ниже, %",
   "h": "Рабочий чинит до полной прочности. Стены и рампарты не трогает.",
   "d": 50,
   "min": 1,
   "max": 100
  },
  {
   "g": "Дороги",
   "id": "roadNew",
   "l": "Очки новой клетке",
   "h": "Сколько получает клетка, когда крип прошёл по ней впервые.",
   "d": 100,
   "min": 1,
   "max": 100000
  },
  {
   "g": "Дороги",
   "id": "roadStep",
   "l": "Очки за каждый проход",
   "h": "Прибавка, когда крип снова прошёл по клетке. Убывание фиксированное: 1 очко за тик.",
   "d": 70,
   "min": 1,
   "max": 100000
  },
  {
   "g": "Дороги",
   "id": "roadThreshold",
   "l": "Порог для дороги",
   "h": "Набрала клетка столько очков, и там закладывается дорога.",
   "d": 5000,
   "min": 1,
   "max": 1000000
  },
  {
   "g": "Дороги",
   "id": "roadKeep",
   "l": "Чинить дорогу, только если её очки не ниже",
   "h": "Очки по дороге копятся так же, как до её постройки. Редко хоженая дорога не чинится, а когда рассыплется — клетка снова копит очки с нуля. Туннели чинятся всегда.",
   "d": 1000,
   "min": 0,
   "max": 1000000
  },
  {
   "g": "Стройка",
   "id": "maxSites",
   "l": "Стройплощадок в комнате одновременно, максимум",
   "h": "Считается отдельно для каждой комнаты. Дороги закладываются, только пока площадок меньше этого числа.",
   "d": 4,
   "min": 1,
   "max": 100
  },
  {
   "g": "Стройка",
   "id": "autoExtensions",
   "l": "Ставить экстеншены сами",
   "h": "Шахматкой вокруг спавна, по одному и только когда в комнате нет ни одной стройплощадки. Сколько всего, решает уровень контроллера.",
   "d": true,
   "b": true
  },
  {
   "g": "Контейнеры и шахтёры",
   "id": "containerFromCap",
   "l": "Строить контейнеры, когда вместимость энергии в комнате не меньше",
   "h": "Спавн и 5 экстеншенов — это 550. Контейнеры ставятся сами: у источников через клетку, у контроллера в 2–4 клетках.",
   "d": 550,
   "min": 0,
   "max": 20000
  },
  {
   "g": "Контейнеры и шахтёры",
   "id": "minersPerSource",
   "l": "Шахтёров на источник",
   "h": "Контейнер ставится только там, где для них всех есть место рядом и с источником, и с контейнером.",
   "d": 2,
   "min": 1,
   "max": 3
  },
  {
   "g": "Носильщики",
   "id": "haulerNormMin",
   "l": "Норма носильщиков в комплектах, минимум",
   "h": "Комплект — одна CARRY и одна MOVE. С этой нормы начинает каждая база; растёт и уменьшается по одному комплекту.",
   "d": 10,
   "min": 1,
   "max": 200
  },
  {
   "g": "Носильщики",
   "id": "haulerMinSets",
   "l": "Комплектов в носильщике, минимум",
   "h": "Если до нормы не хватает меньше — спавн ждёт. Иначе делит недостающее на носильщиков поровну.",
   "d": 3,
   "min": 1,
   "max": 25
  },
  {
   "g": "Носильщики",
   "id": "haulerMaxSets",
   "l": "Комплектов в носильщике, максимум",
   "h": "Один комплект — CARRY+MOVE, 100 энергии.",
   "d": 5,
   "min": 1,
   "max": 25
  },
  {
   "g": "Носильщики",
   "id": "haulerUpPct",
   "l": "Добавить носильщика, если контейнер у источника заполнен больше, %",
   "h": "Хватит одного такого контейнера — но только если самый пустой контейнер заполнен меньше порога ниже.",
   "d": 90,
   "min": 1,
   "max": 100
  },
  {
   "g": "Носильщики",
   "id": "haulerEmptyPct",
   "l": "…и самый пустой контейнер заполнен меньше, %",
   "h": "Если самый пустой полнее — носильщики справляются, норма не растёт. На доставку не влияет.",
   "d": 70,
   "min": 0,
   "max": 100
  },
  {
   "g": "Носильщики",
   "id": "haulerUpWait",
   "l": "Тиков после выхода нового носильщика до следующего",
   "h": "Время, чтобы новый успел внести свой вклад.",
   "d": 40,
   "min": 0,
   "max": 5000
  },
  {
   "g": "Носильщики",
   "id": "haulerDownPct",
   "l": "Отсчёт на уменьшение, если все контейнеры у источников заполнены меньше, %",
   "h": "Между этим порогом и порогом добавления — зона покоя: отсчёт на паузе.",
   "d": 20,
   "min": 0,
   "max": 100
  },
  {
   "g": "Носильщики",
   "id": "haulerDownTicks",
   "l": "Тиков отсчёта до уменьшения",
   "h": "Когда контейнер у источника переполнен, отсчёт сбрасывается в ноль.",
   "d": 80,
   "min": 1,
   "max": 10000
  },
  {
   "g": "Носильщики",
   "id": "samePenalty",
   "l": "Вернул энергию в тот же контейнер: приблизить уменьшение на, тиков",
   "h": "Признак того, что носильщиков больше, чем нужно.",
   "d": 5,
   "min": 0,
   "max": 1000
  },
  {
   "g": "Носильщики",
   "id": "normDownGap",
   "l": "Норма может опуститься ниже того, что есть, на",
   "h": "Норма уменьшается, только пока она не ниже «есть сейчас минус столько». Для носильщиков и дальнобойщиков — в комплектах, для курьеров — в штуках.",
   "d": 3,
   "min": 1,
   "max": 30
  },
  {
   "g": "Карта и сводка",
   "id": "mapEvery",
   "l": "Обновлять карту и сводку раз в столько тиков",
   "h": "Код пишет в сегменты памяти, где стоят крипы, что они делают и сколько энергии в постройках. Сайт забирает это раз в 20 секунд. Расположение построек записывается сразу, как только что-то достроили или разрушили, а прочность — раз в 100 тиков. 0 — не собирать.",
   "d": 4,
   "min": 0,
   "max": 1000
  },
  {
   "g": "Подбор энергии",
   "id": "lootRange",
   "l": "Идти за энергией, если до неё не больше, шагов",
   "h": "Могильные камни, руины и энергия на земле. Шаги считаются по настоящему пути, с обходом стен. Идёт один ближайший свободный рабочий или носильщик.",
   "d": 5,
   "min": 0,
   "max": 50
  },
  {
   "g": "Подбор энергии",
   "id": "lootMin",
   "l": "Идти, только если энергии там не меньше",
   "h": "Вплотную, не сходя с места, крипы забирают любую мелочь — и шахтёры тоже.",
   "d": 50,
   "min": 1,
   "max": 100000
  },
  {
   "g": "Дальние комнаты",
   "id": "thiefMin",
   "l": "Курьеров на колонию, минимум",
   "h": "Колония 1 уровня. Тело — как у рабочего. Копают там и везут в ближайший по пути контейнер базы.",
   "d": 3,
   "min": 1,
   "max": 30
  },
  {
   "g": "Дальние комнаты",
   "id": "thiefUpRate",
   "l": "Добавить курьера, если надо добывать больше, энергии в тик",
   "h": "Остаток энергии источника ÷ тиков до восстановления. В нейтральной комнате источник даёт 5 в тик.",
   "d": 5,
   "min": 0,
   "max": 100,
   "dec": 1
  },
  {
   "g": "Дальние комнаты",
   "id": "thiefDownRate",
   "l": "Отсчёт на уменьшение, если у всех источников меньше, энергии в тик",
   "h": "Между порогами — зона покоя.",
   "d": 4.5,
   "min": 0,
   "max": 100,
   "dec": 1
  },
  {
   "g": "Дальние комнаты",
   "id": "thiefUpWait",
   "l": "Тиков после выхода нового курьера до следующего",
   "h": "",
   "d": 40,
   "min": 0,
   "max": 5000
  },
  {
   "g": "Дальние комнаты",
   "id": "thiefDownTicks",
   "l": "Тиков отсчёта до уменьшения числа курьеров",
   "h": "",
   "d": 80,
   "min": 1,
   "max": 10000
  },
  {
   "g": "Дальние комнаты",
   "id": "claimLead",
   "l": "Клеймер выезжает с запасом, тиков",
   "h": "Режим «Резерв». Новый клеймер спавнится заранее: спавн + дорога + этот запас, чтобы резерв не прерывался.",
   "d": 10,
   "min": 0,
   "max": 500
  },
  {
   "g": "Дальние комнаты",
   "id": "lhaulerStartSets",
   "l": "Дальнобойщики: комплектов на контейнер для начала",
   "h": "Норма в комплектах CARRY+MOVE, своя у каждой дальней комнаты. Размер — от минимума до максимума из раздела «Носильщики».",
   "d": 5,
   "min": 1,
   "max": 50
  },
  {
   "g": "Дальние комнаты",
   "id": "lhaulerUpPct",
   "l": "Дальнобойщики: +1 комплект, если контейнер там полнее, %",
   "h": "Но не растёт, если все контейнеры базы тоже полнее этого порога.",
   "d": 90,
   "min": 1,
   "max": 100
  },
  {
   "g": "Дальние комнаты",
   "id": "lhaulerUpWait",
   "l": "Тиков после выхода нового дальнобойщика до следующего",
   "h": "",
   "d": 40,
   "min": 0,
   "max": 5000
  },
  {
   "g": "Дальние комнаты",
   "id": "lhaulerDownPct",
   "l": "Дальнобойщики: отсчёт на −1 комплект, если все контейнеры там ниже, %",
   "h": "",
   "d": 20,
   "min": 0,
   "max": 100
  },
  {
   "g": "Дальние комнаты",
   "id": "lhaulerDownTicks",
   "l": "Тиков отсчёта до уменьшения у дальнобойщиков",
   "h": "",
   "d": 80,
   "min": 1,
   "max": 10000
  },
  {
   "g": "Исследователи",
   "id": "researchers",
   "l": "Исследователей на базу (по умолчанию)",
   "h": "Тело как у шахтёра. Появляются, когда есть контейнер у контроллера; стоят рядом с ним, берут из него энергию и только улучшают контроллер. Смена заранее, как у шахтёров. 0 — не делать. У каждой базы можно задать своё число — во вкладке «Сводка», в карточке базы.",
   "d": 3,
   "min": 0,
   "max": 10
  }
 ],
 "say": {
  "harvest": [
   "⛏",
   "Копает энергию у источника"
  ],
  "fill": [
   "🪂",
   "Несёт энергию в спавн или экстеншены"
  ],
  "build": [
   "⚒",
   "Строит"
  ],
  "repair": [
   "🔧",
   "Чинит"
  ],
  "upgrade": [
   "🔬",
   "Улучшает контроллер"
  ],
  "take": [
   "🚚",
   "Берёт энергию из контейнера"
  ],
  "haul": [
   "🚛",
   "Носильщик везёт энергию в контейнер"
  ],
  "stash": [
   "💼",
   "Шахтёр складывает энергию в контейнер"
  ],
  "loot": [
   "🧺",
   "Подбирает энергию: могильный камень, руины или земля"
  ],
  "wait": [
   "⏳",
   "Ждёт энергию: источник пуст или взять неоткуда"
  ],
  "full": [
   "🈵",
   "Ждёт: и контейнер, и он сам полны — пока не заберут"
  ],
  "travel": [
   "🧭",
   "Едет в другую комнату"
  ],
  "home": [
   "🏠",
   "Везёт добычу на базу"
  ],
  "claim": [
   "🚩",
   "Клеймер держит резерв контроллера"
  ],
  "idle": [
   "❓",
   "Задачи нет"
  ],
  "scout": [
   "🔭",
   "Разведчик смотрит комнату"
  ]
 },
 "rules": [
  {
   "t": "Старт: контроллер 1 уровня",
   "h": "<p>Энергии для спавна только 300 — сам спавн. Есть одни рабочие.</p><ul><li><b>Рабочих</b> держим до {maxWorkers}. Тело: наборы WORK+CARRY+MOVE по 200 энергии, не больше {workerMaxSets} наборов.</li><li>Пока рабочих {smallUntil} или меньше, их делают из той энергии, что есть сейчас. Дальше спавн ждёт полной вместимости, поэтому с каждым экстеншеном новые рабочие крупнее.</li><li><b>Что делает рабочий.</b> Опустев, выбирает, где взять энергию, — ближайшее по пути из подходящего: контейнер, где свободной от брони энергии хватит заполниться целиком (сколько заберёт, он бронирует, и другие это учитывают), или источник со свободным местом, где нет шахтёров. Если у источника пока один шахтёр, туда пускают одного рабочего. Если не подошло ничего — ждёт у ближайшего контейнера. Если у его источника все места заняты, а он ждёт рядом — выбирает заново. Потом по порядку: наполнить спавн и экстеншены → строить ближайшую стройплощадку → чинить постройки слабее {repairPercent}% до полной прочности (кроме стен и рампартов) → улучшать контроллер. Раз в 10 тиков проверяет, не опустели ли спавн и экстеншены.</li><li><b>Тесно у цели.</b> Если на одну цель (контроллер, стройку, ремонт) работают трое и больше, те, кто уже работает, по клетке подходят ближе, вплоть до вплотную, — так новые сзади тоже дотягиваются. Работа при этом не прерывается.</li><li><b>Не мешать у источника.</b> Набрав энергию, рабочий первым делом отходит от источника на клетку, ближе к своей работе (можно и на контейнер). Работать вплотную к источнику он не будет: по дороге к работе клетки рядом с источниками для него «тяжёлые», и останавливается он подальше.</li><li><b>Дороги.</b> Каждый раз, когда крип проходит клетку (а не работает на ней), клетка получает очки: впервые {roadNew}, потом по {roadStep} за каждый проход. Каждый тик клетка теряет 1 очко. Набрала {roadThreshold} — там закладывается дорога, если в комнате меньше {maxSites} стройплощадок и на клетке нет флажка ban.</li><li><b>Ремонт дорог по нужде.</b> Очки копятся и на готовой дороге. Если они ниже {roadKeep}, по дороге ходят редко — её не чинят. Рассыплется — клетка начнёт копить очки заново. Туннели чинятся всегда.</li><li><b>Без дела (❓)</b> крип (кроме шахтёра) сходит с дороги и отходит от контейнеров и источников; под ним очки не копятся.</li></ul>"
  },
  {
   "t": "Контроллер 2 уровня: экстеншены",
   "h": "<p>Игра разрешает 5 экстеншенов (на 3 уровне — 10, на 4-м — 20). Каждый добавляет 50 к вместимости.</p><ul><li>Если в настройках включено, код ставит их сам: шахматкой вокруг спавна, по диагонали к уже стоящим, не вплотную к источникам и контроллеру. Дорогу на месте экстеншена сносит.</li><li><b>Большие постройки по одной:</b> экстеншены, контейнеры и туннели закладываются, только когда в комнате нет ни одной стройплощадки. Проверка раз в 10 тиков.</li><li>Пока экстеншены строятся, рабочие ждут полной вместимости для нового рабочего. Достроили все 5 — вместимость 550, рабочие получаются крупнее.</li></ul>"
  },
  {
   "t": "Вместимость {containerFromCap}: контейнеры",
   "h": "<p>Порядок стройки: экстеншены → контейнеры у всех источников → туннели → контейнер у контроллера.</p><ul><li><b>У источника</b> контейнер стоит через клетку. Код выбирает клетку, где рядом и с источником, и с контейнером есть {minersPerSource} мест для шахтёров, а если такой нет — где мест больше всего. При равенстве — ближе к спавну по пути (стены обходит, болото в 5 раз тяжелее равнины, дорога легче).</li><li><b>Туннели.</b> Если у источника мест меньше {minersPerSource}, после контейнеров у всех источников код строит дорогу на клетке стены рядом с источником и контейнером. Это дорого: около 15 000 энергии.</li><li><b>У контроллера</b> контейнер стоит в 2–4 клетках от него, там, откуда путь до ближайшего контейнера у источника короче всего.</li></ul>"
  },
  {
   "t": "Шахтёры",
   "h": "<ul><li>Появляются, только когда готов их контейнер. Сколько: {minersPerSource} на источник, но не больше, чем есть мест.</li><li>Тело: 4 WORK, 2 CARRY, 1 MOVE (550 энергии), а если вместимость 600 и больше — 2 MOVE.</li><li>Стоит между источником и контейнером, копает и складывает в контейнер. Копает, только если добытое целиком поместится в него, а в контейнер скидывает заранее — так энергия не падает на землю. Не копает, только когда контейнер полон и в шахтёре нет места на один удар — тогда ждёт (🈵), пока из контейнера заберут. Если источник пуст — скидывает всё в контейнер и ждёт восстановления (⏳). Если контейнер слабее {repairPercent}% — сначала чинит его.</li><li><b>Смена заранее:</b> новый шахтёр начинает спавниться так, чтобы прийти, когда старый умрёт: время спавна (3 тика на часть тела) плюс дорога. На это время спавн забронирован: другой крип не начнёт спавниться, если не успеет закончить до смены.</li><li>Рабочие не копают у источника, где есть шахтёры.</li></ul>"
  },
  {
   "t": "Два контейнера: носильщики",
   "h": "<ul><li>Появляются, когда в комнате любые 2 контейнера. Тело — комплекты CARRY+MOVE по 100 энергии.</li><li><b>Норма считается в комплектах</b>, у каждой базы своя, начинается с {haulerNormMin}.</li><li><b>Спавн:</b> если до нормы не хватает меньше {haulerMinSets} комплектов — ждёт. Иначе делит недостающее поровну на носильщиков от {haulerMinSets} до {haulerMaxSets} комплектов (не хватает 7 — 4 и 3; 11 — 4, 4 и 3).</li><li><b>Работа:</b> берут энергию из самого полного контейнера, везут сначала в спавн и экстеншены, потом в самый пустой контейнер. Если носильщик везёт в контейнер, а спавн или экстеншены опустели, — разворачивается к ним. Каждый записывает, сколько везёт или заберёт, и остальные это учитывают.</li><li><b>Заправка</b> (спавн и экстеншены): носильщик бронирует цепочку ближайших пустых на всю энергию, что везёт, — другие туда не едут. Рабочие, когда заправляют, — так же.</li><li><b>Попутно рабочим:</b> носильщик, везущий в контейнер, по пути отдаёт энергию рабочему, рядом с которым проезжает (кому больше влезет), — сколько тому влезет. Кто везёт в спавн или экстеншены — не отдаёт. Рабочим без дела и с полным запасом не отдаёт.</li><li><b>Рост нормы +1 комплект:</b> хоть один контейнер у источника полнее {haulerUpPct}% и при этом самый пустой контейнер меньше {haulerEmptyPct}% — значит, довозить не успевают. Не раньше чем через {haulerUpWait} тиков после выхода нового носильщика. Отсчёт на уменьшение при этом сбрасывается.</li><li><b>Уменьшение −1 комплект:</b> все контейнеры у источников ниже {haulerDownPct}% — идёт отсчёт, через {haulerDownTicks} тиков норма уменьшается (не ниже {haulerNormMin}). В остальных случаях — зона покоя: отсчёт на паузе. Лишних никто не убивает: просто замена придёт меньше или не придёт.</li><li><b>Простой:</b> каждый носильщик, стоящий с ❓, добавляет 1 тик к отсчёту на уменьшение — тоже и у курьеров, и у дальнобойщиков.</li><li><b>Не ниже «есть минус {normDownGap}»:</b> норма может опуститься ниже того, что есть сейчас, не больше чем на {normDownGap}. Дальше — ждём, пока кто-то умрёт, и отсчёт начинается заново. Так же у курьеров и дальнобойщиков.</li><li>Носильщик вернул энергию в тот же контейнер, откуда взял, — отсчёт на уменьшение продвигается на {samePenalty} тиков.</li><li><b>Рабочие при носильщиках</b> считаются в комплектах WORK+CARRY+MOVE: есть стройка (дома или в дальних комнатах базы) — {workBuildSets}, только ремонт — {workRepairSets}, иначе новых нет. Размер рабочего — от {workerMinSets} до {workerMaxSets} комплектов. Они строят, чинят, а без дела улучшают контроллер. Если не осталось ни одного носильщика, рабочие снова наполняют спавн и экстеншены.</li></ul>"
  },
  {
   "t": "Исследователи",
   "h": "<ul><li>Появляются, когда построен контейнер у контроллера (и в комнате есть носильщики). По умолчанию их {researchers} на базу, а в «Сводке» у каждой базы можно задать своё число. Тело как у шахтёра.</li><li>Если в контейнере у контроллера энергии меньше половины, новых не спавнят (и смену тоже), и спавн под них не бронируется.</li><li>Стоят вплотную к контейнеру контроллера, берут из него энергию и только улучшают контроллер. Энергии нет — ждут (⏳).</li><li><b>Цепочка.</b> Кто вплотную к контейнеру — берёт из него. Каждый передаёт вперёд, тому, у кого меньше двух доз: первый — 5 доз, второй — 4, третий — 3, четвёртый — 2; пятый только получает. Доза — энергия на один тик улучшения. Передача идёт одновременно с улучшением.</li><li><b>Подбор.</b> Что лежит вплотную (на земле, в надгробии, в руинах) — подбирают, не сходя с места. В тик подбора из контейнера не берут: подобрать важнее, контейнер подождёт.</li><li><b>Место.</b> Если новому не хватает места у контейнера, цепочка сдвигается к контроллеру: каждый шагает на клетку ближе, не отрываясь от соседа, а новый встаёт на освободившееся место. При многих исследователях они могут обступить контроллер. Рабочим место не уступают.</li><li><b>Обрыв цепочки.</b> Если исследователю не от кого получить энергию (не так встал или сосед умер), он каждый тик шагает на клетку ближе к контейнеру — пока снова не окажется в цепочке. Шагает только туда, откуда достаёт до контроллера, и не на чужие места.</li><li>Смена заранее, как у шахтёров: спавн + дорога. Спавн бронируется под смену.</li></ul>"
  },
  {
   "t": "Подбор брошенной энергии",
   "h": "<ul><li>Энергия остаётся в могильных камнях (камень держится 5 тиков на часть тела погибшего крипа), в руинах разрушенных построек (500 тиков) и на земле (понемногу испаряется).</li><li><b>Вплотную</b> любой крип забирает любую мелочь, не сходя с места. Шахтёры — только так, со своего места.</li><li><b>Пешком:</b> если энергии не меньше {lootMin} и до неё не больше {lootRange} шагов по настоящему пути, за ней идёт один ближайший свободный рабочий или носильщик. Остальные считают её занятой. Потом он возвращается к своей работе.</li></ul>"
  },
  {
   "t": "Колонии",
   "h": "<p>Нажми на название комнаты на карте — меню: «Колония» и с какой базы, или «Забросить». Колонии одной базы идут по очереди назначения.</p><ul><li><b>Разведчик</b> — одна часть MOVE, один на базу. Идёт в следующую неразведанную колонию, становится в стороне. Нет врагов — колония 1 уровня; есть — комната краснеет.</li><li>Разведчик идёт дальше, когда в колонию 1 уровня курьеры довезли первую энергию, или когда в колонию 2 уровня пришли шахтёры (они тоже видят комнату). Когда разведывать нечего — перепроверяет красные комнаты.</li><li><b>1 уровень — курьеры</b> (тело как у рабочего, минимум {thiefMin}): копают там и везут в ближайший по пути контейнер базы. Число саморегулируется: остаток энергии источника ÷ тиков до восстановления больше {thiefUpRate} — +1 курьер (не раньше {thiefUpWait} тиков после выхода нового); у всех источников меньше {thiefDownRate} — через {thiefDownTicks} тиков −1. Дорог там нет.</li><li><b>2 уровень — стройка.</b> Только одна колония базы за раз, когда вместимость базы позволяет клеймера (650) и прошлая стройка уже везёт энергию дальнобойщиками. Шахтёры: к источнику без контейнера — один, он ставит и строит контейнер; с контейнером — сколько мест, до {minersPerSource}. Клеймер (CLAIM+MOVE) держит резерв, смена заранее: спавн + дорога + {claimLead} тиков. Оставшиеся курьеры помогают строить.</li><li><b>3 уровень</b> — у всех источников контейнеры и клеймер резервирует. <b>Дальнобойщики</b> берут только из контейнеров колонии и везут в ближайший контейнер базы. Норма в комплектах: {lhaulerStartSets} на контейнер; +1, если контейнер там полнее {lhaulerUpPct}% (и не все контейнеры базы полны), не раньше {lhaulerUpWait} тиков после нового; −1, если все там ниже {lhaulerDownPct}% {lhaulerDownTicks} тиков.</li><li><b>Красная</b> — разведчик видел врага (любой чужой крип). Туда никого не шлют, пока в меню не нажать «Разрешить курьеров» — тогда оранжевая, только 1 уровень. «Развивать дальше» убирает предупреждения — обычная жёлтая колония.</li><li><b>Забросить:</b> курьеры становятся рабочими базы, дальнобойщики — носильщиками, шахтёры и клеймер идут на переработку в спавн.</li><li><b>Дороги</b> в колонии строятся по обычным правилам тепла, когда стоят контейнеры. Если там стройка или дороги слабее {repairPercent}% — туда уезжает один рабочий базы (если их хотя бы двое).</li><li>Спавн для колоний — только когда база укомплектована (шахтёры, носильщики, исследователи, рабочие).</li></ul>"
  },
  {
   "t": "Статистика источников",
   "h": "<ul><li><b>Цикл</b> — от одного восстановления источника до следующего (обычно 300 тиков после начала копки, плюс время, пока полный источник никто не трогал).</li><li><b>Добыча в тик</b> = выкопано за цикл ÷ длина цикла. <b>Потолок</b> — запас источника ÷ 300: в своей или забронированной комнате 3000 ÷ 300 = 10, в нейтральной 1500 ÷ 300 = 5.</li><li><b>Упущено</b> — сколько энергии оставалось, когда источник восстановился. <b>Простой</b> — сколько тиков источник стоял пустым.</li><li>Всё — среднее за последние 10 циклов (пока их меньше — за те, что есть). Засчитываются только циклы, которые код видел целиком: в комнате без обзора они пропадают.</li><li>Смотри в подсказке источника на карте и в «Сводке» у каждой базы.</li><li><b>Стрелка</b> рядом с добычей в «Сводке»: как изменилась средняя после последнего цикла. Зелёная ▲ — выросла, красная ▼ — упала (рядом — какой была); серое «=» — не изменилась.</li></ul>"
  },
  {
   "t": "Очередь спавна",
   "h": "<ol style=\"margin:8px 0;padding-left:20px\"><li>Не осталось ни рабочих, ни носильщиков — сразу маленький рабочий из того, что есть.</li><li>Шахтёры (с заранней сменой).</li><li>Носильщики до нормы.</li><li>Исследователи (с заранней сменой).</li><li>Рабочие до нормы.</li><li>Дальние комнаты: клеймер, шахтёры, разведчик, клеймер, шахтёры, дальнобойщики или курьеры.</li></ol>"
  },
  {
   "t": "Общее",
   "h": "<ul><li>Спавны нумеруются сами: первый — база 1. Номер понадобится для флажков вроде res1.</li><li>Карта и сводка пишутся в память раз в {mapEvery} тиков, расположение построек — сразу при изменении, прочность — раз в 100 тиков.</li></ul>"
  }
 ]
}
@COLONY*/
// Колония для Screeps, модуль main. Версия приложения /*VER*/.
// Код собран приложением «Колония». Настройки меняй там, а не здесь.
const CFG = /*CFG*/;
const CODE_VER = '/*VER*/';

const SAY = { harvest: '⛏', fill: '🪂', build: '⚒', repair: '🔧', upgrade: '🔬', idle: '❓', take: '🚚', haul: '🚛', stash: '💼', loot: '🧺', wait: '⏳', full: '🈵', travel: '🧭', home: '🏠', claim: '🚩', scout: '🔭' };
const MEM_VER = 1;

module.exports.loop = function () {
  // Один раз при переходе на этот код стираем память старого кода
  if (Memory.colonyVer !== MEM_VER) {
    for (const k in Memory) delete Memory[k];
    Memory.colonyVer = MEM_VER;
  }
  if (!Memory.rooms) Memory.rooms = {};
  if (Game.time % 20 === 0) {
    for (const name in Memory.creeps) if (!Game.creeps[name]) delete Memory.creeps[name];
  }
  numberSpawns();

  // Один проход: считаем крипов по базам, шахтёров по контейнерам и брони носильщиков
  const info = {};
  const srcLoad = {};
  const res = { take: {}, give: {} };
  const crowd = {}; // сколько рабочих работает на одну цель
  const ri = {};    // дальние комнаты: кто туда работает
  const remoteInfo = rn => ri[rn] || (ri[rn] = { thieves: 0, thievesOut: 0, thievesIdle: 0, claimers: [], miners: {}, minersHere: 0, lsets: 0, lhaulers: 0, lhaulersOut: 0, lhaulersIdle: 0 });
  const baseInfo = home => info[home] || (info[home] = { workers: 0, workerSets: 0, researchers: [], haulers: 0, haulersOut: 0, haulerSets: 0, haulersIdle: 0, miners: {} });
  for (const name in Game.creeps) {
    const c = Game.creeps[name];
    const m = c.memory;
    if (!m.role) { m.role = 'worker'; m.home = c.room.name; }
    if (m.role === 'thief') m.role = 'courier'; // воры теперь курьеры
    const b = baseInfo(m.home);
    if (m.role === 'worker') {
      b.workers++;
      b.workerSets += c.body.filter(p => p.type === WORK).length; // комплект = WORK + CARRY + MOVE
      if (m.src && !m.full) srcLoad[m.src] = (srcLoad[m.src] || 0) + 1;
      if (m.take && typeof m.take === 'object') res.take[m.take.id] = (res.take[m.take.id] || 0) + m.take.a;
      if (m.full && m.tid && m.task !== 'fill') crowd[m.tid] = (crowd[m.tid] || 0) + 1;
      if (m.task === 'fill') addGive(res, m);
    } else if (m.role === 'hauler') {
      b.haulers++;
      b.haulerSets += c.body.filter(p => p.type === CARRY).length; // комплект = CARRY + MOVE
      if (!c.spawning) b.haulersOut++;
      if (!c.spawning && m.s === 'idle') b.haulersIdle++; // простаивает — приближает уменьшение
      if (m.take) res.take[m.take.id] = (res.take[m.take.id] || 0) + m.take.a;
      addGive(res, m);
    } else if (m.role === 'miner') {
      const ttl = c.spawning ? CREEP_LIFE_TIME : c.ticksToLive;
      if (m.troom) { const x = remoteInfo(m.troom); (x.miners[m.sid] = x.miners[m.sid] || []).push(ttl); if (c.room.name === m.troom) x.minersHere++; }
      else (b.miners[m.cid] = b.miners[m.cid] || []).push(ttl);
    } else if (m.role === 'researcher') {
      b.researchers.push(c.spawning ? CREEP_LIFE_TIME : c.ticksToLive);
    } else if (m.role === 'courier') {
      const x = remoteInfo(m.troom); x.thieves++; if (!c.spawning) x.thievesOut++;
      if (!c.spawning && m.s === 'idle') x.thievesIdle++;
      if (m.src && !m.full) srcLoad[m.src] = (srcLoad[m.src] || 0) + 1;
    } else if (m.role === 'claimer') {
      remoteInfo(m.troom).claimers.push(c.spawning ? CREEP_CLAIM_LIFE_TIME : c.ticksToLive);
    } else if (m.role === 'lhauler') {
      const x = remoteInfo(m.troom); x.lhaulers++; if (!c.spawning) x.lhaulersOut++;
      if (!c.spawning && m.s === 'idle') x.lhaulersIdle++;
      x.lsets += c.body.filter(p => p.type === CARRY).length;
      if (m.take) res.take[m.take.id] = (res.take[m.take.id] || 0) + m.take.a;
    }
  }

  const bases = {};
  for (const name in Game.spawns) {
    const s = Game.spawns[name];
    (bases[s.room.name] = bases[s.room.name] || []).push(s);
  }
  updateColonies(ri);
  updateRemotes(ri);
  if (Game.time % 10 === 0) assignRemoteWorkers();
  for (const roomName in bases) runBase(Game.rooms[roomName], bases[roomName], baseInfo(roomName), ri);
  trackSpawnBusy();

  // Брошенная энергия: могильные камни, руины, земля
  const loot = findLoot();
  if (Game.time % 3 === 0) assignLoot(loot);

  for (const name in Game.creeps) {
    const c = Game.creeps[name];
    if (c.spawning) continue;
    trackStep(c);
    if (c.memory.troom && c.memory.role !== 'scout' && !planned(c.memory.troom) && leaveColony(c)) continue;
    const role = c.memory.role;
    if (role === 'worker') { if (!(c.memory.remote && runRemoteWorker(c)) && !runLoot(c, loot)) runWorker(c, srcLoad, baseInfo(c.memory.home), res, crowd); }
    else if (role === 'miner') { if (c.memory.troom) runRemoteMiner(c, loot, srcLoad); else runMiner(c, loot); }
    else if (role === 'hauler') { if (!runLoot(c, loot)) runHauler(c, res); }
    else if (role === 'courier') { if (!runLoot(c, loot)) runThief(c, loot, srcLoad); }
    else if (role === 'scout') runScout(c, ri);
    else if (role === 'claimer') runClaimer(c);
    else if (role === 'researcher') runResearcher(c, loot);
    else if (role === 'lhauler') { if (!runLoot(c, loot)) runLHauler(c, res); }
  }

  trackSources();
  if (Game.time % 100 === 0) cleanHeat();
  if (CFG.mapEvery > 0) {
    if (!Memory.mapStaticT || Game.time - Memory.mapStaticT >= 100 || Memory.cfgVer !== CODE_VER) writeMapStatic();
    if (Game.time % CFG.mapEvery === 0) writeMap();
  }
};

// ---------- Контейнеры комнаты (считаются раз в тик) ----------

const _conts = {};
function roomContainers(room) {
  const hit = _conts[room.name];
  if (hit && hit.t === Game.time) return hit;
  const all = room.find(FIND_STRUCTURES, { filter: s => s.structureType === STRUCTURE_CONTAINER });
  const sources = room.find(FIND_SOURCES);
  const src = {}, srcList = [];
  for (const s of sources) {
    const c = all.find(c => c.pos.getRangeTo(s) <= 2);
    if (c) { src[s.id] = c; srcList.push(c); }
  }
  const ctrl = room.controller;
  const ctl = ctrl ? all.find(c => !srcList.includes(c) && c.pos.getRangeTo(ctrl) <= 4) || null : null;
  return (_conts[room.name] = { t: Game.time, all, sources, src, srcList, ctl });
}

function fillOf(c) { return c.store[RESOURCE_ENERGY] / (c.store.getCapacity(RESOURCE_ENERGY) || 1); }

// ---------- Базы ----------

function numberSpawns() {
  if (!Memory.spawnNext) Memory.spawnNext = 1;
  for (const name of Object.keys(Game.spawns).sort()) {
    const m = Game.spawns[name].memory;
    if (!m.num) m.num = Memory.spawnNext++;
  }
}

function runBase(room, spawns, b, ri) {
  if (Game.time % 10 === 0) placeBuildings(room, spawns[0]);
  const cc = roomContainers(room);
  const mem = Memory.rooms[room.name] || (Memory.rooms[room.name] = {});
  const haulerStage = cc.all.length >= 2;
  if (haulerStage) updateHaulerNorm(mem, cc, b);

  const spawn = spawns.find(s => !s.spawning);
  if (!spawn) return;
  const num = spawn.memory.num;
  const make = (body, prefix, memory) => {
    if (bodyCost(body) > room.energyAvailable) return;
    spawn.spawnCreep(body, prefix + num + '_' + Game.time.toString(36), { memory: Object.assign({ home: room.name }, memory) });
  };
  // ровно по одному решению спавна за тик

  // 1. Не осталось ни рабочих, ни носильщиков — спасаем колонию маленьким рабочим
  if (b.workers === 0 && b.haulers === 0) {
    const body = workerBody(room.energyAvailable);
    if (body) make(body, 'w', { role: 'worker' });
    return;
  }

  // 2. Шахтёры: смена заранее, с учётом спавна и дороги до места
  let reserve = Infinity; // через сколько тиков спавн понадобится шахтёру
  const mBody = minerBody(room.energyCapacityAvailable);
  for (const src of cc.sources) {
    const c = cc.src[src.id];
    if (!c) continue;
    const need = Math.min(CFG.minersPerSource, minerSpots(room, src, c).length); // столько, сколько есть мест
    if (!need) continue;
    const lead = mBody.length * CREEP_SPAWN_TIME + travelTicks(mem, spawn, c, mBody);
    const ttls = (b.miners[c.id] || []).slice().sort((x, y) => y - x).slice(0, need);
    const due = ttls.length < need ? 0 : ttls[ttls.length - 1] - lead;
    if (due <= 0) { make(mBody, 'm', { role: 'miner', cid: c.id, sid: src.id }); return; }
    reserve = Math.min(reserve, due);
  }
  // Исследователи (улучшают контроллер) — когда есть контейнер у контроллера; смена заранее, как у шахтёров
  let rDue = Infinity;
  const rNeed = researchersFor(num);
  // В контейнере у контроллера меньше половины — исследователей не спавним
  if (haulerStage && cc.ctl && rNeed > 0 && cc.ctl.store[RESOURCE_ENERGY] * 2 >= cc.ctl.store.getCapacity()) {
    const lead = mBody.length * CREEP_SPAWN_TIME + travelTicks(mem, spawn, cc.ctl, mBody);
    const ttls = b.researchers.slice().sort((x, y) => y - x).slice(0, rNeed);
    rDue = ttls.length < rNeed ? 0 : ttls[ttls.length - 1] - lead;
  }
  const fits = body => body.length * CREEP_SPAWN_TIME < Math.min(reserve, rDue > 0 ? rDue : Infinity); // успеет до смены

  // 3. Носильщики: норма в комплектах; не хватает меньше минимума — ждём, иначе делим недостающее поровну
  if (haulerStage) {
    const missing = mem.hSets - b.haulerSets;
    if (missing >= CFG.haulerMinSets) {
      const k = Math.ceil(missing / CFG.haulerMaxSets);
      const sets = Math.min(CFG.haulerMaxSets, Math.max(CFG.haulerMinSets, Math.ceil(missing / k)), Math.floor(room.energyCapacityAvailable / 100));
      if (sets >= 1) {
        const body = haulerBody(sets);
        if (fits(body)) make(body, 'h', { role: 'hauler' });
        return;
      }
    }
  }

  // 3б. Исследователи
  if (rDue <= 0) { make(mBody, 'r', { role: 'researcher' }); return; }

  // 4. Рабочие
  if (!haulerStage) {
    // Первый этап: рабочие делают всё сами, держим до maxWorkers
    if (b.workers < CFG.maxWorkers) {
      const small = b.workers <= CFG.smallUntil;
      const body = workerBody(small ? room.energyAvailable : room.energyCapacityAvailable);
      if (body && fits(body)) make(body, 'w', { role: 'worker' });
      return;
    }
  } else {
    // С носильщиками: норма в комплектах — по нужде. Есть стройка — 10, только ремонт — 3, иначе 0
    if (Game.time % 10 === 0 || mem.wNeed === undefined) mem.wNeed = workNeed(room, num);
    const missing = mem.wNeed - b.workerSets;
    if (missing >= CFG.workerMinSets) {
      const k = Math.ceil(missing / CFG.workerMaxSets);
      const sets = Math.min(CFG.workerMaxSets, Math.max(CFG.workerMinSets, Math.ceil(missing / k)), Math.floor(room.energyCapacityAvailable / 200));
      if (sets >= 1) {
        const body = workerSetsBody(sets);
        if (fits(body)) make(body, 'w', { role: 'worker' });
        return;
      }
    }
  }

  // 5. Дальние комнаты — когда база укомплектована
  spawnRemote(room, spawn, make, fits, ri);
}

// Норма носильщиков своя у каждой комнаты
// Норма в комплектах (CARRY+MOVE), своя у каждой комнаты
function updateHaulerNorm(mem, cc, b) {
  if (mem.hNorm !== undefined) delete mem.hNorm; // старая норма в крипах больше не нужна
  if (mem.hSets === undefined || mem.hSets < CFG.haulerNormMin) mem.hSets = CFG.haulerNormMin;
  if (!cc.srcList.length) return;
  const fills = cc.srcList.map(c => fillOf(c) * 100);
  const emptiest = Math.min(...cc.all.map(c => fillOf(c) * 100));
  // Рост: у источника копится, а до самого пустого контейнера довозить не успевают
  if (fills.some(f => f > CFG.haulerUpPct) && emptiest < CFG.haulerEmptyPct) {
    mem.hDown = 0; // отсчёт на уменьшение сбрасывается
    if (b.haulers === b.haulersOut && Game.time - (mem.hLastNew || 0) >= CFG.haulerUpWait) mem.hSets++;
    return;
  }
  if (fills.every(f => f < CFG.haulerDownPct)) mem.hDown = (mem.hDown || 0) + 1; // в зоне покоя — пауза
  mem.hDown = (mem.hDown || 0) + b.haulersIdle; // каждый простаивающий — ещё тик
  if (mem.hDown >= CFG.haulerDownTicks) {
    // Ниже «есть сейчас минус N» не опускаем: сначала пусть кто-то умрёт
    if (mem.hSets > CFG.haulerNormMin && mem.hSets - 1 >= b.haulerSets - CFG.normDownGap) mem.hSets--;
    mem.hDown = 0;
  }
}

function workerBody(energy) {
  const n = Math.min(Math.floor(energy / 200), CFG.workerMaxSets, 16);
  if (n < 1) return null;
  const body = [];
  for (let i = 0; i < n; i++) body.push(WORK, CARRY, MOVE);
  return body;
}

function workerSetsBody(n) {
  const body = [];
  for (let i = 0; i < n; i++) body.push(WORK, CARRY, MOVE);
  return body;
}

// Сколько комплектов рабочих нужно базе: стройка (дома или в её дальних комнатах) — одно, только ремонт — другое
function workNeed(room, num) {
  const rooms = [room];
  for (const rn in remotePlans()) {
    const p = remotePlans()[rn];
    if (p.base === num && remoteMem(rn).mode === 2 && Game.rooms[rn]) rooms.push(Game.rooms[rn]);
  }
  if (rooms.some(r => r.find(FIND_MY_CONSTRUCTION_SITES).length)) return CFG.workBuildSets;
  const needsRepair = r => r.find(FIND_STRUCTURES, { filter: s =>
    s.hits < s.hitsMax * CFG.repairPercent / 100 &&
    s.structureType !== STRUCTURE_WALL && s.structureType !== STRUCTURE_RAMPART &&
    (s.my || s.structureType === STRUCTURE_ROAD || (s.structureType === STRUCTURE_CONTAINER && r === room)) && roadUsed(s) }).length > 0;
  if (rooms.some(needsRepair)) return CFG.workRepairSets;
  return 0;
}

// Сколько исследователей у базы: своё число, если задано на сайте, иначе общее
function researchersFor(num) {
  const own = CFG.researchersByBase && CFG.researchersByBase[num];
  return own === undefined ? CFG.researchers : own;
}

// Исследователи — цепочкой от контейнера контроллера. Уровень 0 — вплотную к контейнеру, берёт из него.
// Уровень k передаёт вперёд (уровню k+1) по (5 − k) доз, одновременно с улучшением. Доза — сколько энергии уходит за тик улучшения.
// Цепочка кончается тем, кто получает 2 дозы.
const _rlv = {};
function researcherLevels(room, cont) {
  const hit = _rlv[room.name];
  if (hit && hit.t === Game.time) return hit.lv;
  const rs = room.find(FIND_MY_CREEPS, { filter: o => o.memory.role === 'researcher' && !o.spawning });
  const lv = {};
  let front = rs.filter(o => o.pos.isNearTo(cont));
  front.forEach(o => { lv[o.name] = 0; });
  for (let k = 1; front.length && k < 10; k++) {
    const next = rs.filter(o => lv[o.name] === undefined && front.some(f => f.pos.isNearTo(o)));
    next.forEach(o => { lv[o.name] = k; });
    front = next;
  }
  _rlv[room.name] = { t: Game.time, lv };
  return lv;
}

function runResearcher(c, loot) {
  const m = c.memory, room = Game.rooms[m.home] || c.room, cont = roomContainers(room).ctl, ctrl = room.controller;
  if (!cont || !ctrl) { say(c, 'idle'); return; }
  if (!m.spot) m.spot = researcherSpot(c, room, cont, ctrl);
  const at = m.spot ? new RoomPosition(m.spot[0], m.spot[1], room.name) : cont.pos;
  if (m.spot ? !c.pos.isEqualTo(at) : !c.pos.isNearTo(cont)) { c.moveTo(at, { reusePath: 20 }); say(c, 'upgrade'); return; }
  const looted = grabNear(c, loot); // сначала подбираем: из контейнера никуда не денется
  const energy = c.store[RESOURCE_ENERGY], dose = c.getActiveBodyparts(WORK) * UPGRADE_CONTROLLER_POWER;
  const k = researcherLevels(room, cont)[c.name];
  if (k === undefined) researcherStepBack(c, room, cont, ctrl, researcherLevels(room, cont));
  let passed = false;
  if (k !== undefined && 5 - k >= 2) {
    // Вперёд — тому, у кого энергии меньше двух доз
    const fwd = c.pos.findInRange(FIND_MY_CREEPS, 1, { filter: o => o.memory.role === 'researcher' &&
      researcherLevels(room, cont)[o.name] === k + 1 && o.store[RESOURCE_ENERGY] < o.getActiveBodyparts(WORK) * UPGRADE_CONTROLLER_POWER * 2 })
      .sort((x, y) => x.store[RESOURCE_ENERGY] - y.store[RESOURCE_ENERGY])[0];
    if (fwd) {
      const amount = Math.min(fwd.getActiveBodyparts(WORK) * UPGRADE_CONTROLLER_POWER * (5 - k), fwd.store.getFreeCapacity(), energy - dose);
      if (amount > 0 && c.transfer(fwd, RESOURCE_ENERGY, amount) === OK) passed = true;
    }
  }
  // Кто у контейнера — добирает из него (в тик передачи не берём: на всякий случай не смешиваем)
  if (k === 0 && !passed && !looted && energy < c.store.getCapacity() / 2 && cont.store[RESOURCE_ENERGY] > 0) c.withdraw(cont, RESOURCE_ENERGY);
  if (energy > 0) { if (c.upgradeController(ctrl) === OK) m.wk = true; say(c, 'upgrade'); }
  else say(c, 'wait');
}

// Оторвался от цепочки (не так встал или сосед умер) — шаг назад к контейнеру
function researcherStepBack(c, room, cont, ctrl, lv) {
  const taken = new Set(Object.values(Game.creeps).filter(o => o.memory.role === 'researcher' && o.name !== c.name && o.memory.spot)
    .map(o => o.memory.spot[0] * 50 + o.memory.spot[1]));
  const chain = room.find(FIND_MY_CREEPS, { filter: o => lv[o.name] !== undefined });
  const here = c.pos.getRangeTo(cont);
  let best = null, bestRank = Infinity;
  for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
    const x = c.pos.x + dx, y = c.pos.y + dy;
    if ((!dx && !dy) || !walkable(room, x, y) || taken.has(x * 50 + y)) continue;
    if (room.lookForAt(LOOK_CREEPS, x, y).length) continue;
    const p = new RoomPosition(x, y, room.name), r = p.getRangeTo(cont);
    if (r >= here || p.getRangeTo(ctrl) > 3) continue;
    const rank = (r <= 1 ? 0 : chain.some(o => o.pos.isNearTo(p)) ? 10 : 20) + r;
    if (rank < bestRank) { bestRank = rank; best = p; }
  }
  if (!best) return false;
  c.move(c.pos.getDirectionTo(best));
  c.memory.spot = [best.x, best.y];
  return true;
}

// Место: свободное вплотную к контейнеру; если нет — цепочка сдвигается к контроллеру, не разрываясь
function researcherSpot(c, room, cont, ctrl) {
  const others = Object.values(Game.creeps).filter(o => o.memory.role === 'researcher' && o.name !== c.name && o.memory.spot);
  const taken = new Set(others.map(o => o.memory.spot[0] * 50 + o.memory.spot[1]));
  const free = (x, y) => walkable(room, x, y) && !taken.has(x * 50 + y) && !room.lookForAt(LOOK_CREEPS, x, y).some(o => o.memory.role !== 'researcher');
  for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
    const x = cont.pos.x + dx, y = cont.pos.y + dy;
    if ((dx || dy) && ctrl.pos.getRangeTo(x, y) <= 3 && free(x, y)) return [x, y];
  }
  // Сдвиг: исследователь шагает на свободную клетку ближе к контроллеру рядом со своим местом,
  // а если её нет — сначала сдвигается тот, кто впереди него. Место ушедшего занимает идущий следом.
  const byPos = {};
  others.forEach(o => { byPos[o.memory.spot[0] * 50 + o.memory.spot[1]] = o; });
  const push = (o, depth) => {
    const [ox, oy] = o.memory.spot, here = ctrl.pos.getRangeTo(ox, oy);
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
      const x = ox + dx, y = oy + dy;
      if ((dx || dy) && ctrl.pos.getRangeTo(x, y) < here && ctrl.pos.getRangeTo(x, y) >= 1 && free(x, y)) {
        delete byPos[ox * 50 + oy]; taken.delete(ox * 50 + oy); taken.add(x * 50 + y);
        o.memory.spot = [x, y]; return [ox, oy];
      }
    }
    if (depth > 8) return null;
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
      const f = byPos[(ox + dx) * 50 + (oy + dy)];
      if (!f || f === o || ctrl.pos.getRangeTo(ox + dx, oy + dy) >= here) continue;
      const freed = push(f, depth + 1);
      if (freed) { o.memory.spot = freed; return [ox, oy]; }
    }
    return null;
  };
  for (const o of others) {
    const [ox, oy] = o.memory.spot;
    if (Math.max(Math.abs(ox - cont.pos.x), Math.abs(oy - cont.pos.y)) > 1) continue;
    const freed = push(o, 0);
    if (freed) return freed;
  }
  return null;
}

function haulerBody(n) {
  const body = [];
  for (let i = 0; i < n; i++) body.push(CARRY, MOVE);
  return body;
}

// Как в старом коде: 4 WORK, 2 CARRY, 1 MOVE, а если хватает энергии — 2 MOVE
function minerBody(energy) {
  return energy >= 600 ? [WORK, WORK, WORK, WORK, CARRY, CARRY, MOVE, MOVE] : [WORK, WORK, WORK, WORK, CARRY, CARRY, MOVE];
}

function bodyCost(body) {
  let sum = 0;
  for (const p of body) sum += BODYPART_COST[p];
  return sum;
}

// Сколько тиков шахтёр идёт от спавна до контейнера (путь считается один раз)
function travelTicks(mem, spawn, cont, body) {
  const t = mem.travel || (mem.travel = {});
  if (!t[cont.id]) {
    const r = PathFinder.search(spawn.pos, { pos: cont.pos, range: 1 }, pathOpts());
    t[cont.id] = [r.cost, r.path.length];
  }
  const [cost, steps] = t[cont.id];
  const work = body.filter(p => p !== MOVE && p !== CARRY).length, move = body.filter(p => p === MOVE).length;
  return Math.max(steps, Math.ceil(cost * work / (2 * move)));
}

// ---------- Пути: как ходят крипы — равнина 2, болото 10, дорога 1 ----------

function pathOpts() {
  const cache = {};
  return {
    plainCost: 2, swampCost: 10, maxRooms: 1,
    roomCallback: rn => {
      if (cache[rn]) return cache[rn];
      const room = Game.rooms[rn];
      if (!room) return;
      const m = new PathFinder.CostMatrix();
      for (const s of room.find(FIND_STRUCTURES)) {
        if (s.structureType === STRUCTURE_ROAD) m.set(s.pos.x, s.pos.y, 1);
        else if (s.structureType !== STRUCTURE_CONTAINER && !(s.structureType === STRUCTURE_RAMPART && s.my)) m.set(s.pos.x, s.pos.y, 255);
      }
      return (cache[rn] = m);
    }
  };
}

// ---------- Рабочий ----------

function runWorker(c, srcLoad, b, res, crowd) {
  const m = c.memory;
  const energy = c.store[RESOURCE_ENERGY];
  if (typeof m.take === 'string') m.take = null; // старый формат брони
  if (m.full && energy === 0) { m.full = false; m.task = null; m.give = null; m.chain = null; }
  else if (!m.full && c.store.getFreeCapacity() === 0) { m.full = true; m.task = null; m.take = null; m.src = null; }

  if (!m.full) {
    const home = Game.rooms[m.home] || c.room;
    const cc = roomContainers(home);
    // Держимся выбранного, пока он годится
    let t = m.take ? Game.getObjectById(m.take.id) : null;
    if (t && t.store[RESOURCE_ENERGY] === 0) { t = null; m.take = null; }
    let src = !t && m.src ? Game.getObjectById(m.src) : null;
    if (src) {
      srcLoad[src.id] = Math.max(0, (srcLoad[src.id] || 1) - 1); // себя не считаем
      if (!sourceOpen(cc, src, b, srcLoad)) src = null;
      else if (c.pos.getRangeTo(src) > 1 && c.pos.getRangeTo(src) <= 3 && freeSpots(src) === 0) src = null; // все места заняты — выбираем заново
      if (src) srcLoad[src.id] = (srcLoad[src.id] || 0) + 1;
    }
    if (!t && !src) {
      m.src = null;
      const pick = pickEnergy(c, cc, b, srcLoad, res);
      if (pick && pick.k === 'c') {
        t = pick.o;
        const a = Math.min(c.store.getFreeCapacity(), t.store[RESOURCE_ENERGY] - (res.take[t.id] || 0));
        m.take = { id: t.id, a: a };
        res.take[t.id] = (res.take[t.id] || 0) + a;
      } else if (pick) {
        src = pick.o; m.src = src.id;
        srcLoad[src.id] = (srcLoad[src.id] || 0) + 1;
      }
    }
    if (t) {
      const r = c.withdraw(t, RESOURCE_ENERGY);
      if (r === OK) { m.wk = true; m.take = null; }
      else if (r === ERR_NOT_IN_RANGE) c.moveTo(t, { reusePath: 20 });
      say(c, 'take');
      return;
    }
    if (src && !(src.energy === 0 && energy > 0)) {
      const r = c.harvest(src);
      if (r === OK) m.wk = true;
      else if (r === ERR_NOT_IN_RANGE) c.moveTo(src, { reusePath: 20 });
      say(c, 'harvest');
      return;
    }
    if (energy === 0) {
      // Взять негде: ждём у ближайшего контейнера (а если их нет — у ближайшего источника)
      const wait = c.pos.findClosestByRange(cc.all.length ? cc.all : cc.sources);
      if (wait && c.pos.getRangeTo(wait) > 2) c.moveTo(wait, { reusePath: 20, range: 2, costCallback: avoidSources });
      say(c, 'idle');
      return;
    }
    m.full = true; m.task = null; // взять негде: несём то, что уже есть
  }

  // Пока нет ни одного носильщика, рабочие сами наполняют спавн и экстеншены
  const canFill = b.haulersOut < 1;
  let t = m.task ? Game.getObjectById(m.tid) : null;
  if (t && !stillValid(m.task, t)) t = null;
  if (t && m.task === 'fill' && !canFill) t = null;
  // Спавн и экстеншены важнее всего: раз в 10 тиков проверяем, не пора ли их наполнить
  if (t && canFill && m.task !== 'fill' && Game.time % 10 === 0 &&
      c.room.energyAvailable < c.room.energyCapacityAvailable) t = null;
  if (!t) {
    dropGive(res, m);
    const pick = pickTask(c, canFill, res);
    m.task = pick.task;
    m.tid = pick.t ? pick.t.id : null;
    t = pick.t;
  }
  // Вплотную к источнику не работаем: сначала отходим, чтобы дать место другим
  if (stepAwayFromSources(c, t)) { say(c, t ? m.task : 'idle'); return; }
  if (!t) { say(c, 'idle'); return; }

  let r;
  if (m.task === 'fill') r = c.transfer(t, RESOURCE_ENERGY);
  else if (m.task === 'build') r = c.build(t);
  else if (m.task === 'repair') r = c.repair(t);
  else r = c.upgradeController(t);
  if (r === OK) {
    m.wk = true;
    // Заправка по цепочке: эта постройка готова — следующая из брони
    if (m.task === 'fill') { const next = m.chain && m.chain.shift(); if (next) { m.tid = next.id; m.give = next; } else { m.task = null; m.give = null; } }
    // На цель работают трое и больше — подходим ближе, освобождая дальние клетки для новых
    if (m.task !== 'fill' && (crowd[t.id] || 0) > 2) stepCloser(c, t);
  }
  else if (r === ERR_NOT_IN_RANGE) c.moveTo(t, { reusePath: 20, range: m.task === 'fill' ? 1 : 3, costCallback: avoidSources });
  say(c, m.task);
}

// Шаг на свободную клетку ближе к цели (не вплотную к источнику); работать при этом можно в тот же тик
function stepCloser(c, t) {
  const now = c.pos.getRangeTo(t);
  if (now <= 1) return;
  const srcs = c.room.find(FIND_SOURCES);
  for (let d = 1; d <= 8; d++) {
    const x = c.pos.x + DIRS[d][0], y = c.pos.y + DIRS[d][1];
    if (t.pos.getRangeTo(x, y) >= now || !walkable(c.room, x, y)) continue;
    if (c.room.lookForAt(LOOK_CREEPS, x, y).length || srcs.some(s => s.pos.getRangeTo(x, y) <= 1)) continue;
    c.move(d);
    return;
  }
}

const DIRS = [null, [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]];

// Стоим вплотную к источнику — шаг на свободную клетку подальше от источников, ближе к цели
function stepAwayFromSources(c, target) {
  const srcs = c.room.find(FIND_SOURCES);
  if (!srcs.some(s => c.pos.isNearTo(s))) return false;
  let best = 0, bestD = Infinity;
  for (let d = 1; d <= 8; d++) {
    const x = c.pos.x + DIRS[d][0], y = c.pos.y + DIRS[d][1];
    if (!walkable(c.room, x, y) || c.room.lookForAt(LOOK_CREEPS, x, y).length) continue;
    if (srcs.some(s => s.pos.getRangeTo(x, y) <= 1)) continue;
    const dist = target ? target.pos.getRangeTo(x, y) : 0;
    if (dist < bestD) { best = d; bestD = dist; }
  }
  if (!best) return false; // отойти некуда — работаем как есть
  c.move(best);
  return true;
}

// По пути к работе клетки вплотную к источникам считаются тяжёлыми: там не останавливаемся
function avoidSources(roomName, matrix) {
  const room = Game.rooms[roomName];
  if (!room) return;
  const terrain = room.getTerrain();
  for (const s of room.find(FIND_SOURCES)) {
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
      const x = s.pos.x + dx, y = s.pos.y + dy;
      if (x < 0 || y < 0 || x > 49 || y > 49 || (terrain.get(x, y) & TERRAIN_MASK_WALL)) continue;
      if (matrix.get(x, y) < 50) matrix.set(x, y, 50);
    }
  }
}

function say(c, key) {
  c.memory.s = key; c.say(SAY[key]);
  if (key === 'idle' && c.memory.role !== 'miner') idleAside(c);
}

// Без дела: не стоим на дороге и вплотную к контейнерам и источникам; тепло под нами не копится
function idleAside(c) {
  c.memory.wk = true;
  const room = c.room, conts = roomContainers(room).all, srcs = room.find(FIND_SOURCES);
  const onRoad = (x, y) => room.lookForAt(LOOK_STRUCTURES, x, y).some(s => s.structureType === STRUCTURE_ROAD);
  const near = (x, y) => conts.some(k => k.pos.getRangeTo(x, y) <= 1) || srcs.some(s => s.pos.getRangeTo(x, y) <= 1);
  if (!onRoad(c.pos.x, c.pos.y) && !near(c.pos.x, c.pos.y)) return;
  let fallback = 0;
  for (let d = 1; d <= 8; d++) {
    const x = c.pos.x + DIRS[d][0], y = c.pos.y + DIRS[d][1];
    if (!walkable(room, x, y) || onRoad(x, y) || room.lookForAt(LOOK_CREEPS, x, y).length) continue;
    if (!near(x, y)) { c.move(d); return; }
    if (!fallback) fallback = d;
  }
  if (fallback && onRoad(c.pos.x, c.pos.y)) c.move(fallback); // хотя бы сойти с дороги
}

// Дорогу чиним, только если по ней ходят: её очки тепла не ниже порога. Туннели (дороги на стене) — всегда.
function roadUsed(s) {
  if (s.structureType !== STRUCTURE_ROAD) return true;
  if (s.room.getTerrain().get(s.pos.x, s.pos.y) & TERRAIN_MASK_WALL) return true;
  const heat = Memory.rooms[s.pos.roomName] && Memory.rooms[s.pos.roomName].heat;
  const e = heat && heat[s.pos.x * 50 + s.pos.y];
  return !!e && e[0] - (Game.time - e[1]) >= CFG.roadKeep;
}

function stillValid(task, t) {
  if (task === 'fill') return t.store.getFreeCapacity(RESOURCE_ENERGY) > 0;
  if (task === 'repair') return t.hits < t.hitsMax;
  return true;
}

function pickTask(c, canFill, res) {
  const room = c.room;
  if (canFill && room.energyAvailable < room.energyCapacityAvailable) {
    const chain = planFill(c, c.store[RESOURCE_ENERGY], res);
    if (chain.length) { c.memory.give = chain[0]; c.memory.chain = chain.slice(1); return { task: 'fill', t: Game.getObjectById(chain[0].id) }; }
  }
  const site = c.pos.findClosestByRange(FIND_MY_CONSTRUCTION_SITES);
  if (site) return { task: 'build', t: site };
  const dmg = c.pos.findClosestByRange(FIND_STRUCTURES, { filter: s =>
    s.hits < s.hitsMax * CFG.repairPercent / 100 &&
    s.structureType !== STRUCTURE_WALL && s.structureType !== STRUCTURE_RAMPART &&
    (s.my || s.structureType === STRUCTURE_ROAD || s.structureType === STRUCTURE_CONTAINER) && roadUsed(s) });
  if (dmg) return { task: 'repair', t: dmg };
  if (room.controller && room.controller.my) return { task: 'upgrade', t: room.controller };
  return { task: null, t: null };
}

// ---------- Заправка: бронь на всю энергию, что несёт крип ----------
function addGive(res, m) {
  if (m.give) res.give[m.give.id] = (res.give[m.give.id] || 0) + m.give.a;
  for (const g of m.chain || []) res.give[g.id] = (res.give[g.id] || 0) + g.a;
}
function dropGive(res, m) {
  if (m.give) res.give[m.give.id] = Math.max(0, (res.give[m.give.id] || 0) - m.give.a);
  for (const g of m.chain || []) res.give[g.id] = Math.max(0, (res.give[g.id] || 0) - g.a);
  m.give = null; m.chain = null;
}
// Цепочка ближайших спавна и экстеншенов, пока хватает энергии; сразу бронируем
function planFill(c, energy, res) {
  const list = c.room.find(FIND_MY_STRUCTURES, { filter: s => (s.structureType === STRUCTURE_SPAWN || s.structureType === STRUCTURE_EXTENSION) &&
    s.store.getFreeCapacity(RESOURCE_ENERGY) - (res.give[s.id] || 0) > 0 });
  const out = [];
  let left = energy, pos = c.pos;
  while (left > 0 && list.length) {
    let bi = 0, bd = Infinity;
    list.forEach((s, i) => { const d = pos.getRangeTo(s); if (d < bd) { bd = d; bi = i; } });
    const s = list.splice(bi, 1)[0], a = Math.min(left, s.store.getFreeCapacity(RESOURCE_ENERGY) - (res.give[s.id] || 0));
    out.push({ id: s.id, a: a }); res.give[s.id] = (res.give[s.id] || 0) + a;
    left -= a; pos = s.pos;
  }
  return out;
}

function hasMiners(cc, src, b) {
  const c = cc.src[src.id];
  return !!(c && b.miners[c.id] && b.miners[c.id].length);
}

// Источник открыт для рабочих: без шахтёров — пока есть места; с одним шахтёром — для одного рабочего
function minersAt(cc, src, b) {
  const c = cc.src[src.id];
  return c && b.miners[c.id] ? b.miners[c.id].length : 0;
}
function sourceOpen(cc, src, b, srcLoad) {
  const miners = minersAt(cc, src, b), load = srcLoad[src.id] || 0;
  if (miners >= 2 || (miners === 1 && load >= 1)) return false;
  return sourceSpots(src).length - miners - load > 0;
}

// Рабочему: ближайшее по пути из контейнеров, где хватит заполниться целиком, и открытых источников
function pickEnergy(c, cc, b, srcLoad, res) {
  const need = c.store.getFreeCapacity();
  const goals = [];
  for (const x of cc.all) if (x.store[RESOURCE_ENERGY] - (res.take[x.id] || 0) >= need) goals.push({ pos: x.pos, range: 1, o: x, k: 'c' });
  for (const s of cc.sources) if (s.energy > 0 && sourceOpen(cc, s, b, srcLoad)) goals.push({ pos: s.pos, range: 1, o: s, k: 's' });
  if (!goals.length) return null;
  if (goals.length === 1) return goals[0];
  const r = PathFinder.search(c.pos, goals.map(g => ({ pos: g.pos, range: 1 })), pathOpts());
  const end = r.path.length && r.path[r.path.length - 1] ? r.path[r.path.length - 1] : null;
  if (end) { const g = goals.find(g => end.getRangeTo(g.pos) <= 1); if (g) return g; }
  return goals.sort((x, y) => c.pos.getRangeTo(x.pos) - c.pos.getRangeTo(y.pos))[0];
}

// (старый выбор источника, больше не используется рабочими)
function pickSource(c, srcLoad, cc, b) {
  let best = null, bestScore = Infinity;
  for (const s of cc.sources) {
    if (hasMiners(cc, s, b)) continue;
    const load = srcLoad[s.id] || 0, spots = sourceSpots(s).length || 1;
    const score = load < spots ? load / spots : 1000 + load;
    if (score < bestScore) { best = s; bestScore = score; }
  }
  if (best) srcLoad[best.id] = (srcLoad[best.id] || 0) + 1;
  return best;
}

// Клетки вокруг источника, где можно стоять и копать (считаются раз в тик)
const _spots = {};
function sourceSpots(src) {
  const hit = _spots[src.id];
  if (hit && hit.t === Game.time) return hit.list;
  const list = [];
  for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
    if ((dx || dy) && walkable(src.room, src.pos.x + dx, src.pos.y + dy)) list.push([src.pos.x + dx, src.pos.y + dy]);
  }
  _spots[src.id] = { t: Game.time, list: list };
  return list;
}
function freeSpots(src) {
  return sourceSpots(src).filter(p => !src.room.lookForAt(LOOK_CREEPS, p[0], p[1]).length).length;
}

// ---------- Шахтёр: стоит между источником и своим контейнером ----------

function runMiner(c, loot) {
  const m = c.memory;
  const cont = Game.getObjectById(m.cid), src = Game.getObjectById(m.sid);
  if (!cont || !src) { say(c, 'idle'); return; }
  if (!m.spot) m.spot = pickSpot(c, cont, src);
  if (m.spot) {
    if (c.pos.x !== m.spot[0] || c.pos.y !== m.spot[1] || c.pos.roomName !== src.pos.roomName) {
      c.moveTo(new RoomPosition(m.spot[0], m.spot[1], src.pos.roomName), { reusePath: 20 });
      say(c, 'harvest');
      return;
    }
  } else if (!c.pos.isNearTo(src)) { c.moveTo(src, { reusePath: 20 }); say(c, 'harvest'); return; }

  const looted = grabNear(c, loot); // с места не сходит: берёт только то, что вплотную
  const energy = c.store[RESOURCE_ENERGY];
  // Свой контейнер чинит сам
  if (energy > 0 && cont.hits < cont.hitsMax * CFG.repairPercent / 100) {
    if (c.repair(cont) === OK) m.wk = true;
    say(c, 'repair');
    return;
  }
  if (looted) { say(c, 'loot'); return; } // в этот тик не копаем, чтобы не переполниться
  const gain = c.getActiveBodyparts(WORK) * HARVEST_POWER; // сколько принесёт один удар
  const free = c.store.getFreeCapacity();
  const contFree = cont.store.getFreeCapacity(RESOURCE_ENERGY);
  // Источник пуст — скидываем всё в контейнер и ждём восстановления
  if (src.energy === 0) {
    if (energy > 0 && contFree > 0) { c.transfer(cont, RESOURCE_ENERGY); say(c, 'stash'); }
    else say(c, 'wait');
    return;
  }
  // Скидываем в контейнер заранее, пока ещё есть место на один удар: так ничего не падает на землю
  let stashed = false;
  if (energy > 0 && free < gain * 2 && contFree > 0) stashed = c.transfer(cont, RESOURCE_ENERGY) === OK;
  // Копаем, если добытое поместится; не копаем, только когда и контейнер полон, и в шахтёре нет места на удар
  if (free >= Math.min(gain, src.energy)) {
    if (c.harvest(src) === OK) m.wk = true;
    say(c, stashed ? 'stash' : 'harvest');
  } else say(c, stashed ? 'stash' : 'full');
}

// Место шахтёра: рядом и с источником, и с контейнером, не занятое другим шахтёром
function pickSpot(c, cont, src) {
  const taken = new Set();
  for (const name in Game.creeps) {
    const o = Game.creeps[name].memory;
    if (o.role === 'miner' && o.cid === c.memory.cid && o.spot && name !== c.name) taken.add(o.spot[0] * 50 + o.spot[1]);
  }
  for (const p of minerSpots(src.room, src, cont)) if (!taken.has(p[0] * 50 + p[1])) return p;
  return null;
}

// Клетки рядом и с источником, и с контейнером, по которым можно ходить (туннель тоже считается)
function walkable(room, x, y) {
  if (x < 1 || y < 1 || x > 48 || y > 48) return false;
  const st = room.lookForAt(LOOK_STRUCTURES, x, y);
  if (st.some(s => s.structureType !== STRUCTURE_ROAD && s.structureType !== STRUCTURE_CONTAINER && s.structureType !== STRUCTURE_RAMPART)) return false;
  return !(room.getTerrain().get(x, y) & TERRAIN_MASK_WALL) || st.some(s => s.structureType === STRUCTURE_ROAD);
}
function commonTiles(src, cx, cy) {
  const out = [];
  for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
    const x = src.pos.x + dx, y = src.pos.y + dy;
    if ((dx || dy) && Math.max(Math.abs(x - cx), Math.abs(y - cy)) <= 1) out.push([x, y]);
  }
  return out;
}
function minerSpots(room, src, cont) {
  return commonTiles(src, cont.pos.x, cont.pos.y).filter(p => walkable(room, p[0], p[1]));
}

// ---------- Подбор брошенной энергии ----------

function findLoot() {
  const out = {};
  for (const rn in Game.rooms) {
    const room = Game.rooms[rn], list = [];
    for (const t of room.find(FIND_TOMBSTONES)) if (t.store[RESOURCE_ENERGY] > 0) list.push({ o: t, a: t.store[RESOURCE_ENERGY], k: 'w' });
    for (const t of room.find(FIND_RUINS)) if (t.store[RESOURCE_ENERGY] > 0) list.push({ o: t, a: t.store[RESOURCE_ENERGY], k: 'w' });
    for (const d of room.find(FIND_DROPPED_RESOURCES)) if (d.resourceType === RESOURCE_ENERGY) list.push({ o: d, a: d.amount, k: 'p' });
    if (list.length) out[rn] = list;
  }
  return out;
}

// За энергией от порога и ближе заданного числа шагов идёт один ближайший свободный рабочий или носильщик
function assignLoot(loot) {
  const claimed = new Set();
  for (const name in Game.creeps) { const m = Game.creeps[name].memory; if (m.loot) claimed.add(m.loot); }
  for (const rn in loot) for (const it of loot[rn]) {
    if (it.a < CFG.lootMin || claimed.has(it.o.id)) continue;
    let best = null, bestSteps = Infinity;
    for (const c of it.o.room.find(FIND_MY_CREEPS)) {
      const m = c.memory;
      if (c.spawning || m.loot || (m.role !== 'worker' && m.role !== 'hauler')) continue;
      if (!c.store.getFreeCapacity() || c.pos.isNearTo(it.o) || c.pos.getRangeTo(it.o) > CFG.lootRange + 1) continue;
      const r = PathFinder.search(c.pos, { pos: it.o.pos, range: 1 }, pathOpts());
      if (r.incomplete || r.path.length > CFG.lootRange) continue;
      if (r.path.length < bestSteps) { best = c; bestSteps = r.path.length; }
    }
    if (best) { best.memory.loot = it.o.id; claimed.add(it.o.id); }
  }
}

// Вплотную — забираем любую мелочь, не сходя с места
function grabNear(c, loot) {
  if (!c.store.getFreeCapacity()) return false;
  const list = loot[c.room.name];
  if (!list) return false;
  for (const it of list) {
    if (it.a <= 0 || !c.pos.isNearTo(it.o)) continue;
    const r = it.k === 'p' ? c.pickup(it.o) : c.withdraw(it.o, RESOURCE_ENERGY);
    if (r === OK) { it.a = 0; c.memory.wk = true; return true; }
  }
  return false;
}

function runLoot(c, loot) {
  const m = c.memory;
  if (grabNear(c, loot)) { m.loot = null; say(c, 'loot'); return true; }
  if (!m.loot) return false;
  const o = Game.getObjectById(m.loot);
  const amount = o ? (o.store ? o.store[RESOURCE_ENERGY] : o.amount) : 0;
  if (!amount || !c.store.getFreeCapacity()) { m.loot = null; return false; }
  c.moveTo(o, { reusePath: 5 });
  say(c, 'loot');
  return true;
}

// ---------- Носильщик ----------

function runHauler(c, res) {
  const m = c.memory;
  const home = Game.rooms[m.home] || c.room;
  const hm = Memory.rooms[m.home] || (Memory.rooms[m.home] = {});
  if (!m.out) { m.out = Game.time; hm.hLastNew = Game.time; } // отъехал от спавна
  const cc = roomContainers(home);
  const energy = c.store[RESOURCE_ENERGY];
  if (m.full && energy === 0) { m.full = false; dropGive(res, m); }
  else if (!m.full && c.store.getFreeCapacity() === 0) { m.full = true; m.take = null; }

  if (!m.full) {
    let t = m.take ? Game.getObjectById(m.take.id) : null;
    if (t && t.store[RESOURCE_ENERGY] === 0) { t = null; m.take = null; }
    if (!t) {
      // Берём из самого полного, с учётом того, что уже забронировали другие
      let best = null, bestLeft = 0;
      for (const x of cc.all) {
        const left = x.store[RESOURCE_ENERGY] - (res.take[x.id] || 0);
        if (left > bestLeft) { best = x; bestLeft = left; }
      }
      if (best) {
        const a = Math.min(c.store.getFreeCapacity(), bestLeft);
        m.take = { id: best.id, a: a };
        res.take[best.id] = (res.take[best.id] || 0) + a;
        t = best;
      }
    }
    if (t) {
      const r = c.withdraw(t, RESOURCE_ENERGY);
      if (r === OK) { m.wk = true; m.from = t.id; m.take = null; }
      else if (r === ERR_NOT_IN_RANGE) c.moveTo(t, { reusePath: 20 });
      say(c, 'take');
      return;
    }
    if (energy === 0) { say(c, 'idle'); return; }
    m.full = true; // взять негде: развезём то, что есть
  }

  let g = m.give ? Game.getObjectById(m.give.id) : null;
  if (g && g.store.getFreeCapacity(RESOURCE_ENERGY) === 0) { g = null; dropGive(res, m); }
  // Везёт в контейнер, а спавн или экстеншены опустели — разворачиваемся к ним
  if (g && g.structureType === STRUCTURE_CONTAINER && c.room.energyAvailable < c.room.energyCapacityAvailable) {
    const needy = c.room.find(FIND_MY_STRUCTURES, { filter: s =>
      (s.structureType === STRUCTURE_SPAWN || s.structureType === STRUCTURE_EXTENSION) &&
      s.store.getFreeCapacity(RESOURCE_ENERGY) - (res.give[s.id] || 0) > 0 }).length;
    if (needy) { g = null; dropGive(res, m); }
  }
  if (!g) {
    dropGive(res, m);
    const room2 = (x) => x.store.getFreeCapacity(RESOURCE_ENERGY) - (res.give[x.id] || 0);
    // Сначала заправка: бронируем цепочку ближайших спавна и экстеншенов на всю энергию, что везём
    const chain = planFill(c, energy, res);
    if (chain.length) { m.give = chain[0]; m.chain = chain.slice(1); g = Game.getObjectById(chain[0].id); }
    // Потом — самый пустой контейнер, с учётом того, что туда уже везут
    else {
      let best = null, bestHave = Infinity;
      for (const x of cc.all) {
        if (room2(x) <= 0) continue;
        const have = x.store[RESOURCE_ENERGY] + (res.give[x.id] || 0);
        if (have < bestHave) { best = x; bestHave = have; }
      }
      g = best;
      if (g) {
        const a = Math.min(energy, room2(g));
        m.give = { id: g.id, a: a }; m.chain = null;
        res.give[g.id] = (res.give[g.id] || 0) + a;
      }
    }
  }
  if (!g) { say(c, 'idle'); return; }
  const r = c.transfer(g, RESOURCE_ENERGY);
  const isCont = g.structureType === STRUCTURE_CONTAINER;
  if (r === OK) {
    m.wk = true;
    m.give = (!isCont && m.chain && m.chain.length) ? m.chain.shift() : null; // заправка по цепочке
    // Вернул в тот же контейнер — значит, носильщиков с избытком: приближаем уменьшение
    if (isCont && g.id === m.from) hm.hDown = (hm.hDown || 0) + CFG.samePenalty;
  } else if (r === ERR_NOT_IN_RANGE) {
    c.moveTo(g, { reusePath: 20 });
    // Везёт в контейнер мимо рабочего — отдаёт ему по пути (в спавн и экстеншены — нет)
    if (isCont) {
      const w = c.pos.findInRange(FIND_MY_CREEPS, 1, { filter: o => o.memory.role === 'worker' && !o.spawning &&
        o.store.getFreeCapacity(RESOURCE_ENERGY) > 0 && !(o.memory.full && !o.memory.task) })
        .sort((x, y) => y.store.getFreeCapacity(RESOURCE_ENERGY) - x.store.getFreeCapacity(RESOURCE_ENERGY))[0];
      if (w) {
        const a = Math.min(energy, w.store.getFreeCapacity(RESOURCE_ENERGY));
        if (c.transfer(w, RESOURCE_ENERGY, a) === OK) {
          m.wk = true;
          res.give[g.id] = Math.max(0, (res.give[g.id] || 0) - a);
          m.give.a = Math.max(0, m.give.a - a);
        }
      }
    }
  }
  say(c, isCont ? 'haul' : 'fill');
}

// ---------- Большие постройки: по одной и только когда в комнате нет стройки ----------

function placeBuildings(room, spawn) {
  const ctrl = room.controller;
  if (!ctrl || !ctrl.my) return;
  if (room.find(FIND_MY_CONSTRUCTION_SITES).length > 0) return;
  if (CFG.autoExtensions && placeExtension(room, spawn, ctrl)) return;
  if (room.energyCapacityAvailable >= CFG.containerFromCap) placeContainer(room, spawn, ctrl);
}

function placeContainer(room, spawn, ctrl) {
  const cc = roomContainers(room);
  if (cc.all.length >= (CONTROLLER_STRUCTURES[STRUCTURE_CONTAINER][ctrl.level] || 0)) return;
  const terrain = room.getTerrain();
  const ok = (x, y) => x >= 1 && y >= 1 && x <= 48 && y <= 48 && !(terrain.get(x, y) & TERRAIN_MASK_WALL);
  const freeTile = (x, y) => ok(x, y) && !room.lookForAt(LOOK_STRUCTURES, x, y).some(s => s.structureType !== STRUCTURE_ROAD);
  const opts = pathOpts();

  // 1. У источников: через клетку, где больше мест для шахтёров (хватит нужного числа), ближе к спавну по пути
  for (const src of cc.sources) {
    if (cc.src[src.id]) continue;
    let best = null, bestSpots = 0, bestCost = Infinity;
    for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== 2) continue;
      const x = src.pos.x + dx, y = src.pos.y + dy;
      if (!freeTile(x, y)) continue;
      const spots = Math.min(CFG.minersPerSource, commonTiles(src, x, y).filter(p => walkable(room, p[0], p[1])).length);
      if (!spots || spots < bestSpots) continue;
      const r = PathFinder.search(spawn.pos, { pos: new RoomPosition(x, y, room.name), range: 1 }, opts);
      if (r.incomplete) continue;
      if (spots > bestSpots || r.cost < bestCost) { best = [x, y]; bestSpots = spots; bestCost = r.cost; }
    }
    if (best) { buildContainer(room, best); return; }
  }

  // 2. Туннели: если у источника мест меньше нужного — дорога на клетке стены рядом с источником и контейнером
  for (const src of cc.sources) {
    const c = cc.src[src.id];
    if (!c || minerSpots(room, src, c).length >= CFG.minersPerSource) continue;
    for (const [x, y] of commonTiles(src, c.pos.x, c.pos.y)) {
      if (x < 1 || y < 1 || x > 48 || y > 48 || !(terrain.get(x, y) & TERRAIN_MASK_WALL)) continue;
      if (room.lookForAt(LOOK_STRUCTURES, x, y).length) continue;
      if (room.createConstructionSite(x, y, STRUCTURE_ROAD) === OK) return;
    }
  }

  // 3. У контроллера: от 2 до 4 клеток, как можно ближе по пути к контейнеру у источника
  if (!cc.ctl && cc.srcList.length) {
    let best = null, bestCost = Infinity;
    const goals = cc.srcList.map(c => ({ pos: c.pos, range: 1 }));
    for (let dx = -4; dx <= 4; dx++) for (let dy = -4; dy <= 4; dy++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 2) continue;
      const x = ctrl.pos.x + dx, y = ctrl.pos.y + dy;
      if (!freeTile(x, y) || cc.sources.some(s => s.pos.getRangeTo(x, y) <= 2)) continue;
      const r = PathFinder.search(new RoomPosition(x, y, room.name), goals, opts);
      if (!r.incomplete && r.cost < bestCost) { best = [x, y]; bestCost = r.cost; }
    }
    if (best) buildContainer(room, best);
  }
}

function buildContainer(room, [x, y]) {
  const roads = room.lookForAt(LOOK_STRUCTURES, x, y).filter(s => s.structureType === STRUCTURE_ROAD);
  if (roads.length) { roads.forEach(s => s.destroy()); return; } // дорогу убрали, контейнер поставим в следующий раз
  room.createConstructionSite(x, y, STRUCTURE_CONTAINER);
}

// ---------- Экстеншены шахматкой вокруг спавна ----------

function placeExtension(room, spawn, ctrl) {
  const max = CONTROLLER_STRUCTURES[STRUCTURE_EXTENSION][ctrl.level] || 0;
  const taken = new Set();
  let have = 0;
  for (const s of room.find(FIND_MY_STRUCTURES)) {
    if (s.structureType === STRUCTURE_EXTENSION || s.structureType === STRUCTURE_SPAWN) taken.add(s.pos.x * 50 + s.pos.y);
    if (s.structureType === STRUCTURE_EXTENSION) have++;
  }
  if (have >= max) return false;
  const terrain = room.getTerrain();
  const keepClear = room.find(FIND_SOURCES).map(s => s.pos).concat([ctrl.pos]);
  const sx = spawn.pos.x, sy = spawn.pos.y;
  for (let r = 1; r <= 12; r++) {
    for (let dx = -r; dx <= r; dx++) {
      for (let dy = -r; dy <= r; dy++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r || (dx + dy) % 2 !== 0) continue;
        const x = sx + dx, y = sy + dy;
        if (x < 2 || y < 2 || x > 47 || y > 47) continue;
        const i = x * 50 + y;
        if (taken.has(i) || (terrain.get(x, y) & TERRAIN_MASK_WALL)) continue;
        // ставим только по диагонали к уже стоящему экстеншену или спавну
        if (!(taken.has(i - 51) || taken.has(i - 49) || taken.has(i + 49) || taken.has(i + 51))) continue;
        if (keepClear.some(p => p.getRangeTo(x, y) <= 1)) continue;
        const st = room.lookForAt(LOOK_STRUCTURES, x, y);
        if (st.length) {
          for (const s of st) if (s.structureType === STRUCTURE_ROAD) s.destroy();
          continue; // дорогу убрали, экстеншен поставим в следующий раз
        }
        if (room.createConstructionSite(x, y, STRUCTURE_EXTENSION) === OK) return true;
      }
    }
  }
  return false;
}

// ---------- Статистика источников: насколько полно добываем ----------
// Цикл — от одного восстановления источника до следующего. Засчитываются только циклы, увиденные целиком.

function trackSources() {
  for (const rn in Game.rooms) {
    const sources = Game.rooms[rn].find(FIND_SOURCES);
    if (!sources.length) continue;
    const mem = Memory.rooms[rn] || (Memory.rooms[rn] = {});
    const st = mem.srcStat || (mem.srcStat = {});
    for (const s of sources) {
      const d = st[s.id] || (st[s.id] = { h: [] });
      const seen = d.t === Game.time - 1;
      if (!seen) d.broken = true; // пропустили тик — цикл не засчитаем
      if (seen && s.energy > d.e) {
        // Источник восстановился: закрываем цикл
        if (d.start !== undefined && !d.broken) {
          const len = Game.time - d.start, cap = d.cap || s.energyCapacity;
          const left = d.e;
          if (d.h.length) d.prev = Math.round(d.h.reduce((a, x) => a + x[0], 0) / d.h.length * 100) / 100; // средняя до этого цикла
          d.h.push([Math.round((cap - left) / len * 100) / 100, Math.round(cap / ENERGY_REGEN_TIME * 100) / 100, left, d.idle || 0]);
          if (d.h.length > 10) d.h.shift();
        }
        d.start = Game.time; d.idle = 0; d.broken = false; d.cap = s.energyCapacity;
      }
      if (s.energy === 0) d.idle = (d.idle || 0) + 1;
      d.e = s.energy; d.t = Game.time;
    }
  }
}

// [добыча в тик, потолок, упущено, простой, циклов, добыча до последнего цикла] — средние за последние 10 циклов
function sourceStat(rn, s) {
  const d = Memory.rooms[rn] && Memory.rooms[rn].srcStat && Memory.rooms[rn].srcStat[s.id];
  if (!d || !d.h.length) return [null, Math.round(s.energyCapacity / ENERGY_REGEN_TIME * 100) / 100, null, null, 0];
  const n = d.h.length, avg = i => d.h.reduce((a, x) => a + x[i], 0) / n;
  const prev = d.prev !== undefined ? d.prev : (n > 1 ? Math.round(d.h.slice(0, -1).reduce((a, x) => a + x[0], 0) / (n - 1) * 100) / 100 : null);
  return [Math.round(avg(0) * 100) / 100, Math.round(avg(1) * 100) / 100, Math.round(avg(2)), Math.round(avg(3)), n, prev];
}

// ---------- Дороги там, где крипы ходят чаще ----------

function trackStep(c) {
  const m = c.memory, p = c.pos, i = p.x * 50 + p.y;
  if (m.lp === i && m.lr === p.roomName) return;
  const prev = m.lp, prevRoom = m.lr, worked = m.wk;
  if (prev !== undefined && prevRoom === p.roomName) m.dir = dirOf(p.x - Math.floor(prev / 50), p.y - prev % 50);
  m.lp = i; m.lr = p.roomName; m.wk = false;
  if (prev === undefined || worked) return; // где крип работал на месте, дорогу не считаем
  addHeat(prevRoom, prev);
}

// Направление шага как в игре: 1 вверх, дальше по часовой до 8
function dirOf(dx, dy) {
  dx = Math.sign(dx); dy = Math.sign(dy);
  return [[8, 1, 2], [7, 0, 3], [6, 5, 4]][dy + 1][dx + 1] || undefined;
}

function addHeat(roomName, i) {
  const x = Math.floor(i / 50), y = i % 50;
  if (x === 0 || y === 0 || x === 49 || y === 49) return;
  const mem = Memory.rooms[roomName] || (Memory.rooms[roomName] = {});
  const heat = mem.heat || (mem.heat = {});
  const e = heat[i];
  const left = e ? e[0] - (Game.time - e[1]) : 0; // каждый тик клетка теряет 1 очко
  const score = left > 0 ? left + CFG.roadStep : CFG.roadNew;
  heat[i] = [score, Game.time];
  if (score >= CFG.roadThreshold && Game.rooms[roomName]) tryRoad(Game.rooms[roomName], x, y, heat, i);
}

function tryRoad(room, x, y, heat, i) {
  if (room.getTerrain().get(x, y) & TERRAIN_MASK_WALL) { delete heat[i]; return; }
  const st = room.lookForAt(LOOK_STRUCTURES, x, y);
  if (st.some(s => s.structureType === STRUCTURE_ROAD)) return; // дорога уже есть — продолжаем считать, ходят ли по ней
  if (st.length) { delete heat[i]; return; }
  if (room.lookForAt(LOOK_CONSTRUCTION_SITES, x, y).length) return;
  if (room.lookForAt(LOOK_FLAGS, x, y).some(f => f.name.startsWith('ban'))) { delete heat[i]; return; }
  if (room.find(FIND_MY_CONSTRUCTION_SITES).length >= CFG.maxSites) return; // лимит на комнату
  if (!roadsAllowed(room)) return; // в чужой комнате — только во втором режиме и при контейнерах
  room.createConstructionSite(x, y, STRUCTURE_ROAD); // очки не стираем: по ним видно, ходят ли по дороге
}

// ================= Дальние комнаты =================
// План на каждую комнату задаётся на сайте: CFG.remotes = { W1N1: { base: 1, mode: 1 | 2 } }
// Режим 1 — воровство: воры копают и везут на базу.
// Режим 2 — резерв + контейнеры: клеймер, шахтёры, дальнобойщики. Пока на клеймера не хватает вместимости, работает как режим 1.

const CLAIM_BODY = [CLAIM, MOVE];
const MULTI = { plainCost: 2, swampCost: 10, maxRooms: 16, maxOps: 6000 };

function remoteMem(rn) {
  if (!Memory.remotes) Memory.remotes = {};
  return Memory.remotes[rn] || (Memory.remotes[rn] = {});
}
function remotePlans() { return CFG.remotes || {}; }
function baseRoomOf(num) {
  for (const n in Game.spawns) if (Game.spawns[n].memory.num === num) return Game.spawns[n].room;
  return null;
}
function travelTo(c, rn, range) {
  const rm = remoteMem(rn);
  const s = rm.sources && rm.sources[0];
  c.moveTo(s ? new RoomPosition(s.x, s.y, rn) : new RoomPosition(25, 25, rn), { reusePath: 50, range: s ? (range || 1) : 20 });
  say(c, 'travel');
}

// ---------- Колонии: разведка, уровни 1–3, враги ----------
// Этап в памяти (rm.stage): нет — ещё не разведана; 'red' — разведчик видел врага;
// 1 — курьеры; 2 — стройка (шахтёры ставят контейнеры, клеймер); 3 — контейнеры и резерв, возят дальнобойщики.
// Оранжевая — rm.redT есть, но игрок разрешил курьеров (plan.okCour === rm.redT): только 1 уровень.
function planned(rn) { const p = remotePlans()[rn]; return p && p.mode ? p : null; }
function colonyList(num) {
  return Object.keys(remotePlans()).filter(rn => { const p = planned(rn); return p && p.base === num; })
    .sort((a, b) => ((remotePlans()[a].ord || 0) - (remotePlans()[b].ord || 0)) || (a < b ? -1 : 1));
}
function updateColonies(ri) {
  if (Memory.remotes) for (const rn in Memory.remotes) if (!planned(rn)) delete Memory.remotes[rn]; // заброшенные — забываем
  const nums = [...new Set(Object.values(Game.spawns).map(s => s.memory.num))];
  for (const num of nums) {
    const home = baseRoomOf(num), list = colonyList(num);
    if (!home || !list.length) continue;
    for (const rn of list) {
      const rm = remoteMem(rn), plan = planned(rn);
      // Разрешения игрока: относятся к тому случаю, когда комната покраснела
      if (rm.redT) {
        if (plan.okDev === rm.redT) { rm.redT = null; rm.hostile = null; if (rm.stage === 'red') rm.stage = 1; }
        else if (plan.okCour === rm.redT && rm.stage === 'red') rm.stage = 1;
      }
      // 2 → 3: у всех источников контейнеры и клеймер держит резерв
      const room = Game.rooms[rn];
      if (rm.stage === 2 && room && room.controller) {
        const srcs = room.find(FIND_SOURCES), cc = roomContainers(room), rv = room.controller.reservation;
        if (srcs.length && srcs.every(s => cc.src[s.id]) && rv && rv.username === myName()) rm.stage = 3;
      }
    }
    // 1 → 2: только одна стройка за раз; прошлая колония уже везёт домой дальнобойщиками; базе по силам клеймер
    const st = rn => remoteMem(rn).stage;
    if (home.energyCapacityAvailable >= bodyCost(CLAIM_BODY) && !list.some(rn => st(rn) === 2) &&
        list.every(rn => st(rn) !== 3 || remoteMem(rn).firstLhaul)) {
      const next = list.find(rn => st(rn) === 1 && !remoteMem(rn).redT);
      if (next) remoteMem(next).stage = 2;
    }
    for (const rn of list) { const s = st(rn); remoteMem(rn).mode = s === 1 ? 1 : (s === 2 || s === 3) ? 2 : 0; }
  }
}
let _me = null;
function myName() {
  if (_me) return _me;
  const s = Game.spawns[Object.keys(Game.spawns)[0]];
  return (_me = s ? s.owner.username : '');
}
// Разведчик нужен, если есть неразведанные или красные комнаты
function needScout(num) {
  return colonyList(num).some(rn => { const s = remoteMem(rn).stage; return s === undefined || s === 'red'; });
}
// Разведчик видит комнату: первый раз решает этап; врагов запоминает всегда
function scoutObserve(room) {
  const rm = remoteMem(room.name);
  rm.checkT = Game.time;
  const hs = room.find(FIND_HOSTILE_CREEPS);
  if (hs.length) {
    rm.hostile = { t: Game.time, list: hs.slice(0, 8).map(h => [h.pos.x, h.pos.y, h.owner.username, bodyStr(h)]) };
    if (!rm.redT) { rm.redT = Game.time; rm.stage = 'red'; rm.firstThief = null; }
  } else if (rm.stage === undefined) rm.stage = 1;
  rm.sources = room.find(FIND_SOURCES).map(s => ({ id: s.id, x: s.pos.x, y: s.pos.y }));
  if (room.controller) rm.ctl = { x: room.controller.pos.x, y: room.controller.pos.y };
}
// Держится ли разведчик за комнату: курьеры ещё ничего не довезли или шахтёры ещё не пришли
function scoutHold(rn, ri) {
  const rm = remoteMem(rn);
  return (rm.stage === 1 && !rm.firstThief) || (rm.stage === 2 && !(ri[rn] && ri[rn].minersHere));
}
function nextScoutRoom(list, cur) {
  const fresh = list.find(rn => remoteMem(rn).stage === undefined);
  if (fresh) return fresh;
  const reds = list.filter(rn => remoteMem(rn).stage === 'red').sort((a, b) => (remoteMem(a).checkT || 0) - (remoteMem(b).checkT || 0));
  return reds[0] || cur;
}
function runScout(c, ri) {
  const m = c.memory, list = colonyList(m.num);
  if (!list.length) { recycle(c); return; }
  let t = list.includes(m.troom) ? m.troom : null;
  const inside = c.pos.x > 1 && c.pos.y > 1 && c.pos.x < 48 && c.pos.y < 48;
  if (t && c.room.name === t && inside) scoutObserve(c.room);
  if (!t || (c.room.name === t && inside && !scoutHold(t, ri))) { t = nextScoutRoom(list, t); m.troom = t; }
  if (!t) { say(c, 'idle'); return; }
  if (c.room.name !== t || !inside) { c.moveTo(new RoomPosition(25, 25, t), { reusePath: 50, range: 20 }); say(c, 'travel'); return; }
  // Встаёт в стороне: не у источников, не у контроллера, не на постройках и не у края
  if (!m.spot || m.spot[2] !== t) m.spot = scoutSpot(c.room);
  if (m.spot && (c.pos.x !== m.spot[0] || c.pos.y !== m.spot[1])) c.moveTo(m.spot[0], m.spot[1], { reusePath: 20 });
  say(c, 'scout');
}
function scoutSpot(room) {
  const terrain = room.getTerrain(), srcs = room.find(FIND_SOURCES), ctl = room.controller;
  for (let r = 0; r <= 20; r++) for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
    const x = 25 + dx, y = 25 + dy;
    if (x < 5 || y < 5 || x > 44 || y > 44 || (terrain.get(x, y) & TERRAIN_MASK_WALL)) continue;
    if (room.lookForAt(LOOK_STRUCTURES, x, y).length) continue;
    if (srcs.some(s => s.pos.getRangeTo(x, y) <= 3) || (ctl && ctl.pos.getRangeTo(x, y) <= 4)) continue;
    return [x, y, room.name];
  }
  return null;
}
// Комнату забросили: курьер становится рабочим, дальнобойщик — носильщиком; шахтёр и клеймер идут на переработку
function leaveColony(c) {
  const m = c.memory;
  if (m.role === 'courier') { m.role = 'worker'; delete m.troom; m.src = null; m.full = false; m.task = null; return false; }
  if (m.role === 'lhauler') { m.role = 'hauler'; delete m.troom; m.take = null; return false; }
  if (m.role === 'miner' || m.role === 'claimer') { recycle(c); return true; }
  return false;
}
function recycle(c) {
  const home = Game.rooms[c.memory.home], sp = home && home.find(FIND_MY_SPAWNS)[0];
  if (!sp) { say(c, 'idle'); return; }
  if (sp.recycleCreep(c) === ERR_NOT_IN_RANGE) c.moveTo(sp, { reusePath: 50 });
  say(c, 'home');
}

// ---------- Занятость спавна за последние 1500 тиков (15 корзин по 100) ----------
function trackSpawnBusy() {
  const k = Math.floor(Game.time / 100);
  for (const name in Game.spawns) {
    const s = Game.spawns[name], mm = s.memory;
    if (!mm.bz || mm.bzK === undefined || k - mm.bzK >= 15) { mm.bz = new Array(15).fill(0); mm.bzK = k; mm.bzT = mm.bzT || Game.time; }
    while (mm.bzK < k) { mm.bzK++; mm.bz[mm.bzK % 15] = 0; }
    if (s.spawning) mm.bz[k % 15]++;
  }
}
function spawnBusyPct(s) {
  const mm = s.memory; if (!mm.bz) return 0;
  const span = Math.min(Game.time - mm.bzT + 1, 1400 + Game.time % 100 + 1);
  return Math.round(mm.bz.reduce((a, b) => a + b, 0) / Math.max(1, span) * 100);
}

// Каждый тик: что видно в дальних комнатах, нормы курьеров и дальнобойщиков
function updateRemotes(ri) {
  for (const rn in remotePlans()) {
    const plan = remotePlans()[rn], rm = remoteMem(rn), base = baseRoomOf(plan.base);
    if (!base || !plan.mode || !rm.mode) continue;
    const room = Game.rooms[rn];
    if (!room) continue;
    const sources = room.find(FIND_SOURCES);
    rm.sources = sources.map(s => ({ id: s.id, x: s.pos.x, y: s.pos.y }));
    if (room.controller) rm.ctl = { x: room.controller.pos.x, y: room.controller.pos.y };
    const info = ri[rn] || {};
    if (rm.mode === 1) {
      // Воры: сколько надо добывать в тик, чтобы успеть до восстановления
      if (rm.tn === undefined || rm.tn < CFG.thiefMin) rm.tn = CFG.thiefMin;
      const rates = sources.map(s => s.energy === 0 ? 0 : (s.ticksToRegeneration ? s.energy / s.ticksToRegeneration : Infinity));
      if (rates.some(r => r > CFG.thiefUpRate)) {
        rm.tDown = 0;
        if ((info.thieves || 0) === (info.thievesOut || 0) && (info.thieves || 0) >= rm.tn &&
            Game.time - (rm.tLast || 0) >= CFG.thiefUpWait) rm.tn++;
      } else {
        if (rates.length && rates.every(r => r < CFG.thiefDownRate)) rm.tDown = (rm.tDown || 0) + 1;
        rm.tDown = (rm.tDown || 0) + (info.thievesIdle || 0);
        if (rm.tDown >= CFG.thiefDownTicks) { if (rm.tn > CFG.thiefMin && rm.tn - 1 >= (info.thieves || 0) - CFG.normDownGap) rm.tn--; rm.tDown = 0; }
      }
    } else {
      // Дальнобойщики: норма в комплектах, начинается с N на контейнер
      const cc = roomContainers(room);
      if (!cc.srcList.length) continue;
      const start = CFG.lhaulerStartSets * cc.srcList.length;
      if (rm.hs === undefined || rm.hs < start) rm.hs = start;
      const fills = cc.srcList.map(c => fillOf(c) * 100);
      const bcs = roomContainers(base).all;
      const baseFull = bcs.length && bcs.every(c => fillOf(c) * 100 > CFG.lhaulerUpPct);
      if (fills.some(f => f > CFG.lhaulerUpPct) && !baseFull) {
        rm.hDown = 0;
        if ((info.lhaulers || 0) === (info.lhaulersOut || 0) && Game.time - (rm.hLast || 0) >= CFG.lhaulerUpWait) rm.hs++;
      } else {
        if (fills.every(f => f < CFG.lhaulerDownPct)) rm.hDown = (rm.hDown || 0) + 1;
        rm.hDown = (rm.hDown || 0) + (info.lhaulersIdle || 0);
        if (rm.hDown >= CFG.lhaulerDownTicks) { if (rm.hs > start && rm.hs - 1 >= (info.lsets || 0) - CFG.normDownGap) rm.hs--; rm.hDown = 0; }
      }
    }
  }
}

// Спавн для дальних комнат — только когда база сама в порядке
function spawnRemote(room, spawn, make, fits, ri) {
  const num = spawn.memory.num;
  // Разведчик: одна часть MOVE, один на базу, когда есть что разведать или перепроверить
  if (needScout(num) && !Object.values(Game.creeps).some(c => c.memory.role === 'scout' && c.memory.num === num)) {
    if (fits([MOVE])) make([MOVE], 's', { role: 'scout', num: num });
    return true;
  }
  for (const rn of colonyList(num)) {
    const rm = remoteMem(rn), info = ri[rn] || { thieves: 0, claimers: [], miners: {}, lsets: 0 };
    if (!rm.mode) continue;
    if (rm.mode === 2) {
      // Клеймер — заранее: спавн + дорога + запас
      const lead = CLAIM_BODY.length * CREEP_SPAWN_TIME + (rm.claimTravel || 100) + CFG.claimLead;
      if (!info.claimers.some(t => t > lead) && fits(CLAIM_BODY)) { make(CLAIM_BODY, 'c', { role: 'claimer', troom: rn }); return true; }
      // Шахтёры: на источник с контейнером — сколько мест (до нормы), без контейнера — один, чтобы его поставить
      const vis = Game.rooms[rn], cc = vis ? roomContainers(vis) : null;
      const mBody = minerBody(room.energyCapacityAvailable);
      for (const s of rm.sources || []) {
        const src = vis && Game.getObjectById(s.id), cont = cc && src ? cc.src[src.id] : null;
        const need = cont ? Math.min(CFG.minersPerSource, minerSpots(vis, src, cont).length) : 1;
        const tr = remoteTravel(rm, spawn, s, rn, mBody);
        const lead = mBody.length * CREEP_SPAWN_TIME + tr;
        const ttls = (info.miners[s.id] || []).slice().sort((x, y) => y - x).slice(0, need);
        if (ttls.length < need || ttls[ttls.length - 1] <= lead) { if (fits(mBody)) make(mBody, 'm', { role: 'miner', troom: rn, sid: s.id }); return true; }
      }
      // Дальнобойщики
      if (rm.hs) {
        const missing = rm.hs - info.lsets;
        if (missing >= CFG.haulerMinSets) {
          const k = Math.ceil(missing / CFG.haulerMaxSets);
          const sets = Math.min(CFG.haulerMaxSets, Math.max(CFG.haulerMinSets, Math.ceil(missing / k)), Math.floor(room.energyCapacityAvailable / 100));
          const body = haulerBody(sets);
          if (fits(body)) make(body, 'l', { role: 'lhauler', troom: rn });
          return true;
        }
      }
    } else {
      // Курьеры
      if ((info.thieves || 0) < (rm.tn || CFG.thiefMin)) {
        const body = workerBody(room.energyCapacityAvailable);
        if (body && fits(body)) make(body, 't', { role: 'courier', troom: rn });
        return true;
      }
    }
  }
  return false;
}

function remoteTravel(rm, spawn, s, rn, body) {
  const t = rm.travel || (rm.travel = {});
  if (!t[s.id]) {
    const r = PathFinder.search(spawn.pos, { pos: new RoomPosition(s.x, s.y, rn), range: 1 }, MULTI);
    t[s.id] = [r.cost, r.path.length];
  }
  const [cost, steps] = t[s.id];
  const work = body.filter(p => p !== MOVE && p !== CARRY).length, move = body.filter(p => p === MOVE).length;
  return Math.max(steps, Math.ceil(cost * work / (2 * move)));
}

// Контейнер в дальней комнате: те же правила, но «ближе» — к ближайшему контейнеру базы
function placeRemoteContainer(room, src, home) {
  if (room.find(FIND_MY_CONSTRUCTION_SITES).length) return;
  const hb = Game.rooms[home];
  if (!hb) return;
  const goals = (roomContainers(hb).all.length ? roomContainers(hb).all : hb.find(FIND_MY_SPAWNS)).map(o => ({ pos: o.pos, range: 1 }));
  const terrain = room.getTerrain();
  let best = null, bestSpots = 0, bestCost = Infinity;
  for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) !== 2) continue;
    const x = src.pos.x + dx, y = src.pos.y + dy;
    if (x < 1 || y < 1 || x > 48 || y > 48 || (terrain.get(x, y) & TERRAIN_MASK_WALL)) continue;
    if (room.lookForAt(LOOK_STRUCTURES, x, y).some(s => s.structureType !== STRUCTURE_ROAD)) continue;
    const spots = Math.min(CFG.minersPerSource, commonTiles(src, x, y).filter(p => walkable(room, p[0], p[1])).length);
    if (!spots || spots < bestSpots) continue;
    const r = PathFinder.search(new RoomPosition(x, y, room.name), goals, MULTI);
    if (r.incomplete) continue;
    if (spots > bestSpots || r.cost < bestCost) { best = [x, y]; bestSpots = spots; bestCost = r.cost; }
  }
  if (best) room.createConstructionSite(best[0], best[1], STRUCTURE_CONTAINER);
}

function remoteSiteNear(src) {
  return src.pos.findInRange(FIND_MY_CONSTRUCTION_SITES, 2, { filter: s => s.structureType === STRUCTURE_CONTAINER })[0];
}

// Шахтёр дальней комнаты: пока нет контейнера — ставит и строит его, потом работает как обычный шахтёр
function runRemoteMiner(c, loot, srcLoad) {
  const m = c.memory;
  if (c.room.name !== m.troom) { travelTo(c, m.troom); return; }
  let src = m.sid && Game.getObjectById(m.sid);
  if (!src) { src = c.pos.findClosestByRange(FIND_SOURCES); if (!src) return; m.sid = src.id; }
  const cont = roomContainers(c.room).src[src.id];
  if (cont) { m.cid = cont.id; runMiner(c, loot); return; }
  let site = remoteSiteNear(src);
  if (!site) placeRemoteContainer(c.room, src, m.home);
  if (!c.pos.isNearTo(src)) { c.moveTo(src, { reusePath: 20 }); say(c, 'harvest'); return; }
  const gain = c.getActiveBodyparts(WORK) * HARVEST_POWER;
  if (site && c.store[RESOURCE_ENERGY] > 0 && c.store.getFreeCapacity() < gain) { if (c.build(site) === OK) m.wk = true; say(c, 'build'); return; }
  if (src.energy > 0 && c.store.getFreeCapacity() >= Math.min(gain, src.energy)) { if (c.harvest(src) === OK) m.wk = true; say(c, 'harvest'); }
  else if (site && c.store[RESOURCE_ENERGY] > 0) { if (c.build(site) === OK) m.wk = true; say(c, 'build'); }
  else say(c, 'wait');
}

// Отвезти энергию на базу: в ближайший по пути контейнер базы (если их нет — в спавн и экстеншены)
function deliverHome(c) {
  const m = c.memory, home = Game.rooms[m.home];
  if (!home) return;
  let t = m.drop && Game.getObjectById(m.drop);
  if (t && t.store.getFreeCapacity(RESOURCE_ENERGY) === 0) t = null;
  if (!t) {
    const conts = roomContainers(home).all.filter(x => x.store.getFreeCapacity(RESOURCE_ENERGY) > 0);
    const list = conts.length ? conts : home.find(FIND_MY_STRUCTURES, { filter: s =>
      (s.structureType === STRUCTURE_SPAWN || s.structureType === STRUCTURE_EXTENSION) && s.store.getFreeCapacity(RESOURCE_ENERGY) > 0 });
    if (!list.length) { say(c, 'idle'); return; }
    const r = PathFinder.search(c.pos, list.map(o => ({ pos: o.pos, range: 1 })), MULTI);
    const end = r.path.length ? r.path[r.path.length - 1] : c.pos;
    t = list.find(o => end.getRangeTo(o) <= 1) || list[0];
    m.drop = t.id;
  }
  const r = c.transfer(t, RESOURCE_ENERGY);
  if (r === OK) {
    m.wk = true; m.drop = null;
    // Первая довезённая энергия: для очереди колоний
    if (m.troom && planned(m.troom)) {
      const rm = remoteMem(m.troom);
      if (m.role === 'courier' && !rm.firstThief) rm.firstThief = Game.time;
      if (m.role === 'lhauler' && !rm.firstLhaul) rm.firstLhaul = Game.time;
    }
  }
  else if (r === ERR_NOT_IN_RANGE) c.moveTo(t, { reusePath: 50 });
  say(c, 'home');
}

// Вор: копает в дальней комнате и везёт на базу. Во втором режиме ещё ставит и строит там контейнеры.
function runThief(c, loot, srcLoad) {
  const m = c.memory, rm = remoteMem(m.troom);
  if (!m.out) { m.out = Game.time; rm.tLast = Game.time; }
  const energy = c.store[RESOURCE_ENERGY];
  if (m.full && energy === 0) m.full = false;
  else if (!m.full && c.store.getFreeCapacity() === 0) m.full = true;
  if (m.full) {
    // Во втором режиме сначала — стройка контейнеров
    if (rm.mode === 2 && c.room.name === m.troom) {
      const site = c.room.find(FIND_MY_CONSTRUCTION_SITES, { filter: s => s.structureType === STRUCTURE_CONTAINER })[0];
      if (site) { const r = c.build(site); if (r === ERR_NOT_IN_RANGE) c.moveTo(site, { reusePath: 20, range: 3 }); else if (r === OK) m.wk = true; say(c, 'build'); return; }
    }
    deliverHome(c);
    return;
  }
  if (c.room.name !== m.troom) { travelTo(c, m.troom); return; }
  let src = m.src && Game.getObjectById(m.src);
  if (!src || (src.energy === 0 && c.pos.getRangeTo(src) > 1)) {
    let best = null, bestLoad = Infinity;
    for (const s of c.room.find(FIND_SOURCES)) {
      const load = (srcLoad[s.id] || 0) - (m.src === s.id ? 1 : 0);
      if (s.energy > 0 && load < bestLoad) { best = s; bestLoad = load; }
    }
    if (best) { if (m.src && srcLoad[m.src]) srcLoad[m.src]--; m.src = best.id; srcLoad[best.id] = (srcLoad[best.id] || 0) + 1; src = best; }
  }
  if (!src) { if (energy > 0) m.full = true; say(c, 'idle'); return; }
  if (rm.mode === 2 && !roomContainers(c.room).src[src.id] && !remoteSiteNear(src)) placeRemoteContainer(c.room, src, m.home);
  const r = c.harvest(src);
  if (r === OK) m.wk = true; else if (r === ERR_NOT_IN_RANGE) c.moveTo(src, { reusePath: 20 });
  say(c, 'harvest');
}

// Клеймер: стоит вплотную к контроллеру и держит резерв
function runClaimer(c) {
  const m = c.memory, rm = remoteMem(m.troom);
  if (c.room.name !== m.troom || !c.room.controller) {
    c.moveTo(rm.ctl ? new RoomPosition(rm.ctl.x, rm.ctl.y, m.troom) : new RoomPosition(25, 25, m.troom), { reusePath: 50, range: 1 });
    say(c, 'travel'); return;
  }
  const ctl = c.room.controller;
  if (!c.pos.isNearTo(ctl)) { c.moveTo(ctl, { reusePath: 20 }); say(c, 'travel'); return; }
  if (!m.arrived) { m.arrived = true; rm.claimTravel = CREEP_CLAIM_LIFE_TIME - c.ticksToLive; } // сколько ехал — для следующей смены
  if (c.reserveController(ctl) === OK) m.wk = true;
  say(c, 'claim');
}

// Дальнобойщик: только из контейнеров дальней комнаты — на базу
function runLHauler(c, res) {
  const m = c.memory, rm = remoteMem(m.troom);
  if (!m.out) { m.out = Game.time; rm.hLast = Game.time; }
  const energy = c.store[RESOURCE_ENERGY];
  if (m.full && energy === 0) m.full = false;
  else if (!m.full && c.store.getFreeCapacity() === 0) { m.full = true; m.take = null; }
  if (m.full) { deliverHome(c); return; }
  if (c.room.name !== m.troom) { travelTo(c, m.troom, 3); return; }
  let t = m.take ? Game.getObjectById(m.take.id) : null;
  if (t && t.store[RESOURCE_ENERGY] === 0) { t = null; m.take = null; }
  if (!t) {
    let best = null, bestLeft = 0;
    for (const x of roomContainers(c.room).srcList) {
      const left = x.store[RESOURCE_ENERGY] - (res.take[x.id] || 0);
      if (left > bestLeft) { best = x; bestLeft = left; }
    }
    if (best) { const a = Math.min(c.store.getFreeCapacity(), bestLeft); m.take = { id: best.id, a: a }; res.take[best.id] = (res.take[best.id] || 0) + a; t = best; }
  }
  if (!t) { if (energy > 0) m.full = true; say(c, 'idle'); return; }
  const r = c.withdraw(t, RESOURCE_ENERGY);
  if (r === OK) { m.wk = true; m.take = null; } else if (r === ERR_NOT_IN_RANGE) c.moveTo(t, { reusePath: 20 });
  say(c, 'take');
}

function homeHasWork(home) {
  return home.find(FIND_MY_CONSTRUCTION_SITES).length > 0;
}

// Нужна ли в дальней комнате работа для рабочего: стройка или ремонт дорог
function remoteWork(room) {
  return room.find(FIND_MY_CONSTRUCTION_SITES)[0] ||
    room.find(FIND_STRUCTURES, { filter: s => s.structureType === STRUCTURE_ROAD && s.hits < s.hitsMax * CFG.repairPercent / 100 && roadUsed(s) })[0] || null;
}

// Раз в 10 тиков: если в комнате второго режима есть работа и там никого — отправляем одного рабочего базы
function assignRemoteWorkers() {
  for (const rn in remotePlans()) {
    const rm = remoteMem(rn), room = Game.rooms[rn], plan = remotePlans()[rn];
    if (rm.mode !== 2 || !room || !roomContainers(room).srcList.length || !remoteWork(room)) continue;
    const home = baseRoomOf(plan.base);
    if (!home) continue;
    const ws = Object.values(Game.creeps).filter(c => c.memory.role === 'worker' && c.memory.home === home.name && !c.spawning);
    if (ws.some(c => c.memory.remote === rn) || (ws.length < 2 && room && homeHasWork(home))) continue; // если дома есть работа — одного оставляем
    const w = ws.find(c => !c.memory.remote);
    if (w) { w.memory.remote = rn; w.memory.task = null; w.memory.take = null; w.memory.src = null; }
  }
}

// Рабочий на выезде: энергия из тамошних контейнеров, строит, потом чинит дороги; работы нет — домой
function runRemoteWorker(c) {
  const m = c.memory;
  if (!planned(m.remote)) { m.remote = null; return false; }
  const room = Game.rooms[m.remote];
  if (room && !remoteWork(room)) { m.remote = null; return false; }
  if (c.room.name !== m.remote) { travelTo(c, m.remote, 3); return true; }
  const energy = c.store[RESOURCE_ENERGY];
  if (m.full && energy === 0) m.full = false;
  else if (!m.full && c.store.getFreeCapacity() === 0) m.full = true;
  if (!m.full) {
    const conts = roomContainers(c.room).all.filter(x => x.store[RESOURCE_ENERGY] >= 50);
    const t = c.pos.findClosestByRange(conts);
    if (!t) { if (energy > 0) m.full = true; else { say(c, 'wait'); return true; } }
    else { const r = c.withdraw(t, RESOURCE_ENERGY); if (r === ERR_NOT_IN_RANGE) c.moveTo(t, { reusePath: 20 }); else if (r === OK) m.wk = true; say(c, 'take'); return true; }
  }
  const site = c.pos.findClosestByRange(FIND_MY_CONSTRUCTION_SITES);
  const t = site || c.pos.findClosestByRange(FIND_STRUCTURES, { filter: s => s.structureType === STRUCTURE_ROAD && s.hits < s.hitsMax && roadUsed(s) });
  if (!t) { m.remote = null; return false; }
  const r = site ? c.build(t) : c.repair(t);
  if (r === ERR_NOT_IN_RANGE) c.moveTo(t, { reusePath: 20, range: 3 }); else if (r === OK) m.wk = true;
  say(c, site ? 'build' : 'repair');
  return true;
}

// Дороги в чужой комнате: только во втором режиме и когда там уже стоят контейнеры
function roadsAllowed(room) {
  if (room.controller && room.controller.my) return true;
  const plan = remotePlans()[room.name];
  if (!plan) return false;
  return remoteMem(room.name).mode === 2 && roomContainers(room).srcList.length > 0;
}


function cleanHeat() {
  for (const rn in Memory.rooms) {
    const heat = Memory.rooms[rn].heat;
    if (!heat) continue;
    for (const k in heat) if (heat[k][0] - (Game.time - heat[k][1]) <= 0) delete heat[k];
  }
}

// ---------- Карта и сводка для сайта ----------
// Сегмент 1: крипы, запасы энергии, источники, контроллеры, стройка и сводка (часто)
// Сегмент 2: расположение построек (раз в 100 тиков)

const BODY = { work: 'W', carry: 'C', move: 'M', attack: 'A', ranged_attack: 'R', heal: 'H', claim: 'K', tough: 'T' };

function bodyStr(c) {
  let s = '';
  for (const p of c.body) s += p.hits > 0 ? BODY[p.type] : BODY[p.type].toLowerCase();
  return s;
}

function taskOf(c) { return c.memory.s || ''; }

function makeStats() {
  const roles = {}, hsz = {};
  let total = 0;
  for (const name in Game.creeps) {
    const m = Game.creeps[name].memory;
    const r = roles[m.home] || (roles[m.home] = {});
    r[m.role] = (r[m.role] || 0) + 1;
    total++;
    if (m.role === 'hauler') {
      const hs = hsz[m.home] || (hsz[m.home] = {}), n = Game.creeps[name].body.filter(p => p.type === CARRY).length;
      hs[n] = (hs[n] || 0) + 1;
    }
  }
  const byRoom = {};
  for (const name in Game.spawns) {
    const s = Game.spawns[name];
    const b = byRoom[s.room.name] || (byRoom[s.room.name] = { num: s.memory.num, spawns: [] });
    b.spawns.push(name);
    if (s.memory.num < b.num) b.num = s.memory.num;
  }
  const bases = [];
  for (const rn in byRoom) {
    const room = Game.rooms[rn], c = room.controller;
    const ext = room.find(FIND_MY_STRUCTURES, { filter: s => s.structureType === STRUCTURE_EXTENSION }).length;
    bases.push({
      num: byRoom[rn].num, room: rn, spawns: byRoom[rn].spawns,
      rcl: c.level, progress: c.progress || 0, progressTotal: c.progressTotal || 0,
      energy: room.energyAvailable, energyCap: room.energyCapacityAvailable,
      ext: ext, extMax: CONTROLLER_STRUCTURES[STRUCTURE_EXTENSION][c.level] || 0,
      sites: room.find(FIND_MY_CONSTRUCTION_SITES).length,
      conts: roomContainers(room).all.length,
      hNorm: Memory.rooms[rn] && Memory.rooms[rn].hSets ? Memory.rooms[rn].hSets + ' компл.' : 0,
      hSets: Memory.rooms[rn] && Memory.rooms[rn].hSets || 0, hSizes: hsz[rn] || {},
      researchers: researchersFor(byRoom[rn].num),
      sources: room.find(FIND_SOURCES).map(s => [s.pos.x, s.pos.y].concat(sourceStat(rn, s))),
      roles: roles[rn] || {},
      busy: byRoom[rn].spawns.map(n => [n, spawnBusyPct(Game.spawns[n])]),
      colonies: colonyStats(byRoom[rn].num)
    });
  }
  bases.sort((a, b) => a.num - b.num);
  const anySpawn = Game.spawns[Object.keys(Game.spawns)[0]];
  return {
    ver: CODE_VER,
    me: anySpawn ? anySpawn.owner.username : '',
    gcl: Game.gcl.level, gclPct: Math.floor(Game.gcl.progress / Game.gcl.progressTotal * 100),
    cpu: { used: Math.round(Game.cpu.getUsed() * 10) / 10, limit: Game.cpu.limit, bucket: Game.cpu.bucket },
    creeps: total, bases: bases
  };
}

// Колонии базы для сводки: этап, крипы по ролям, источники
function colonyStats(num) {
  return colonyList(num).map(rn => {
    const rm = remoteMem(rn), roles = {}, room = Game.rooms[rn];
    for (const n in Game.creeps) { const m = Game.creeps[n].memory; if (m.troom === rn) roles[m.role] = (roles[m.role] || 0) + 1; }
    return { room: rn, st: rm.stage === undefined ? 0 : rm.stage, redT: rm.redT || 0,
      seen: rm.hostile ? Game.time - rm.hostile.t : null, cour: rm.firstThief ? Game.time - rm.firstThief : null,
      roles: roles,
      // Источники — как у базы: [x, y, добыча в тик, потолок, упущено, простой, циклов]
      src: (rm.sources || []).map(q => [q.x, q.y].concat(sourceStat(rn, (room && Game.getObjectById(q.id)) || { id: q.id, energyCapacity: SOURCE_ENERGY_NEUTRAL_CAPACITY }))) };
  });
}

function saveSegment(id, obj) {
  const str = JSON.stringify(obj);
  if (str.length > 100 * 1024) { console.log('Карта: сегмент ' + id + ' слишком большой, ' + str.length); return; }
  RawMemory.segments[id] = str;
}

function writeMap() {
  if (Memory.stats) delete Memory.stats; // старая сводка теперь живёт в сегменте
  const counts = Memory.mapCount || {};
  let changed = false;
  const rooms = {};
  for (const rn in Game.rooms) {
    const room = Game.rooms[rn];
    const r = rooms[rn] = { c: [], st: [], src: [], cs: [] };
    for (const c of room.find(FIND_CREEPS)) {
      if (c.spawning) continue;
      const mine = c.my ? 1 : 0;
      r.c.push([c.pos.x, c.pos.y, c.name, mine, bodyStr(c), c.store.getUsedCapacity() || 0, c.store.getCapacity() || 0,
        c.hits, c.hitsMax, c.ticksToLive || 0, mine ? (c.memory.role || '') : c.owner.username, mine ? taskOf(c) : '',
        mine ? (c.memory.dir || 0) : 0]);
    }
    const all = room.find(FIND_STRUCTURES);
    if (counts[rn] !== all.length) changed = true; // что-то достроили или разрушили
    for (const s of all) {
      if (s.store && s.structureType !== STRUCTURE_ROAD) {
        r.st.push([s.pos.x, s.pos.y, s.store.getUsedCapacity(RESOURCE_ENERGY) || 0, s.store.getCapacity(RESOURCE_ENERGY) || 0]);
      }
    }
    for (const s of room.find(FIND_SOURCES)) r.src.push([s.pos.x, s.pos.y, s.energy, s.energyCapacity, s.ticksToRegeneration || 0].concat(sourceStat(rn, s)));
    const ctl = room.controller;
    if (ctl) {
      const who = ctl.owner ? ctl.owner.username : (ctl.reservation ? ctl.reservation.username + ' (резерв)' : '');
      r.ctl = [ctl.pos.x, ctl.pos.y, ctl.level, ctl.progress || 0, ctl.progressTotal || 0, who, ctl.ticksToDowngrade || 0, ctl.my ? 1 : 0];
    }
    for (const s of room.find(FIND_CONSTRUCTION_SITES)) r.cs.push([s.pos.x, s.pos.y, s.structureType, s.progress, s.progressTotal, s.my ? 1 : 0]);
  }
  if (changed) writeMapStatic();
  RawMemory.setActiveSegments([1, 2]);
  // Колонии для карты: база, этап, когда покраснела, враги
  const col = {};
  for (const rn in remotePlans()) {
    const p = planned(rn); if (!p) continue;
    const rm = remoteMem(rn);
    col[rn] = { base: p.base, st: rm.stage === undefined ? 0 : rm.stage, redT: rm.redT || 0,
      hostile: rm.hostile ? { t: rm.hostile.t, list: rm.hostile.list } : null, cour: rm.firstThief || 0 };
  }
  saveSegment(1, { t: Game.time, at: Date.now(), staticT: Memory.mapStaticT, stats: makeStats(), rooms: rooms, col: col });
}

function writeMapStatic() {
  const rooms = {}, counts = {};
  for (const rn in Game.rooms) {
    const room = Game.rooms[rn];
    const list = rooms[rn] = [];
    const all = room.find(FIND_STRUCTURES);
    counts[rn] = all.length;
    for (const o of all) {
      if (o.structureType === STRUCTURE_CONTROLLER) continue;
      list.push([o.pos.x, o.pos.y, o.structureType, o.hits || 0, o.hitsMax || 0, o.my ? 1 : (o.owner ? 2 : 0)]);
    }
    for (const m of room.find(FIND_MINERALS)) list.push([m.pos.x, m.pos.y, 'mineral', m.mineralAmount, 0, 0, m.mineralType]);
  }
  // Вместе с постройками — настройки, с которыми работает код: сайт сравнивает с ними перед отправкой
  saveSegment(2, { t: Game.time, rooms: rooms, ver: CODE_VER, cfg: CFG });
  Memory.mapStaticT = Game.time;
  Memory.cfgVer = CODE_VER;
  Memory.mapCount = counts;
}
