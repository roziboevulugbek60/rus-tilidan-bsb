
const questions = [
  {
    uz: "Sog'lom turmush tarzi nima?",
    ru: "Что такое здоровый образ жизни?",
    uzOptions: ["Sog'lom hayot kechirish", "Faqat uxlash", "Ko'p shirinlik yeyish", "Sport qilmaslik"],
    ruOptions: ["Вести здоровый образ жизни", "Только спать", "Есть много сладкого", "Не заниматься спортом"],
    answer: 0,
    uzInfo: "Sog'lom turmush tarzi salomatlikni saqlashga yordam beradi.",
    ruInfo: "Здоровый образ жизни помогает сохранять здоровье."
  },
  {
    uz: "Qaysi mahsulotlar vitaminlarga boy?",
    ru: "Какие продукты богаты витаминами?",
    uzOptions: ["Meva va sabzavotlar", "Konfetlar", "Chipslar", "Gazli ichimliklar"],
    ruOptions: ["Фрукты и овощи", "Конфеты", "Чипсы", "Газированные напитки"],
    answer: 0,
    uzInfo: "Meva va sabzavotlarda ko'plab vitaminlar mavjud.",
    ruInfo: "Во фруктах и овощах содержится много витаминов."
  },
  {
    uz: "Kuniga necha marta tish tozalash tavsiya etiladi?",
    ru: "Сколько раз в день рекомендуется чистить зубы?",
    uzOptions: ["2 marta", "1 marta haftada", "10 marta", "Tozalash shart emas"],
    ruOptions: ["2 раза", "1 раз в неделю", "10 раз", "Чистить не обязательно"],
    answer: 0,
    uzInfo: "Tishlarni ertalab va kechqurun tozalash kerak.",
    ruInfo: "Зубы нужно чистить утром и вечером."
  },
  {
    uz: "Suv ichish nima uchun muhim?",
    ru: "Почему важно пить воду?",
    uzOptions: ["Organizm faoliyati uchun", "Faqat chanqoqni yo'qotish uchun", "Uyquni kamaytirish uchun", "Hech qanday foydasi yo'q"],
    ruOptions: ["Для работы организма", "Только чтобы убрать жажду", "Чтобы меньше спать", "Это бесполезно"],
    answer: 0,
    uzInfo: "Suv organizmdagi ko'plab jarayonlar uchun zarur.",
    ruInfo: "Вода необходима для многих процессов в организме."
  },
  {
    uz: "Jismoniy faollik nima beradi?",
    ru: "Что даёт физическая активность?",
    uzOptions: ["Tanani chiniqtiradi", "Har doim zarar keltiradi", "Uyquni yo'qotadi", "Hech narsa bermaydi"],
    ruOptions: ["Укрепляет организм", "Всегда вредит", "Убирает сон", "Ничего не даёт"],
    answer: 0,
    uzInfo: "Jismoniy faollik sog'liqni mustahkamlaydi.",
    ruInfo: "Физическая активность укрепляет здоровье."
  },
  {
    uz: "Uyqu nima uchun kerak?",
    ru: "Для чего нужен сон?",
    uzOptions: ["Dam olish va tiklanish uchun", "Vaqtni yo'qotish uchun", "Och qolish uchun", "Faqat tush ko'rish uchun"],
    ruOptions: ["Для отдыха и восстановления", "Чтобы терять время", "Чтобы голодать", "Только для сновидений"],
    answer: 0,
    uzInfo: "Uyqu tana va miyaga dam olish imkonini beradi.",
    ruInfo: "Сон даёт телу и мозгу возможность отдохнуть."
  },
  {
    uz: "Qaysi ichimlik kundalik ichish uchun yaxshi tanlov?",
    ru: "Какой напиток является хорошим выбором на каждый день?",
    uzOptions: ["Toza suv", "Energetik", "Juda shirin gazli ichimlik", "Shakarli sirop"],
    ruOptions: ["Чистая вода", "Энергетик", "Очень сладкая газировка", "Сладкий сироп"],
    answer: 0,
    uzInfo: "Suv organizm uchun zarur.",
    ruInfo: "Вода необходима организму."
  },
  {
    uz: "Shaxsiy gigiyena nima?",
    ru: "Что такое личная гигиена?",
    uzOptions: ["Tozalik qoidalariga rioya qilish", "Faqat sport qilish", "Ko'p televizor ko'rish", "Kam uxlash"],
    ruOptions: ["Соблюдение правил чистоты", "Только заниматься спортом", "Много смотреть телевизор", "Мало спать"],
    answer: 0,
    uzInfo: "Gigiyena kasalliklarning oldini olishga yordam beradi.",
    ruInfo: "Гигиена помогает предотвращать заболевания."
  },
  {
    uz: "Qo'llarni qachon yuvish kerak?",
    ru: "Когда нужно мыть руки?",
    uzOptions: ["Ovqatdan oldin va hojatxonadan keyin", "Faqat haftada bir marta", "Hech qachon", "Faqat uxlashdan oldin"],
    ruOptions: ["Перед едой и после туалета", "Только раз в неделю", "Никогда", "Только перед сном"],
    answer: 0,
    uzInfo: "Qo'l yuvish mikroblar tarqalishini kamaytiradi.",
    ruInfo: "Мытьё рук уменьшает распространение микробов."
  },
  {
    uz: "Nonushta nima uchun muhim?",
    ru: "Почему важен завтрак?",
    uzOptions: ["Kun uchun energiya beradi", "Uyquni uzaytiradi", "Suvga ehtiyojni yo'q qiladi", "Hech qanday ahamiyati yo'q"],
    ruOptions: ["Даёт энергию на день", "Продлевает сон", "Убирает потребность в воде", "Не имеет значения"],
    answer: 0,
    uzInfo: "Nonushta kunni boshlashga yordam beradi.",
    ruInfo: "Завтрак помогает начать день."
  },
  {
    uz: "Qaysi biri zararli odat?",
    ru: "Какая привычка вредна?",
    uzOptions: ["Chekish", "Kitob o'qish", "Sayr qilish", "Sport bilan shug'ullanish"],
    ruOptions: ["Курение", "Чтение книг", "Прогулки", "Занятия спортом"],
    answer: 0,
    uzInfo: "Chekish sog'liq uchun zararli.",
    ruInfo: "Курение вредно для здоровья."
  },
  {
    uz: "Kun tartibi nima?",
    ru: "Что такое режим дня?",
    uzOptions: ["Kun davomida ish va dam olish rejasi", "Faqat ovqatlanish", "Faqat uxlash", "Faqat o'yin o'ynash"],
    ruOptions: ["План работы и отдыха на день", "Только питание", "Только сон", "Только игры"],
    answer: 0,
    uzInfo: "Kun tartibi vaqtni to'g'ri taqsimlashga yordam beradi.",
    ruInfo: "Режим дня помогает правильно распределять время."
  },
  {
    uz: "Qaysi mahsulot oqsil manbai?",
    ru: "Какой продукт является источником белка?",
    uzOptions: ["Tuxum", "Shakar", "Gazli suv", "Konfet"],
    ruOptions: ["Яйцо", "Сахар", "Газированная вода", "Конфета"],
    answer: 0,
    uzInfo: "Tuxum oqsil manbalaridan biridir.",
    ruInfo: "Яйцо является одним из источников белка."
  },
  {
    uz: "Toza havoda yurish qanday foyda beradi?",
    ru: "Чем полезны прогулки на свежем воздухе?",
    uzOptions: ["Salomatlikni qo'llab-quvvatlaydi", "Har doim zararli", "Uyquni yo'q qiladi", "Hech qanday foydasi yo'q"],
    ruOptions: ["Поддерживают здоровье", "Всегда вредны", "Убирают сон", "Совсем бесполезны"],
    answer: 0,
    uzInfo: "Toza havoda sayr qilish foydali odatdir.",
    ruInfo: "Прогулки на свежем воздухе — полезная привычка."
  },
  {
    uz: "Qaysi biri foydali nonushta?",
    ru: "Какой завтрак можно считать полезным?",
    uzOptions: ["Tuxum, non va meva", "Faqat konfet", "Faqat chips", "Faqat shirin ichimlik"],
    ruOptions: ["Яйцо, хлеб и фрукт", "Только конфеты", "Только чипсы", "Только сладкий напиток"],
    answer: 0,
    uzInfo: "Turli foydali mahsulotlarni tanlash yaxshi.",
    ruInfo: "Хорошо выбирать разнообразные полезные продукты."
  },
  {
    uz: "Ekran qarshisida uzoq o'tirganda nima qilish kerak?",
    ru: "Что нужно делать при долгом сидении перед экраном?",
    uzOptions: ["Tanaffus qilish va harakatlanish", "Umuman qimirlamaslik", "Ekranga yaqin o'tirish", "Ko'zlarni dam oldirmaslik"],
    ruOptions: ["Делать перерывы и двигаться", "Совсем не двигаться", "Сидеть близко к экрану", "Не давать глазам отдыхать"],
    answer: 0,
    uzInfo: "Tanaffus qilish ko'z va tanaga dam beradi.",
    ruInfo: "Перерывы помогают отдохнуть глазам и телу."
  },
  {
    uz: "Qaysi mahsulot kalsiy manbai?",
    ru: "Какой продукт является источником кальция?",
    uzOptions: ["Sut", "Shakar", "Konfet", "Gazli suv"],
    ruOptions: ["Молоко", "Сахар", "Конфета", "Газированная вода"],
    answer: 0,
    uzInfo: "Sut mahsulotlari kalsiy manbai bo'lishi mumkin.",
    ruInfo: "Молочные продукты могут быть источником кальция."
  },
  {
    uz: "Meva va sabzavotlar tarkibida nimalar bor?",
    ru: "Что содержится во фруктах и овощах?",
    uzOptions: ["Vitaminlar va tolalar", "Faqat shakar", "Faqat tuz", "Faqat yog'"],
    ruOptions: ["Витамины и клетчатка", "Только сахар", "Только соль", "Только жир"],
    answer: 0,
    uzInfo: "Ular ko'plab foydali oziq moddalarni beradi.",
    ruInfo: "Они содержат много полезных питательных веществ."
  },
  {
    uz: "Sportdan oldin nima qilish foydali?",
    ru: "Что полезно делать перед спортом?",
    uzOptions: ["Badanni qizdirish", "Darhol og'ir mashq boshlash", "Suv ichmaslik", "Uzoq vaqt o'tirish"],
    ruOptions: ["Делать разминку", "Сразу начинать тяжёлую тренировку", "Не пить воду", "Долго сидеть"],
    answer: 0,
    uzInfo: "Qizish tanani mashqqa tayyorlaydi.",
    ruInfo: "Разминка подготавливает тело к тренировке."
  },
  {
    uz: "Ruhiy salomatlikni qo'llab-quvvatlashga nima yordam beradi?",
    ru: "Что помогает поддерживать психологическое здоровье?",
    uzOptions: ["Yaqinlar bilan suhbat", "Doim xavotirlanish", "Dam olmaslik", "Doim yolg'iz qolish"],
    ruOptions: ["Общение с близкими", "Постоянная тревога", "Отсутствие отдыха", "Всегда быть одному"],
    answer: 0,
    uzInfo: "Yaqinlar bilan suhbat va qo'llab-quvvatlash muhim.",
    ruInfo: "Общение и поддержка близких важны."
  },
  {
    uz: "Qaysi biri jismoniy faollik?",
    ru: "Что является физической активностью?",
    uzOptions: ["Velosiped haydash", "Televizor ko'rish", "Uxlab yotish", "Uzoq vaqt o'tirish"],
    ruOptions: ["Езда на велосипеде", "Просмотр телевизора", "Сон", "Долгое сидение"],
    answer: 0,
    uzInfo: "Velosiped haydash jismoniy faollikdir.",
    ruInfo: "Езда на велосипеде — физическая активность."
  },
  {
    uz: "Nima uchun ovqatni yaxshilab chaynash kerak?",
    ru: "Почему нужно хорошо пережёвывать пищу?",
    uzOptions: ["Hazm jarayoniga yordam beradi", "Ko'proq shirinlik yeyish uchun", "Suv ichmaslik uchun", "Uyquni kamaytirish uchun"],
    ruOptions: ["Помогает пищеварению", "Чтобы есть больше сладкого", "Чтобы не пить воду", "Чтобы меньше спать"],
    answer: 0,
    uzInfo: "Yaxshi chaynash hazm jarayoniga yordam beradi.",
    ruInfo: "Хорошее пережёвывание помогает пищеварению."
  },
  {
    uz: "Sog'lom turmush tarzi faqat sportdan iboratmi?",
    ru: "Состоит ли здоровый образ жизни только из спорта?",
    uzOptions: ["Yo'q, boshqa odatlar ham muhim", "Ha, faqat sport", "Ha, faqat yugurish", "Ha, faqat mashqlar"],
    ruOptions: ["Нет, важны и другие привычки", "Да, только спорт", "Да, только бег", "Да, только упражнения"],
    answer: 0,
    uzInfo: "Ovqatlanish, uyqu, gigiyena va ruhiy salomatlik ham muhim.",
    ruInfo: "Питание, сон, гигиена и психологическое здоровье тоже важны."
  },
  {
    uz: "Qaysi odat ko'zlarga dam beradi?",
    ru: "Какая привычка помогает глазам отдыхать?",
    uzOptions: ["Ekrandan tanaffus qilish", "Ekranga juda yaqin qarash", "Qorong'ida uzoq o'qish", "Ko'zni ishqalash"],
    ruOptions: ["Делать перерывы от экрана", "Смотреть слишком близко к экрану", "Долго читать в темноте", "Тереть глаза"],
    answer: 0,
    uzInfo: "Ekrandan tanaffus qilish ko'zlar uchun foydali.",
    ruInfo: "Перерывы от экрана полезны для глаз."
  },
  {
    uz: "Qaysi odat yurak salomatligi uchun foydali?",
    ru: "Какая привычка полезна для здоровья сердца?",
    uzOptions: ["Muntazam harakat", "Chekish", "Doim o'tirish", "Uyqusizlik"],
    ruOptions: ["Регулярная активность", "Курение", "Постоянное сидение", "Недосыпание"],
    answer: 0,
    uzInfo: "Muntazam harakat yurak salomatligini qo'llab-quvvatlaydi.",
    ruInfo: "Регулярная активность поддерживает здоровье сердца."
  },
  {
    uz: "Me'yorida quyosh nurida bo'lish nima uchun foydali?",
    ru: "Чем полезно умеренное пребывание на солнце?",
    uzOptions: ["D vitamini hosil bo'lishiga yordam beradi", "Suv o'rnini bosadi", "Uyquni butunlay yo'q qiladi", "Har doim zararli"],
    ruOptions: ["Помогает образованию витамина D", "Заменяет воду", "Полностью убирает сон", "Всегда вредно"],
    answer: 0,
    uzInfo: "Quyosh nuri D vitamini hosil bo'lishiga yordam beradi. Quyoshdan himoyalanish ham muhim.",
    ruInfo: "Солнечный свет помогает образованию витамина D. Защита от солнца тоже важна."
  },
  {
    uz: "Sog'lom odatlarni shakllantirishda nima muhim?",
    ru: "Что важно для формирования здоровых привычек?",
    uzOptions: ["Muntazamlik", "Faqat bir kun harakat qilish", "Tezda voz kechish", "Rejasiz yashash"],
    ruOptions: ["Регулярность", "Действовать только один день", "Быстро сдаваться", "Жить без плана"],
    answer: 0,
    uzInfo: "Kichik va muntazam qadamlar yaxshi odatlarni shakllantiradi.",
    ruInfo: "Небольшие регулярные шаги помогают сформировать хорошие привычки."
  },
  {
    uz: "Qaysi biri foydali dam olish turi?",
    ru: "Какой вид отдыха полезен?",
    uzOptions: ["Sayr qilish", "Kun bo'yi harakatsiz o'tirish", "Dam olmaslik", "Uyqusiz qolish"],
    ruOptions: ["Прогулка", "Сидеть без движения весь день", "Не отдыхать", "Не спать"],
    answer: 0,
    uzInfo: "Faol dam olish ham salomatlik uchun foydali.",
    ruInfo: "Активный отдых тоже полезен для здоровья."
  },
  {
    uz: "Dukkakli mahsulotlar nimaga boy?",
    ru: "Чем богаты бобовые продукты?",
    uzOptions: ["Oqsil va oziq tolalariga", "Faqat shakarga", "Faqat tuzga", "Gazga"],
    ruOptions: ["Белком и пищевыми волокнами", "Только сахаром", "Только солью", "Газом"],
    answer: 0,
    uzInfo: "Dukkaklilar oqsil va oziq tolalari manbaidir.",
    ruInfo: "Бобовые являются источником белка и пищевых волокон."
  },
  {
    uz: "Sog'lom ovqatlanishda xilma-xillik nima uchun kerak?",
    ru: "Зачем нужно разнообразие в питании?",
    uzOptions: ["Turli oziq moddalarni olish uchun", "Faqat bitta taom yeyish uchun", "Shirinlikni ko'paytirish uchun", "Suv ichmaslik uchun"],
    ruOptions: ["Чтобы получать разные питательные вещества", "Чтобы есть только одно блюдо", "Чтобы есть больше сладкого", "Чтобы не пить воду"],
    answer: 0,
    uzInfo: "Turli mahsulotlar turli oziq moddalarni beradi.",
    ruInfo: "Разные продукты дают разные питательные вещества."
  },
  {
    uz: "Nima uchun muntazam dam olish kerak?",
    ru: "Почему нужно регулярно отдыхать?",
    uzOptions: ["Tiklanish uchun", "Charchoqni ko'paytirish uchun", "Suv ichmaslik uchun", "Vaqtni yo'qotish uchun"],
    ruOptions: ["Для восстановления", "Чтобы усилить усталость", "Чтобы не пить воду", "Чтобы терять время"],
    answer: 0,
    uzInfo: "Dam olish tana va ongni tiklashga yordam beradi.",
    ruInfo: "Отдых помогает восстановлению тела и разума."
  },
  {
    uz: "Qaysi odat tishlar uchun zararli bo'lishi mumkin?",
    ru: "Какая привычка может вредить зубам?",
    uzOptions: ["Ko'p shirinlik iste'mol qilish", "Tishlarni tozalash", "Suv ichish", "Tish shifokoriga borish"],
    ruOptions: ["Частое употребление сладостей", "Чистка зубов", "Питьё воды", "Посещение стоматолога"],
    answer: 0,
    uzInfo: "Shirinliklarni tez-tez iste'mol qilish tishlarga zarar yetkazishi mumkin.",
    ruInfo: "Частое употребление сладостей может вредить зубам."
  },
  {
    uz: "Kitob o'qish qanday foyda beradi?",
    ru: "Чем полезно чтение книг?",
    uzOptions: ["Bilim va fikrlashni rivojlantiradi", "Suv o'rnini bosadi", "Mushaklarni chiniqtiradi", "Uyquni butunlay yo'q qiladi"],
    ruOptions: ["Развивает знания и мышление", "Заменяет воду", "Укрепляет мышцы", "Полностью убирает сон"],
    answer: 0,
    uzInfo: "Kitob o'qish aqliy rivojlanishga yordam beradi.",
    ruInfo: "Чтение помогает интеллектуальному развитию."
  },
  {
    uz: "Tana haroratini boshqarishda suvning roli bormi?",
    ru: "Помогает ли вода регулировать температуру тела?",
    uzOptions: ["Ha", "Yo'q", "Faqat qishda", "Faqat kechasi"],
    ruOptions: ["Да", "Нет", "Только зимой", "Только ночью"],
    answer: 0,
    uzInfo: "Suv tana haroratini boshqarishda qatnashadi.",
    ruInfo: "Вода участвует в регулировании температуры тела."
  },
  {
    uz: "Qaysi biri gigiyena qoidasi?",
    ru: "Что является правилом гигиены?",
    uzOptions: ["Kiyimlarni toza saqlash", "Kir kiyim kiyish", "Qo'l yuvmaslik", "Tish tozalamaslik"],
    ruOptions: ["Держать одежду чистой", "Носить грязную одежду", "Не мыть руки", "Не чистить зубы"],
    answer: 0,
    uzInfo: "Toza kiyim shaxsiy gigiyenaning bir qismidir.",
    ruInfo: "Чистая одежда — часть личной гигиены."
  },
  {
    uz: "Sog'lom turmush tarzining asosiy maqsadi nima?",
    ru: "Какова главная цель здорового образа жизни?",
    uzOptions: ["Salomatlik va farovonlikni saqlash", "Faqat ko'p ishlash", "Faqat musobaqada yutish", "Faqat televizor ko'rish"],
    ruOptions: ["Сохранять здоровье и благополучие", "Только много работать", "Только побеждать в соревнованиях", "Только смотреть телевизор"],
    answer: 0,
    uzInfo: "Maqsad jismoniy va ruhiy salomatlikni qo'llab-quvvatlashdir.",
    ruInfo: "Цель — поддерживать физическое и психологическое здоровье."
  },
  {
    uz: "Yurish qanday faollik hisoblanadi?",
    ru: "Какой активностью считается ходьба?",
    uzOptions: ["Jismoniy faollik", "Uyqu", "Faqat aqliy mashq", "Harakatsizlik"],
    ruOptions: ["Физическая активность", "Сон", "Только умственное упражнение", "Отсутствие движения"],
    answer: 0,
    uzInfo: "Yurish kundalik jismoniy faollikning oddiy turi.",
    ruInfo: "Ходьба — простой вид ежедневной физической активности."
  },
  {
    uz: "Qaysi biri ruhiy dam olishga yordam beradi?",
    ru: "Что помогает психологически отдохнуть?",
    uzOptions: ["Sevimli mashg'ulot", "Tinimsiz ishlash", "Doimiy shoshilish", "Dam olmaslik"],
    ruOptions: ["Любимое занятие", "Непрерывная работа", "Постоянная спешка", "Отсутствие отдыха"],
    answer: 0,
    uzInfo: "Sevimli mashg'ulot kayfiyatni yaxshilashi mumkin.",
    ruInfo: "Любимое занятие может улучшить настроение."
  },
  {
    uz: "Qaysi biri sog'lom ichimlik tanlovi?",
    ru: "Какой напиток является здоровым выбором?",
    uzOptions: ["Suv", "Energetik ichimlik", "Juda shirin limonad", "Shakarli sirop"],
    ruOptions: ["Вода", "Энергетический напиток", "Очень сладкий лимонад", "Сладкий сироп"],
    answer: 0,
    uzInfo: "Suv kundalik ichimlik uchun yaxshi tanlovdir.",
    ruInfo: "Вода — хороший выбор для ежедневного питья."
  },
  {
    uz: "Qaysi odat kasalliklarning oldini olishga yordam beradi?",
    ru: "Какая привычка помогает предотвращать болезни?",
    uzOptions: ["Gigiyenaga rioya qilish", "Qo'l yuvmaslik", "Kam uxlash", "Faqat shirinlik yeyish"],
    ruOptions: ["Соблюдать гигиену", "Не мыть руки", "Мало спать", "Есть только сладкое"],
    answer: 0,
    uzInfo: "Gigiyena kasallik xavfini kamaytiradi.",
    ruInfo: "Гигиена помогает снизить риск заболеваний."
  },
  {
    uz: "Sog'lom turmush tarzini qachondan boshlash mumkin?",
    ru: "Когда можно начинать вести здоровый образ жизни?",
    uzOptions: ["Istalgan yoshda", "Faqat keksayganda", "Faqat yozda", "Faqat maktabda"],
    ruOptions: ["В любом возрасте", "Только в старости", "Только летом", "Только в школе"],
    answer: 0,
    uzInfo: "Foydali odatlarni istalgan yoshda boshlash mumkin.",
    ruInfo: "Полезные привычки можно формировать в любом возрасте."
  },
  {
    uz: "Muvozanatli ovqatlanish nimani anglatadi?",
    ru: "Что означает сбалансированное питание?",
    uzOptions: ["Turli oziq moddalarni me'yorida olish", "Faqat shirinlik yeyish", "Faqat bitta mahsulot yeyish", "Ovqatlanmaslik"],
    ruOptions: ["Получать разные питательные вещества в нужном количестве", "Есть только сладкое", "Есть только один продукт", "Не питаться"],
    answer: 0,
    uzInfo: "Muvozanatli ovqatlanish turli mahsulotlarni o'z ichiga oladi.",
    ruInfo: "Сбалансированное питание включает разнообразные продукты."
  },
  {
    uz: "Qaysi odat uyqu sifatini yaxshilashga yordam beradi?",
    ru: "Какая привычка помогает улучшить качество сна?",
    uzOptions: ["Bir xil vaqtda uxlash", "Tun bo'yi telefon ishlatish", "Kechasi kofeinli ichimlik ichish", "Uyqu vaqtini doim o'zgartirish"],
    ruOptions: ["Ложиться спать в одно и то же время", "Пользоваться телефоном всю ночь", "Пить кофеиновые напитки ночью", "Постоянно менять время сна"],
    answer: 0,
    uzInfo: "Doimiy uyqu jadvali foydali.",
    ruInfo: "Постоянный график сна полезен."
  },
  {
    uz: "Qaysi biri jismoniy faollikka misol?",
    ru: "Что является примером физической активности?",
    uzOptions: ["Raqsga tushish", "Uzoq vaqt o'tirish", "Televizor ko'rish", "Uxlab yotish"],
    ruOptions: ["Танцы", "Долгое сидение", "Просмотр телевизора", "Сон"],
    answer: 0,
    uzInfo: "Raqs ham jismoniy faollik hisoblanadi.",
    ruInfo: "Танцы тоже считаются физической активностью."
  },
  {
    uz: "Meva tarkibida nimalar bo'ladi?",
    ru: "Что содержится во фруктах?",
    uzOptions: ["Vitaminlar va oziq tolalari", "Faqat tuz", "Faqat yog'", "Faqat shakar"],
    ruOptions: ["Витамины и пищевые волокна", "Только соль", "Только жир", "Только сахар"],
    answer: 0,
    uzInfo: "Mevalar ko'plab foydali oziq moddalarni beradi.",
    ruInfo: "Фрукты содержат много полезных питательных веществ."
  },
  {
    uz: "Qaysi mahsulot temir manbai bo'lishi mumkin?",
    ru: "Какой продукт может быть источником железа?",
    uzOptions: ["Dukkaklilar", "Shakar", "Gazli suv", "Konfet"],
    ruOptions: ["Бобовые", "Сахар", "Газированная вода", "Конфета"],
    answer: 0,
    uzInfo: "Dukkaklilarda temir mavjud.",
    ruInfo: "В бобовых содержится железо."
  },
  {
    uz: "Sog'lom odatlar qanday shakllanadi?",
    ru: "Как формируются здоровые привычки?",
    uzOptions: ["Muntazam takrorlash orqali", "Faqat bir marta bajarish orqali", "Hech narsa qilmaslik orqali", "Faqat gapirish orqali"],
    ruOptions: ["Благодаря регулярному повторению", "Если сделать один раз", "Если ничего не делать", "Только разговорами"],
    answer: 0,
    uzInfo: "Muntazam takrorlash odatlarni mustahkamlaydi.",
    ruInfo: "Регулярное повторение укрепляет привычки."
  },
  {
    uz: "Qaysi biri dam olishning foydali usuli?",
    ru: "Какой способ отдыха полезен?",
    uzOptions: ["Tabiat qo'ynida sayr qilish", "Tun bo'yi uxlamaslik", "Tinimsiz ishlash", "Kun bo'yi ekran qarshisida o'tirish"],
    ruOptions: ["Прогулка на природе", "Не спать всю ночь", "Работать без перерыва", "Весь день сидеть перед экраном"],
    answer: 0,
    uzInfo: "Tabiatda sayr qilish dam olishga yordam beradi.",
    ruInfo: "Прогулки на природе помогают отдохнуть."
  },
  {
    uz: "Sog'lom hayotda suvning vazifalaridan biri nima?",
    ru: "Какова одна из функций воды в организме?",
    uzOptions: ["Tana haroratini boshqarishga yordam berish", "Suyaklarni butunlay almashtirish", "Uyquni yo'q qilish", "Ovqat o'rnini to'liq bosish"],
    ruOptions: ["Помогать регулировать температуру тела", "Полностью заменять кости", "Убирать сон", "Полностью заменять еду"],
    answer: 0,
    uzInfo: "Suv tana haroratini boshqarishda ishtirok etadi.",
    ruInfo: "Вода участвует в регулировании температуры тела."
  },
  {
    uz: "Sog'lom turmush tarzi nimani o'z ichiga oladi?",
    ru: "Что включает здоровый образ жизни?",
    uzOptions: ["Ovqatlanish, harakat, uyqu va gigiyena", "Faqat sport", "Faqat uyqu", "Faqat ovqat"],
    ruOptions: ["Питание, движение, сон и гигиену", "Только спорт", "Только сон", "Только питание"],
    answer: 0,
    uzInfo: "Sog'lom hayot ko'plab foydali odatlardan tashkil topadi.",
    ruInfo: "Здоровый образ жизни состоит из многих полезных привычек."
  },
  {
    uz: "Qaysi biri sog'lom kun tartibiga mos?",
    ru: "Что соответствует здоровому режиму дня?",
    uzOptions: ["Ish, dam olish va uyquni rejalash", "Kun bo'yi uxlamaslik", "Ovqatlanishni unutish", "Doim shoshilish"],
    ruOptions: ["Планировать работу, отдых и сон", "Не спать весь день", "Забывать о питании", "Всегда спешить"],
    answer: 0,
    uzInfo: "Rejali kun tartibi muvozanatni saqlashga yordam beradi.",
    ruInfo: "Режим дня помогает поддерживать баланс."
  },
  {
    uz: "Qaysi biri sog'lom muloqotga misol?",
    ru: "Что является примером здорового общения?",
    uzOptions: ["Boshqalarni hurmat bilan tinglash", "Doim baqirish", "Boshqalarni haqoratlash", "Hech kimni tinglamaslik"],
    ruOptions: ["Уважительно слушать других", "Постоянно кричать", "Оскорблять других", "Никого не слушать"],
    answer: 0,
    uzInfo: "Hurmatli muloqot ruhiy farovonlikka yordam beradi.",
    ruInfo: "Уважительное общение способствует благополучию."
  },
  {
    uz: "Nima uchun ovqatlanish xilma-xil bo'lishi kerak?",
    ru: "Почему питание должно быть разнообразным?",
    uzOptions: ["Organizm turli oziq moddalarga muhtoj", "Faqat bitta mahsulot yetarli", "Shirinlikni ko'paytirish uchun", "Suv ichmaslik uchun"],
    ruOptions: ["Организму нужны разные питательные вещества", "Достаточно одного продукта", "Чтобы есть больше сладкого", "Чтобы не пить воду"],
    answer: 0,
    uzInfo: "Turli mahsulotlar organizmni turli oziq moddalar bilan ta'minlaydi.",
    ruInfo: "Разные продукты обеспечивают организм разными питательными веществами."
  },
  {
    uz: "Sog'lom turmush tarzida muntazamlik nima uchun kerak?",
    ru: "Зачем нужна регулярность в здоровом образе жизни?",
    uzOptions: ["Foydali odatlarni mustahkamlash uchun", "Odatlarni unutish uchun", "Faqat vaqt o'tkazish uchun", "Dam olmaslik uchun"],
    ruOptions: ["Чтобы укреплять полезные привычки", "Чтобы забывать привычки", "Чтобы просто проводить время", "Чтобы не отдыхать"],
    answer: 0,
    uzInfo: "Muntazamlik foydali odatlarni mustahkamlaydi.",
    ruInfo: "Регулярность укрепляет полезные привычки."
  }
];

