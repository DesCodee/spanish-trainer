export type Lang = "ru" | "en";

const dict = {
  ru: {
    appTitle: "Spanish Trainer",
    appSubtitle: "Заучивай фразы быстро",
    progress: "Прогресс",
    streak: "Дней подряд",
    next: "Дальше",
    restart: "Начать заново",
    lesson: "Урок",
    level: "Уровень",
    locked: "Заблокировано",
    completed: "Выполнено",
    correct: "Правильно!",
    wrong: "Неправильно",
    phrase: "Фраза",
    verb: "Глагол",
    chooseTranslation: "Выбери перевод",
    exit: "Выход",
  },
  en: {
    appTitle: "Spanish Trainer",
    appSubtitle: "Learn phrases fast",
    progress: "Progress",
    streak: "Day streak",
    next: "Next",
    restart: "Restart",
    lesson: "Lesson",
    level: "Level",
    locked: "Locked",
    completed: "Completed",
    correct: "Correct!",
    wrong: "Wrong",
    phrase: "Phrase",
    verb: "Verb",
    chooseTranslation: "Choose translation",
    exit: "Exit",
  },
};

export const t = (key: keyof typeof dict.ru, lang: Lang) => dict[lang][key];