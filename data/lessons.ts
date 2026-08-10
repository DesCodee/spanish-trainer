export type Lang = 'ru' | 'en';

export interface Card {
  id: string;
  spanish: string;
  ru: string;
  en: string;
  type: "phrase" | "verb";
  hint?: string;
}

export interface Lesson {
  id: string;
  title: { ru: string; en: string };
  description: { ru: string; en: string };
  cards: Card[];
}

export interface Level {
  id: string;
  title: { ru: string; en: string };
  lessons: Lesson[];
}

export const ui = {
  ru: {
    appName: 'Spanish Trainer',
    subtitle: 'Заучивай фразы быстро',
    progress: 'Прогресс',
    streak: 'Дней подряд',
    levels: 'Уровни',
    lessons: 'Уроки',
    lesson: 'Урок',
    start: 'Начать',
    back: 'Назад',
    phrase: 'Фраза',
    verb: 'Глагол',
    show: 'Показать перевод',
    next: 'Дальше',
    hide: 'Скрыть',
    restart: 'Начать заново',
    tapToReveal: 'Нажми «Показать»',
    completed: 'пройдено',
  },
  en: {
    appName: 'Spanish Trainer',
    subtitle: 'Learn phrases fast',
    progress: 'Progress',
    streak: 'Day streak',
    levels: 'Levels',
    lessons: 'Lessons',
    lesson: 'Lesson',
    start: 'Start',
    back: 'Back',
    phrase: 'Phrase',
    verb: 'Verb',
    show: 'Show translation',
    next: 'Next',
    hide: 'Hide',
    restart: 'Restart',
    tapToReveal: 'Tap "Show"',
    completed: 'completed',
  },
};

