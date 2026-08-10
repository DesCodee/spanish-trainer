export type Lang = 'ru' | 'en';

export interface Phrase {
  id: number;
  spanish: string;
  translation: Record<Lang, string>;
  type: 'phrase' | 'verb';
  hint?: string;
}

export interface Lesson {
  id: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  phrases: Phrase[];
}

export interface Level {
  id: string;
  title: Record<Lang, string>;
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
    id: 'a1-1',
    title: { ru: 'Уровень 1: Старт', en: 'Level 1: Start' },
    lessons: [
      {
        id: 'l1',
        title: { ru: 'Приветствия', en: 'Greetings' },
        description: { ru: 'Hola, gracias, por favor', en: 'Hello, thanks, please' },
        phrases: [
          { id: 1, spanish: 'Hola', translation: { ru: 'Привет', en: 'Hello' }, type: 'phrase' },
          { id: 2, spanish: 'Buenos días', translation: { ru: 'Доброе утро', en: 'Good morning' }, type: 'phrase' },
          { id: 3, spanish: 'Buenas noches', translation: { ru: 'Доброй ночи', en: 'Good night' }, type: 'phrase' },
          { id: 4, spanish: 'Gracias', translation: { ru: 'Спасибо', en: 'Thank you' }, type: 'phrase' },
          { id: 5, spanish: 'Por favor', translation: { ru: 'Пожалуйста', en: 'Please' }, type: 'phrase' },
          { id: 6, spanish: 'De nada', translation: { ru: 'Пожалуйста (ответ)', en: 'You\'re welcome' }, type: 'phrase' },
          { id: 7, spanish: '¿Cómo estás?', translation: { ru: 'Как дела?', en: 'How are you?' }, type: 'phrase' },
          { id: 8, spanish: 'Mucho gusto', translation: { ru: 'Очень приятно', en: 'Nice to meet you' }, type: 'phrase' },
          { id: 9, spanish: 'Me llamo...', translation: { ru: 'Меня зовут...', en: 'My name is...' }, type: 'phrase' },
          { id: 10, spanish: 'Adiós', translation: { ru: 'До свидания', en: 'Goodbye' }, type: 'phrase' },
        ],
      },
      {
        id: 'l2',
        title: { ru: 'Вопросы в городе', en: 'City Questions' },
        description: { ru: 'Ориентация и цены', en: 'Orientation and prices' },
        phrases: [
          { id: 11, spanish: '¿Dónde está...?', translation: { ru: 'Где находится...?', en: 'Where is...?' }, type: 'phrase' },
          { id: 12, spanish: '¿Cuánto cuesta?', translation: { ru: 'Сколько стоит?', en: 'How much is it?' }, type: 'phrase' },
          { id: 13, spanish: 'La calle', translation: { ru: 'Улица', en: 'Street' }, type: 'phrase' },
          { id: 14, spanish: 'El baño', translation: { ru: 'Туалет', en: 'Bathroom' }, type: 'phrase' },
          { id: 15, spanish: 'La entrada', translation: { ru: 'Вход', en: 'Entrance' }, type: 'phrase' },
          { id: 16, spanish: 'La salida', translation: { ru: 'Выход', en: 'Exit' }, type: 'phrase' },
          { id: 17, spanish: 'A la derecha', translation: { ru: 'Направо', en: 'To the right' }, type: 'phrase' },
          { id: 18, spanish: 'A la izquierda', translation: { ru: 'Налево', en: 'To the left' }, type: 'phrase' },
          { id: 19, spanish: '¿Dónde vives?', translation: { ru: 'Где ты живешь?', en: 'Where do you live?' }, type: 'phrase' },
          { id: 20, spanish: 'El hotel', translation: { ru: 'Отель', en: 'Hotel' }, type: 'phrase' },
        ],
      },
      {
        id: 'l3',
        title: { ru: 'Базовые глаголы', en: 'Basic Verbs' },
        description: { ru: 'Ser, Estar, Tener, Ir', en: 'Ser, Estar, Tener, Ir' },
        phrases: [
          { id: 21, spanish: 'Ser', translation: { ru: 'Быть (сущность)', en: 'To be (essence)' }, type: 'verb', hint: 'soy, eres, es' },
          { id: 22, spanish: 'Estar', translation: { ru: 'Быть (состояние)', en: 'To be (state)' }, type: 'verb', hint: 'estoy, estás, está' },
          { id: 23, spanish: 'Tener', translation: { ru: 'Иметь', en: 'To have' }, type: 'verb', hint: 'tengo, tienes, tiene' },
          { id: 24, spanish: 'Ir', translation: { ru: 'Идти', en: 'To go' }, type: 'verb', hint: 'voy, vas, va' },
          { id: 25, spanish: 'Hacer', translation: { ru: 'Делать', en: 'To do/make' }, type: 'verb', hint: 'hago, haces, hace' },
          { id: 26, spanish: 'Venir', translation: { ru: 'Приходить', en: 'To come' }, type: 'verb', hint: 'vengo, vienes, viene' },
          { id: 27, spanish: 'Decir', translation: { ru: 'Говорить', en: 'To say' }, type: 'verb', hint: 'digo, dices, dice' },
          { id: 28, spanish: 'Ver', translation: { ru: 'Видеть', en: 'To see' }, type: 'verb', hint: 'veo, ves, ve' },
          { id: 29, spanish: 'Querer', translation: { ru: 'Хотеть', en: 'To want' }, type: 'verb', hint: 'quiero, quieres, quiere' },
          { id: 30, spanish: 'Poder', translation: { ru: 'Мочь', en: 'To be able' }, type: 'verb', hint: 'puedo, puedes, puede' },
        ],
      },
    ],
  },
  {
    id: 'a1-2',
    title: { ru: 'Уровень 2: Быт', en: 'Level 2: Daily Life' },
    lessons: [
      {
        id: 'l4',
        title: { ru: 'Еда и кафе', en: 'Food & Cafe' },
        description: { ru: 'Заказ в ресторане', en: 'Ordering at a restaurant' },
        phrases: [
          { id: 31, spanish: 'La comida', translation: { ru: 'Еда', en: 'Food' }, type: 'phrase' },
          { id: 32, spanish: 'El agua', translation: { ru: 'Вода', en: 'Water' }, type: 'phrase' },
          { id: 33, spanish: 'El café', translation: { ru: 'Кофе', en: 'Coffee' }, type: 'phrase' },
          { id: 34, spanish: 'La cuenta', translation: { ru: 'Счет', en: 'Bill' }, type: 'phrase' },
          { id: 35, spanish: 'Quiero pedir...', translation: { ru: 'Я хочу заказать...', en: 'I want to order...' }, type: 'phrase' },
          { id: 36, spanish: '¿Tienen...?', translation: { ru: 'У вас есть...?', en: 'Do you have...?' }, type: 'phrase' },
          { id: 37, spanish: 'Comer', translation: { ru: 'Есть', en: 'To eat' }, type: 'verb', hint: 'como, comes, come' },
          { id: 38, spanish: 'Beber', translation: { ru: 'Пить', en: 'To drink' }, type: 'verb', hint: 'bebo, bebes, bebe' },
          { id: 39, spanish: 'Pagar', translation: { ru: 'Платить', en: 'To pay' }, type: 'verb', hint: 'pago, pagas, paga' },
          { id: 40, spanish: 'Pedir', translation: { ru: 'Заказывать', en: 'To order' }, type: 'verb', hint: 'pido, pides, pide' },
        ],
      },
      {
        id: 'l5',
        title: { ru: 'Числа и время', en: 'Numbers & Time' },
        description: { ru: 'Время и дни недели', en: 'Time and days' },
        phrases: [
          { id: 41, spanish: 'Uno, dos, tres', translation: { ru: 'Один, два, три', en: 'One, two, three' }, type: 'phrase' },
          { id: 42, spanish: '¿Qué hora es?', translation: { ru: 'Который час?', en: 'What time is it?' }, type: 'phrase' },
          { id: 43, spanish: 'Hoy', translation: { ru: 'Сегодня', en: 'Today' }, type: 'phrase' },
          { id: 44, spanish: 'Mañana', translation: { ru: 'Завтра', en: 'Tomorrow' }, type: 'phrase' },
          { id: 45, spanish: 'Ayer', translation: { ru: 'Вчера', en: 'Yesterday' }, type: 'phrase' },
          { id: 46, spanish: 'Lunes', translation: { ru: 'Понедельник', en: 'Monday' }, type: 'phrase' },
          { id: 47, spanish: 'Viernes', translation: { ru: 'Пятница', en: 'Friday' }, type: 'phrase' },
          { id: 48, spanish: 'La semana', translation: { ru: 'Неделя', en: 'Week' }, type: 'phrase' },
          { id: 49, spanish: 'El mes', translation: { ru: 'Месяц', en: 'Month' }, type: 'phrase' },
          { id: 50, spanish: 'El año', translation: { ru: 'Год', en: 'Year' }, type: 'phrase' },
        ],
      },
      {
        id: 'l6',
        title: { ru: 'Покупки', en: 'Shopping' },
        description: { ru: 'Базовый шопинг', en: 'Basic shopping' },
        phrases: [
          { id: 51, spanish: 'La tienda', translation: { ru: 'Магазин', en: 'Store' }, type: 'phrase' },
          { id: 52, spanish: 'Comprar', translation: { ru: 'Покупать', en: 'To buy' }, type: 'verb', hint: 'compro, compras, compra' },
          { id: 53, spanish: 'El precio', translation: { ru: 'Цена', en: 'Price' }, type: 'phrase' },
          { id: 54, spanish: 'Caro', translation: { ru: 'Дорого', en: 'Expensive' }, type: 'phrase' },
          { id: 55, spanish: 'Barato', translation: { ru: 'Дешево', en: 'Cheap' }, type: 'phrase' },
          { id: 56, spanish: '¿Me lo puede envolver?', translation: { ru: 'Можете завернуть?', en: 'Can you wrap it?' }, type: 'phrase' },
          { id: 57, spanish: 'La talla', translation: { ru: 'Размер', en: 'Size' }, type: 'phrase' },
          { id: 58, spanish: 'El color', translation: { ru: 'Цвет', en: 'Color' }, type: 'phrase' },
          { id: 59, spanish: '¿Aceptan tarjeta?', translation: { ru: 'Принимаете карту?', en: 'Do you accept cards?' }, type: 'phrase' },
          { id: 60, spanish: 'El descuento', translation: { ru: 'Скидка', en: 'Discount' }, type: 'phrase' },
        ],
      },
    ],
  },
  {
    id: 'a2-1',
    title: { ru: 'Уровень 3: Действия', en: 'Level 3: Actions' },
    lessons: [
      {
        id: 'l7',
        title: { ru: 'Глаголы наст. времени', en: 'Present Tense Verbs' },
        description: { ru: 'Правильные -ar, -er, -ir', en: 'Regular -ar, -er, -ir' },
        phrases: [
          { id: 61, spanish: 'Hablar', translation: { ru: 'Говорить', en: 'To speak' }, type: 'verb', hint: 'hablo, hablas, habla' },
          { id: 62, spanish: 'Comer', translation: { ru: 'Есть', en: 'To eat' }, type: 'verb', hint: 'como, comes, come' },
          { id: 63, spanish: 'Vivir', translation: { ru: 'Жить', en: 'To live' }, type: 'verb', hint: 'vivo, vives, vive' },
          { id: 64, spanish: 'Trabajar', translation: { ru: 'Работать', en: 'To work' }, type: 'verb', hint: 'trabajo, trabajas, trabaja' },
          { id: 65, spanish: 'Estudiar', translation: { ru: 'Учиться', en: 'To study' }, type: 'verb', hint: 'estudio, estudias, estudia' },
          { id: 66, spanish: 'Escribir', translation: { ru: 'Писать', en: 'To write' }, type: 'verb', hint: 'escribo, escribes, escribe' },
          { id: 67, spanish: 'Leer', translation: { ru: 'Читать', en: 'To read' }, type: 'verb', hint: 'leo, lees, lee' },
          { id: 68, spanish: 'Correr', translation: { ru: 'Бегать', en: 'To run' }, type: 'verb', hint: 'corro, corres, corre' },
          { id: 69, spanish: 'Abrir', translation: { ru: 'Открывать', en: 'To open' }, type: 'verb', hint: 'abro, abres, abre' },
          { id: 70, spanish: 'Recibir', translation: { ru: 'Получать', en: 'To receive' }, type: 'verb', hint: 'recibo, recibes, recibe' },
        ],
      },
      {
        id: 'l8',
        title: { ru: 'Путешествия', en: 'Travel' },
        description: { ru: 'Транспорт и отели', en: 'Transport and hotels' },
        phrases: [
          { id: 71, spanish: 'El avión', translation: { ru: 'Самолет', en: 'Airplane' }, type: 'phrase' },
          { id: 72, spanish: 'El tren', translation: { ru: 'Поезд', en: 'Train' }, type: 'phrase' },
          { id: 73, spanish: 'La estación', translation: { ru: 'Вокзал', en: 'Station' }, type: 'phrase' },
          { id: 74, spanish: 'El billete', translation: { ru: 'Билет', en: 'Ticket' }, type: 'phrase' },
          { id: 75, spanish: 'La maleta', translation: { ru: 'Чемодан', en: 'Suitcase' }, type: 'phrase' },
          { id: 76, spanish: 'El pasaporte', translation: { ru: 'Паспорт', en: 'Passport' }, type: 'phrase' },
          { id: 77, spanish: 'La reserva', translation: { ru: 'Бронь', en: 'Reservation' }, type: 'phrase' },
          { id: 78, spanish: 'El vuelo', translation: { ru: 'Рейс', en: 'Flight' }, type: 'phrase' },
          { id: 79, spanish: 'Salir', translation: { ru: 'Уходить', en: 'To leave' }, type: 'verb', hint: 'salgo, sales, sale' },
          { id: 80, spanish: 'Llegar', translation: { ru: 'Приезжать', en: 'To arrive' }, type: 'verb', hint: 'llego, llegas, llega' },
        ],
      },
    ],
  },
];