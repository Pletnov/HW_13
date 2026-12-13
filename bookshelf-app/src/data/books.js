export const genres = [
    'Роман',
    'Фентезі',
    'Детектив',
    'Поезія',
    'Наукпоп'
];

export const START_BOOKS = [
    { id: 1, title: 'Кобзар', author: 'Тарас Шевченко', genre: 'Поезія', pages: 320, status: 'want', rate: 1.2 },
    { id: 2, title: 'Гаррі Поттер і філософський камінь', author: 'Дж. К. Ролінґ', genre: 'Фентезі', pages: 336, status: 'reading', rate: 5.0 },
    { id: 3, title: 'Вбивство у «Східному експресі»', author: 'Агата Крісті', genre: 'Детектив', pages: 288, status: 'done', rate: 2.6 },
    { id: 4, title: '1984', author: 'Джордж Орвелл', genre: 'Роман', pages: 328, status: 'want', rate: 4.4 }
];

export const BOOK_STATUSES = {
    want: 'хочу прочитати',
    reading: 'читаю',
    done: 'прочитано'
};