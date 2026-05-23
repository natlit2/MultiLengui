import { Word, WordCategory } from '../models/Word';

export const WORDS: Word[] = [
  // ── Animals ──────────────────────────────────────────────────────────────
  { id: 'cat',      category: 'animals', emoji: '🐱', cardColor: '#FFD9B3', translations: { en: 'cat',      de: 'Katze',    ru: 'кошка',      he: 'חתול'    } },
  { id: 'dog',      category: 'animals', emoji: '🐶', cardColor: '#FFECB3', translations: { en: 'dog',      de: 'Hund',     ru: 'собака',     he: 'כלב'     } },
  { id: 'bird',     category: 'animals', emoji: '🐦', cardColor: '#C8E6C9', translations: { en: 'bird',     de: 'Vogel',    ru: 'птица',      he: 'ציפור'   } },
  { id: 'fish',     category: 'animals', emoji: '🐟', cardColor: '#B3E5FC', translations: { en: 'fish',     de: 'Fisch',    ru: 'рыба',       he: 'דג'      } },
  { id: 'horse',    category: 'animals', emoji: '🐴', cardColor: '#D7CCC8', translations: { en: 'horse',    de: 'Pferd',    ru: 'лошадь',     he: 'סוס'     } },
  { id: 'cow',      category: 'animals', emoji: '🐄', cardColor: '#F8BBD0', translations: { en: 'cow',      de: 'Kuh',      ru: 'корова',     he: 'פרה'     } },
  { id: 'rabbit',   category: 'animals', emoji: '🐰', cardColor: '#F3E5F5', translations: { en: 'rabbit',   de: 'Hase',     ru: 'кролик',     he: 'ארנב'    } },
  { id: 'elephant', category: 'animals', emoji: '🐘', cardColor: '#CFD8DC', translations: { en: 'elephant', de: 'Elefant',  ru: 'слон',       he: 'פיל'     } },
  { id: 'frog',     category: 'animals', emoji: '🐸', cardColor: '#CCFF90', translations: { en: 'frog',     de: 'Frosch',   ru: 'лягушка',    he: 'צפרדע'   } },
  { id: 'duck',     category: 'animals', emoji: '🦆', cardColor: '#FFF9C4', translations: { en: 'duck',     de: 'Ente',     ru: 'утка',       he: 'ברווז'   } },

  // ── Food ─────────────────────────────────────────────────────────────────
  { id: 'apple',    category: 'food', emoji: '🍎', cardColor: '#FFCDD2', translations: { en: 'apple',   de: 'Apfel',    ru: 'яблоко',     he: 'תפוח'    } },
  { id: 'banana',   category: 'food', emoji: '🍌', cardColor: '#FFF9C4', translations: { en: 'banana',  de: 'Banane',   ru: 'банан',      he: 'בננה'    } },
  { id: 'bread',    category: 'food', emoji: '🍞', cardColor: '#FFECB3', translations: { en: 'bread',   de: 'Brot',     ru: 'хлеб',       he: 'לחם'     } },
  { id: 'milk',     category: 'food', emoji: '🥛', cardColor: '#F5F5F5', translations: { en: 'milk',    de: 'Milch',    ru: 'молоко',     he: 'חלב'     } },
  { id: 'egg',      category: 'food', emoji: '🥚', cardColor: '#FFF8E1', translations: { en: 'egg',     de: 'Ei',       ru: 'яйцо',       he: 'ביצה'    } },
  { id: 'orange',   category: 'food', emoji: '🍊', cardColor: '#FFE0B2', translations: { en: 'orange',  de: 'Orange',   ru: 'апельсин',   he: 'תפוז'    } },
  { id: 'carrot',   category: 'food', emoji: '🥕', cardColor: '#FFE0B2', translations: { en: 'carrot',  de: 'Karotte',  ru: 'морковь',    he: 'גזר'     } },
  { id: 'water',    category: 'food', emoji: '💧', cardColor: '#E3F2FD', translations: { en: 'water',   de: 'Wasser',   ru: 'вода',       he: 'מים'     } },
  { id: 'cake',     category: 'food', emoji: '🎂', cardColor: '#F8BBD0', translations: { en: 'cake',    de: 'Kuchen',   ru: 'торт',       he: 'עוגה'    } },
  { id: 'tomato',   category: 'food', emoji: '🍅', cardColor: '#FFCDD2', translations: { en: 'tomato',  de: 'Tomate',   ru: 'помидор',    he: 'עגבניה'  } },

  // ── Colors ───────────────────────────────────────────────────────────────
  { id: 'red',      category: 'colors', emoji: '🔴', cardColor: '#FFCDD2', translations: { en: 'red',    de: 'rot',      ru: 'красный',    he: 'אדום'    } },
  { id: 'blue',     category: 'colors', emoji: '🔵', cardColor: '#BBDEFB', translations: { en: 'blue',   de: 'blau',     ru: 'синий',      he: 'כחול'    } },
  { id: 'green',    category: 'colors', emoji: '🟢', cardColor: '#C8E6C9', translations: { en: 'green',  de: 'grün',     ru: 'зелёный',    he: 'ירוק'    } },
  { id: 'yellow',   category: 'colors', emoji: '🟡', cardColor: '#FFF9C4', translations: { en: 'yellow', de: 'gelb',     ru: 'жёлтый',     he: 'צהוב'    } },
  { id: 'purple',   category: 'colors', emoji: '🟣', cardColor: '#E1BEE7', translations: { en: 'purple', de: 'lila',     ru: 'фиолетовый', he: 'סגול'    } },
  { id: 'black',    category: 'colors', emoji: '⚫', cardColor: '#ECEFF1', translations: { en: 'black',  de: 'schwarz',  ru: 'чёрный',     he: 'שחור'    } },
  { id: 'white',    category: 'colors', emoji: '⚪', cardColor: '#FAFAFA', translations: { en: 'white',  de: 'weiß',     ru: 'белый',      he: 'לבן'     } },
  { id: 'orange_c', category: 'colors', emoji: '🟠', cardColor: '#FFE0B2', translations: { en: 'orange', de: 'orange',   ru: 'оранжевый',  he: 'כתום'    } },

  // ── Numbers ──────────────────────────────────────────────────────────────
  { id: 'one',      category: 'numbers', emoji: '1️⃣', cardColor: '#FFCDD2', translations: { en: 'one',   de: 'eins',    ru: 'один',      he: 'אחת'     } },
  { id: 'two',      category: 'numbers', emoji: '2️⃣', cardColor: '#FFE0B2', translations: { en: 'two',   de: 'zwei',    ru: 'два',       he: 'שתיים'   } },
  { id: 'three',    category: 'numbers', emoji: '3️⃣', cardColor: '#FFF9C4', translations: { en: 'three', de: 'drei',    ru: 'три',       he: 'שלוש'    } },
  { id: 'four',     category: 'numbers', emoji: '4️⃣', cardColor: '#C8E6C9', translations: { en: 'four',  de: 'vier',    ru: 'четыре',    he: 'ארבע'    } },
  { id: 'five',     category: 'numbers', emoji: '5️⃣', cardColor: '#B3E5FC', translations: { en: 'five',  de: 'fünf',    ru: 'пять',      he: 'חמש'     } },
  { id: 'six',      category: 'numbers', emoji: '6️⃣', cardColor: '#E1BEE7', translations: { en: 'six',   de: 'sechs',   ru: 'шесть',     he: 'שש'      } },
  { id: 'seven',    category: 'numbers', emoji: '7️⃣', cardColor: '#F8BBD0', translations: { en: 'seven', de: 'sieben',  ru: 'семь',      he: 'שבע'     } },
  { id: 'eight',    category: 'numbers', emoji: '8️⃣', cardColor: '#EFEBE9', translations: { en: 'eight', de: 'acht',    ru: 'восемь',    he: 'שמונה'   } },
  { id: 'nine',     category: 'numbers', emoji: '9️⃣', cardColor: '#CFD8DC', translations: { en: 'nine',  de: 'neun',    ru: 'девять',    he: 'תשע'     } },
  { id: 'ten',      category: 'numbers', emoji: '🔟', cardColor: '#DCEDC8', translations: { en: 'ten',   de: 'zehn',    ru: 'десять',    he: 'עשר'     } },

  // ── Body ─────────────────────────────────────────────────────────────────
  { id: 'head',     category: 'body', emoji: '🗣️', cardColor: '#F8BBD0', translations: { en: 'head',   de: 'Kopf',   ru: 'голова', he: 'ראש'  } },
  { id: 'eye',      category: 'body', emoji: '👁️', cardColor: '#E8EAF6', translations: { en: 'eye',    de: 'Auge',   ru: 'глаз',   he: 'עין'  } },
  { id: 'nose',     category: 'body', emoji: '👃', cardColor: '#FFF3E0', translations: { en: 'nose',   de: 'Nase',   ru: 'нос',    he: 'אף'   } },
  { id: 'mouth',    category: 'body', emoji: '👄', cardColor: '#FFCDD2', translations: { en: 'mouth',  de: 'Mund',   ru: 'рот',    he: 'פה'   } },
  { id: 'hand',     category: 'body', emoji: '✋', cardColor: '#FFF8E1', translations: { en: 'hand',   de: 'Hand',   ru: 'рука',   he: 'יד'   } },
  { id: 'foot',     category: 'body', emoji: '🦶', cardColor: '#E8F5E9', translations: { en: 'foot',   de: 'Fuß',    ru: 'нога',   he: 'רגל'  } },
  { id: 'ear',      category: 'body', emoji: '👂', cardColor: '#FBE9E7', translations: { en: 'ear',    de: 'Ohr',    ru: 'ухо',    he: 'אוזן' } },
  { id: 'belly',    category: 'body', emoji: '🫃', cardColor: '#F9FBE7', translations: { en: 'belly',  de: 'Bauch',  ru: 'живот',  he: 'בטן'  } },

  // ── Objects ───────────────────────────────────────────────────────────────
  { id: 'cup',      category: 'objects', emoji: '☕', cardColor: '#FFF8E1', translations: { en: 'cup',   de: 'Tasse', ru: 'чашка',  he: 'כוס'   } },
  { id: 'chair',    category: 'objects', emoji: '🪑', cardColor: '#EFEBE9', translations: { en: 'chair', de: 'Stuhl', ru: 'стул',   he: 'כיסא'  } },
  { id: 'ball',     category: 'objects', emoji: '⚽', cardColor: '#E8F5E9', translations: { en: 'ball',  de: 'Ball',  ru: 'мяч',    he: 'כדור'  } },
  { id: 'book',     category: 'objects', emoji: '📚', cardColor: '#E3F2FD', translations: { en: 'book',  de: 'Buch',  ru: 'книга',  he: 'ספר'   } },
  { id: 'clock',    category: 'objects', emoji: '🕐', cardColor: '#F3E5F5', translations: { en: 'clock', de: 'Uhr',   ru: 'часы',   he: 'שעון'  } },
  { id: 'bed',      category: 'objects', emoji: '🛏️', cardColor: '#E8EAF6', translations: { en: 'bed',   de: 'Bett',  ru: 'кровать',he: 'מיטה'  } },
  { id: 'door',     category: 'objects', emoji: '🚪', cardColor: '#FFF3E0', translations: { en: 'door',  de: 'Tür',   ru: 'дверь',  he: 'דלת'   } },

  // ── Clothing ──────────────────────────────────────────────────────────────
  { id: 'shoe',     category: 'clothing', emoji: '👟', cardColor: '#E0F2F1', translations: { en: 'shoe',   de: 'Schuh', ru: 'ботинок', he: 'נעל'      } },
  { id: 'hat',      category: 'clothing', emoji: '🧢', cardColor: '#E3F2FD', translations: { en: 'hat',    de: 'Mütze', ru: 'шапка',   he: 'כובע'     } },
  { id: 'shirt',    category: 'clothing', emoji: '👕', cardColor: '#E8EAF6', translations: { en: 'shirt',  de: 'Hemd',  ru: 'рубашка', he: 'חולצה'    } },
  { id: 'dress',    category: 'clothing', emoji: '👗', cardColor: '#FCE4EC', translations: { en: 'dress',  de: 'Kleid', ru: 'платье',  he: 'שמלה'     } },
  { id: 'jacket',   category: 'clothing', emoji: '🧥', cardColor: '#EFEBE9', translations: { en: 'jacket', de: 'Jacke', ru: 'куртка',  he: 'מעיל'     } },

  // ── Nature ────────────────────────────────────────────────────────────────
  { id: 'sun',      category: 'nature', emoji: '☀️', cardColor: '#FFF9C4', translations: { en: 'sun',    de: 'Sonne',  ru: 'солнце',  he: 'שמש'  } },
  { id: 'moon',     category: 'nature', emoji: '🌙', cardColor: '#E3F2FD', translations: { en: 'moon',   de: 'Mond',   ru: 'луна',    he: 'ירח'  } },
  { id: 'rain',     category: 'nature', emoji: '🌧️', cardColor: '#B3E5FC', translations: { en: 'rain',   de: 'Regen',  ru: 'дождь',   he: 'גשם'  } },
  { id: 'tree',     category: 'nature', emoji: '🌳', cardColor: '#C8E6C9', translations: { en: 'tree',   de: 'Baum',   ru: 'дерево',  he: 'עץ'   } },
  { id: 'flower',   category: 'nature', emoji: '🌸', cardColor: '#F8BBD0', translations: { en: 'flower', de: 'Blume',  ru: 'цветок',  he: 'פרח'  } },
  { id: 'cloud',    category: 'nature', emoji: '☁️', cardColor: '#ECEFF1', translations: { en: 'cloud',  de: 'Wolke',  ru: 'облако',  he: 'ענן'  } },
  { id: 'snow',     category: 'nature', emoji: '❄️', cardColor: '#E1F5FE', translations: { en: 'snow',   de: 'Schnee', ru: 'снег',    he: 'שלג'  } },
];

export function getWordsByCategory(category: WordCategory): Word[] {
  return WORDS.filter(w => w.category === category);
}

export function getWordById(id: string): Word | undefined {
  return WORDS.find(w => w.id === id);
}