// O'YIN HOLATI
let lang = "uz";
let quiz = [];
let current = 0;
let score = 0;
let answered = false;
let timeLeft = 20;
let timer = null;
let soundOn = true;
let audioContext = null;

const $ = id => document.getElementById(id);

function t(uz, ru) {
  return lang === "uz" ? uz : ru;
}

function shuffle(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

// OVOZ
function playSound(correct) {
  if (!soundOn) return;

  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    audioContext ??= new AudioContextClass();

    if (audioContext.state === "suspended") {
      audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.type = "sine";
    oscillator.frequency.value = correct ? 740 : 230;
    gain.gain.setValueAtTime(0.08, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      audioContext.currentTime + 0.2
    );

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.2);
  } catch (error) {
    console.warn("Ovoz ishga tushmadi:", error);
  }
}

// TILNI ALMASHTIRISH
function setLanguage(language) {
  lang = language;

  $("uzBtn").classList.toggle("active", lang === "uz");
  $("ruBtn").classList.toggle("active", lang === "ru");

  updateStaticText();

  if ($("quizScreen").style.display !== "none" && quiz.length > 0) {
    if (answered) {
      showQuestion();
    } else {
      renderQuestionLanguage();
    }
  }

  if ($("resultScreen").style.display !== "none") {
    showResult();
  }
}

