export interface Phrase {
  id: number;
  spanish: string;
  russian: string;
  type: "phrase" | "verb";
  hint?: string;
}

export const phrases: Phrase[] = [
  { id: 1, spanish: "¿Cómo estás?", russian: "Как дела?", type: "phrase" },
  { id: 2, spanish: "Mucho gusto", russian: "Очень приятно", type: "phrase" },
  { id: 3, spanish: "Hablar", russian: "Говорить", type: "verb", hint: "hablo, hablas, habla" },
  { id: 4, spanish: "Comer", russian: "Есть", type: "verb", hint: "como, comes, come" },
  { id: 5, spanish: "Vivir", russian: "Жить", type: "verb", hint: "vivo, vives, vive" },
  { id: 6, spanish: "Buenos días", russian: "Доброе утро", type: "phrase" },
  { id: 7, spanish: "Por favor", russian: "Пожалуйста", type: "phrase" },
  { id: 8, spanish: "Gracias", russian: "Спасибо", type: "phrase" },
  { id: 9, spanish: "Tener", russian: "Иметь", type: "verb", hint: "tengo, tienes, tiene" },
  { id: 10, spanish: "Ir", russian: "Идти", type: "verb", hint: "voy, vas, va" },
];