export const levels: Level[] = [
  {
    id: "l1",
    title: { ru: "Старт и выживание", en: "Start & Survival" },
    lessons: [
      {
        id: "l1-1",
        title: { ru: "Приветствия", en: "Greetings" },
        description: { ru: "Hola, gracias, por favor", en: "Hello, thanks, please" },
        cards: [
          { id: "c1", spanish: "Hola", ru: "Привет", en: "Hello", type: "phrase" },
          { id: "c2", spanish: "Buenos días", ru: "Доброе утро", en: "Good morning", type: "phrase" },
          { id: "c3", spanish: "Buenas tardes", ru: "Добрый день", en: "Good afternoon", type: "phrase" },
          { id: "c4", spanish: "Buenas noches", ru: "Добрый вечер", en: "Good evening", type: "phrase" },
          { id: "c5", spanish: "Gracias", ru: "Спасибо", en: "Thank you", type: "phrase" },
          { id: "c6", spanish: "Por favor", ru: "Пожалуйста", en: "Please", type: "phrase" },
          { id: "c7", spanish: "De nada", ru: "Не за что", en: "You're welcome", type: "phrase" },
          { id: "c8", spanish: "Mucho gusto", ru: "Очень приятно", en: "Nice to meet you", type: "phrase" },
        ],
      },
      {
        id: "l1-2",
        title: { ru: "Базовые вопросы", en: "Basic Questions" },
        description: { ru: "¿Dónde está?, ¿Cuánto cuesta?", en: "Where is?, How much?" },
        cards: [
          { id: "c9", spanish: "¿Cómo estás?", ru: "Как дела?", en: "How are you?", type: "phrase" },
          { id: "c10", spanish: "¿Qué tal?", ru: "Как поживаешь?", en: "What's up?", type: "phrase" },
          { id: "c11", spanish: "¿Dónde está...?", ru: "Где находится...?", en: "Where is...?", type: "phrase" },
          { id: "c12", spanish: "¿Cuánto cuesta?", ru: "Сколько стоит?", en: "How much is it?", type: "phrase" },
          { id: "c13", spanish: "¿Qué hora es?", ru: "Который час?", en: "What time is it?", type: "phrase" },
          { id: "c14", spanish: "¿Cómo te llamas?", ru: "Как тебя зовут?", en: "What's your name?", type: "phrase" },
          { id: "c15", spanish: "¿De dónde eres?", ru: "Откуда ты?", en: "Where are you from?", type: "phrase" },
          { id: "c16", spanish: "¿Entiendes?", ru: "Ты понимаешь?", en: "Do you understand?", type: "phrase" },
        ],
      },
      {
        id: "l1-3",
        title: { ru: "Главные глаголы", en: "Essential Verbs" },
        description: { ru: "Ser, Estar, Tener, Ir", en: "Ser, Estar, Tener, Ir" },
        cards: [
          { id: "c17", spanish: "Ser", ru: "Быть (сущность)", en: "To be (essence)", type: "verb", hint: "soy, eres, es" },
          { id: "c18", spanish: "Estar", ru: "Быть (состояние)", en: "To be (state)", type: "verb", hint: "estoy, estás, está" },
          { id: "c19", spanish: "Tener", ru: "Иметь", en: "To have", type: "verb", hint: "tengo, tienes, tiene" },
          { id: "c20", spanish: "Ir", ru: "Идти", en: "To go", type: "verb", hint: "voy, vas, va" },
          { id: "c21", spanish: "Hacer", ru: "Делать", en: "To do/make", type: "verb", hint: "hago, haces, hace" },
          { id: "c22", spanish: "Querer", ru: "Хотеть", en: "To want", type: "verb", hint: "quiero, quieres, quiere" },
        ],
      },
    ],
  },
  {
    id: "l2",
    title: { ru: "Повседневная жизнь", en: "Daily Life" },
    lessons: [
      {
        id: "l2-1",
        title: { ru: "Еда и кафе", en: "Food & Cafe" },
        description: { ru: "Заказ, меню, счет", en: "Order, menu, bill" },
        cards: [
          { id: "c23", spanish: "Agua", ru: "Вода", en: "Water", type: "phrase" },
          { id: "c24", spanish: "Café", ru: "Кофе", en: "Coffee", type: "phrase" },
          { id: "c25", spanish: "Pan", ru: "Хлеб", en: "Bread", type: "phrase" },
          { id: "c26", spanish: "Carne", ru: "Мясо", en: "Meat", type: "phrase" },
          { id: "c27", spanish: "Pollo", ru: "Курица", en: "Chicken", type: "phrase" },
          { id: "c28", spanish: "Fruta", ru: "Фрукт", en: "Fruit", type: "phrase" },
          { id: "c29", spanish: "Cerveza", ru: "Пиво", en: "Beer", type: "phrase" },
          { id: "c30", spanish: "La cuenta, por favor", ru: "Счет, пожалуйста", en: "The bill, please", type: "phrase" },
        ],
      },
      {
        id: "l2-2",
        title: { ru: "Числа и время", en: "Numbers & Time" },
        description: { ru: "Счет, дни, часы", en: "Counting, days, hours" },
        cards: [
          { id: "c31", spanish: "Uno, dos, tres", ru: "Один, два, три", en: "One, two, three", type: "phrase" },
          { id: "c32", spanish: "Diez", ru: "Десять", en: "Ten", type: "phrase" },
          { id: "c33", spanish: "Cien", ru: "Сто", en: "One hundred", type: "phrase" },
          { id: "c34", spanish: "Hoy", ru: "Сегодня", en: "Today", type: "phrase" },
          { id: "c35", spanish: "Mañana", ru: "Завтра", en: "Tomorrow", type: "phrase" },
          { id: "c36", spanish: "Ayer", ru: "Вчера", en: "Yesterday", type: "phrase" },
          { id: "c37", spanish: "Ahora", ru: "Сейчас", en: "Now", type: "phrase" },
          { id: "c38", spanish: "Después", ru: "Потом", en: "Later", type: "phrase" },
        ],
      },
      {
        id: "l2-3",
        title: { ru: "Покупки", en: "Shopping" },
        description: { ru: "В магазине и на рынке", en: "In store and market" },
        cards: [
          { id: "c39", spanish: "Quiero comprar...", ru: "Я хочу купить...", en: "I want to buy...", type: "phrase" },
          { id: "c40", spanish: "¿Tienes...?", ru: "У вас есть...?", en: "Do you have...?", type: "phrase" },
          { id: "c41", spanish: "Es muy caro", ru: "Это очень дорого", en: "It's very expensive", type: "phrase" },
          { id: "c42", spanish: "Es barato", ru: "Это дешево", en: "It's cheap", type: "phrase" },
          { id: "c43", spanish: "Solo miro", ru: "Я просто смотрю", en: "Just looking", type: "phrase" },
          { id: "c44", spanish: "¿Puedo pagar con tarjeta?", ru: "Могу заплатить картой?", en: "Can I pay by card?", type: "phrase" },
        ],
      },
    ],
  },
  {
    id: "l3",
    title: { ru: "Действия и движение", en: "Actions & Movement" },
    lessons: [
      {
        id: "l3-1",
        title: { ru: "Глаголы настоящего", en: "Present Tense Verbs" },
        description: { ru: "Правильные глаголы -ar, -er, -ir", en: "Regular verbs -ar, -er, -ir" },
        cards: [
          { id: "c45", spanish: "Hablar", ru: "Говорить", en: "To speak", type: "verb", hint: "hablo, hablas, habla" },
          { id: "c46", spanish: "Comer", ru: "Есть", en: "To eat", type: "verb", hint: "como, comes, come" },
          { id: "c47", spanish: "Vivir", ru: "Жить", en: "To live", type: "verb", hint: "vivo, vives, vive" },
          { id: "c48", spanish: "Trabajar", ru: "Работать", en: "To work", type: "verb", hint: "trabajo, trabajas, trabaja" },
          { id: "c49", spanish: "Beber", ru: "Пить", en: "To drink", type: "verb", hint: "bebo, bebes, bebe" },
          { id: "c50", spanish: "Escribir", ru: "Писать", en: "To write", type: "verb", hint: "escribo, escribes, escribe" },
        ],
      },
      {
        id: "l3-2",
        title: { ru: "Путешествия", en: "Travel" },
        description: { ru: "Транспорт, отели, дорога", en: "Transport, hotels, road" },
        cards: [
          { id: "c51", spanish: "Aeropuerto", ru: "Аэропорт", en: "Airport", type: "phrase" },
          { id: "c52", spanish: "Estación de tren", ru: "Вокзал", en: "Train station", type: "phrase" },
          { id: "c53", spanish: "Billete", ru: "Билет", en: "Ticket", type: "phrase" },
          { id: "c54", spanish: "Hotel", ru: "Отель", en: "Hotel", type: "phrase" },
          { id: "c55", spanish: "Reservación", ru: "Бронь", en: "Reservation", type: "phrase" },
          { id: "c56", spanish: "¿Dónde queda...?", ru: "Где находится...?", en: "Where is... located?", type: "phrase" },
          { id: "c57", spanish: "Izquierda", ru: "Налево", en: "Left", type: "phrase" },
          { id: "c58", spanish: "Derecha", ru: "Направо", en: "Right", type: "phrase" },
          { id: "c59", spanish: "Cerca", ru: "Рядом", en: "Near", type: "phrase" },
          { id: "c60", spanish: "Lejos", ru: "Далеко", en: "Far", type: "phrase" },
        ],
      },
    ],
  },
];