// BARCHA YOZUVLAR
function updateStaticText() {
  const labels = {
    questionsLabel: ["Savollar", "Вопросы"],
    timeLabel: ["Vaqt", "Время"],
    pointsLabel: ["Maksimal ball", "Максимум очков"],
    developersTitle: ["LOYIHA ISHLAB CHIQUVCHILARI", "РАЗРАБОТЧИКИ ПРОЕКТА"],
    questionLabel: ["SAVOL", "ВОПРОС"],
    completedLabel: ["O‘YIN YAKUNLANDI", "ИГРА ЗАВЕРШЕНА"],
    resultTitle: ["NATIJA", "РЕЗУЛЬТАТ"],
    pointsResultLabel: ["UMUMIY BALL", "ОБЩИЙ БАЛЛ"]
  };

  Object.entries(labels).forEach(([id, values]) => {
    if ($(id)) $(id).textContent = values[lang === "uz" ? 0 : 1];
  });

  if ($("gameTitle")) {
    $("gameTitle").textContent = t("SOG‘LOM HAYOT", "ЗДОРОВЫЙ ОБРАЗ ЖИЗНИ");
  }

  if ($("gameSubtitle")) {
    $("gameSubtitle").textContent = t(
      "Bilimingizni sinab ko‘ring!",
      "Проверьте свои знания!"
    );
  }

  if ($("startBtn")) {
    $("startBtn").textContent = t("O‘YINNI BOSHLASH ➜", "НАЧАТЬ ИГРУ ➜");
  }

  if ($("nextBtn")) {
    $("nextBtn").textContent = t("KEYINGI SAVOL ➜", "СЛЕДУЮЩИЙ ВОПРОС ➜");
  }

  if ($("restartBtn")) {
    $("restartBtn").textContent = t("🔄 QAYTA O‘YNASH", "🔄 ИГРАТЬ СНОВА");
  }

  if ($("homeBtn")) {
    $("homeBtn").textContent = t("🏠 BOSH SAHIFA", "🏠 ГЛАВНАЯ");
  }

  if ($("soundBtn")) {
    $("soundBtn").textContent = soundOn
      ? t("🔊 Ovoz", "🔊 Звук")
      : t("🔇 Ovoz", "🔇 Звук");
  }
}

// O'YINNI BOSHLASH
function startGame() {
  clearInterval(timer);

  quiz = shuffle(questions).slice(0, 15);
  current = 0;
  score = 0;

  $("homeScreen").style.display = "none";
  $("resultScreen").style.display = "none";
  $("quizScreen").style.display = "block";

  showQuestion();
}

// SAVOLNI KO'RSATISH
function showQuestion() {
  clearInterval(timer);

  answered = false;
  timeLeft = 20;

  const q = quiz[current];

  $("questionNumber").textContent =
    `${t("Savol", "Вопрос")} ${current + 1} / ${quiz.length}`;

  $("score").textContent = `${t("Ball", "Очки")}: ${score}`;
  $("timer").textContent = timeLeft;

  $("feedback").textContent = "";
  $("feedback").className = "feedback";

  $("nextBtn").style.display = "none";

  renderQuestionLanguage();

  $("progress").style.width =
    `${(current / quiz.length) * 100}%`;

  startTimer();
}

// SAVOL VA JAVOBLARNI TILGA MOS CHIQARISH
function renderQuestionLanguage() {
  const q = quiz[current];

  $("questionText").textContent = lang === "uz" ? q.uz : q.ru;

  const options = lang === "uz" ? q.uzOptions : q.ruOptions;
  const container = $("answers");

  container.innerHTML = "";

  options.forEach((option, index) => {
    const button = document.createElement("button");

    button.className = "answer-btn";
    button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;

    button.addEventListener("click", () => chooseAnswer(index));

    container.appendChild(button);
  });
}

// TAYMER
function startTimer() {
  clearInterval(timer);

  timer = setInterval(() => {
    if (answered) return;

    timeLeft--;
    $("timer").textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timer);
      chooseAnswer(-1);
    }
  }, 1000);
}

// JAVOBNI TEKSHIRISH
function chooseAnswer(index) {
  if (answered) return;

  answered = true;
  clearInterval(timer);

  const q = quiz[current];
  const correct = index === q.answer;
  const buttons = [...$("answers").children];

  buttons.forEach((button, i) => {
    button.disabled = true;

    if (i === q.answer) {
      button.classList.add("correct");
    } else if (i === index) {
      button.classList.add("wrong");
    }
  });

  if (correct) {
    score += 10;
    playSound(true);

    $("feedback").textContent =
      "✓ " + (lang === "uz" ? q.uzInfo : q.ruInfo);

    $("feedback").className = "feedback correct-text";
  } else {
    playSound(false);

    const correctAnswer = lang === "uz"
      ? q.uzOptions[q.answer]
      : q.ruOptions[q.answer];

    $("feedback").textContent =
      "✗ " +
      t("To‘g‘ri javob: ", "Правильный ответ: ") +
      correctAnswer +
      ". " +
      (lang === "uz" ? q.uzInfo : q.ruInfo);

    $("feedback").className = "feedback wrong-text";
  }

  $("score").textContent = `${t("Ball", "Очки")}: ${score}`;

  $("nextBtn").style.display = "block";
}

// KEYINGI SAVOL
function nextQuestion() {
  if (!answered) return;

  current++;

  if (current >= quiz.length) {
    showResult();
  } else {
    showQuestion();
  }
}

// YAKUNIY NATIJA
function showResult() {
  clearInterval(timer);

  $("homeScreen").style.display = "none";
  $("quizScreen").style.display = "none";
  $("resultScreen").style.display = "block";

  const maximum = quiz.length * 10;
  const percent = Math.round((score / maximum) * 100);

  $("finalScore").textContent = `${score} / ${maximum}`;

  if (percent >= 80) {
    $("resultMessage").textContent = t(
      "Ajoyib natija! Siz sog‘lom hayot haqida juda yaxshi bilasiz!",
      "Отличный результат! Вы очень хорошо знаете тему здорового образа жизни!"
    );
  } else if (percent >= 50) {
    $("resultMessage").textContent = t(
      "Yaxshi! Yana mashq qilib ko‘ring.",
      "Хорошо! Попробуйте потренироваться ещё."
    );
  } else {
    $("resultMessage").textContent = t(
      "Harakat qiling! Yangi bilimlarni o‘rganishda davom eting.",
      "Не сдавайтесь! Продолжайте узнавать новое."
    );
  }

  const oldRecord = Number(
    localStorage.getItem("healthyQuizRecord") || 0
  );

  if (score > oldRecord) {
    localStorage.setItem("healthyQuizRecord", score);

    $("record").textContent = t(
      "🏆 Yangi rekord!",
      "🏆 Новый рекорд!"
    );
  } else {
    $("record").textContent =
      `${t("Rekord", "Рекорд")}: ${oldRecord}`;
  }
}

// BOSH SAHIFAGA QAYTISH
function goHome() {
  clearInterval(timer);

  $("quizScreen").style.display = "none";
  $("resultScreen").style.display = "none";
  $("homeScreen").style.display = "block";
}

// OVOZNI YOQISH / O'CHIRISH
function toggleSound() {
  soundOn = !soundOn;
  updateStaticText();
}

// TUGMALARNI ISHLATISH
document.addEventListener("DOMContentLoaded", () => {
  $("uzBtn").addEventListener("click", () => setLanguage("uz"));
  $("ruBtn").addEventListener("click", () => setLanguage("ru"));

  $("startBtn").addEventListener("click", startGame);
  $("nextBtn").addEventListener("click", nextQuestion);
  $("restartBtn").addEventListener("click", startGame);
  $("homeBtn").addEventListener("click", goHome);
  $("soundBtn").addEventListener("click", toggleSound);

  updateStaticText();
});
