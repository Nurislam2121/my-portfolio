export type L = { ru: string; en: string };
export const contacts = {
    email: "nurislam210306@gmail.com",
    telegram: "https://t.me/nurislam210306",
    whatsapp: "https://wa.me/77766068447",
    github: "https://github.com/Nurislam2121",
    resume: "/resume.pdf",
};
export const skills: { group: L; items: string[] }[] = [
    {
        group: { ru: "Frontend", en: "Frontend" },
        items: [
            "HTML5",
            "CSS3 (Flexbox, Grid, BEM)",
            "JavaScript ES6+",
            "TypeScript",
            "React",
            "Redux Toolkit",
            "Next.js",
            "Tailwind CSS",
            "Vite",
        ],
    },
    {
        group: { ru: "Backend (базово)", en: "Backend (basics)" },
        items: ["Node.js", "Express", "Django", "PostgreSQL"],
    },
    {
        group: { ru: "Инструменты", en: "Tools" },
        items: ["Git / GitHub", "Vercel", "Figma", "Photoshop"],
    },
];
export type Project = {
    id: string;
    name: string;
    stack: string[];
    demo?: string;
    repo: string;
    desc: L;
    task: L;
    did: L;
    result: L;
};
// TODO: проверь ссылки repo/demo
export const projects: Project[] = [
    {
        id: "foodieland",
        name: "Foodieland",
        stack: ["Next.js", "TypeScript", "Tailwind"],
        demo: "https://foodieland-nextjs.vercel.app/",
        repo: `${contacts.github}/foodieland-nextjs`,
        desc: {
            ru: "Кулинарный блог и каталог рецептов с избранным и поиском.",
            en: "Recipe blog and catalog with favorites and search.",
        },
        task: {
            ru: "Сверстать адаптивный сайт по макету и сделать каталог удобным.",
            en: "Build a responsive site from a design with a usable catalog.",
        },
        did: {
            ru: "App Router, поиск и фильтры по категориям, сортировка по времени, избранное через Context + localStorage, блог, форма контактов.",
            en: "App Router, search and category filters, sort by time, favorites via Context + localStorage, blog, contact form.",
        },
        result: {
            ru: "Задеплоено на Vercel, адаптивно под мобильные, планшеты и десктоп.",
            en: "Deployed on Vercel, fully responsive.",
        },
    },
    {
        id: "randomy",
        name: "Randomy",
        stack: ["React", "TypeScript", "Redux Toolkit", "Vite"],
        repo: `${contacts.github}/randomy-web`,
        desc: {
            ru: "Приложение с рандомайзерами и колесом фортуны.",
            en: "App with randomizers and a wheel of fortune.",
        },
        task: {
            ru: "Динамически управлять контентом без хаоса в состоянии.",
            en: "Manage dynamic content without messy state.",
        },
        did: {
            ru: "Централизованное хранение состояния в Redux Toolkit, роутинг, сборка на Vite.",
            en: "Centralized state in Redux Toolkit, routing, Vite build.",
        },
        result: {
            ru: "100% адаптивная и кроссбраузерная вёрстка.",
            en: "100% responsive, cross-browser layout.",
        },
    },
    {
        id: "lalasia",
        name: "Lalasia",
        stack: ["React", "Vite", "Django"],
        repo: `${contacts.github}/furniture-lalasia-web-site`,
        desc: {
            ru: "Интернет-магазин мебели с каталогом и корзиной.",
            en: "Furniture store with catalog and cart.",
        },
        task: {
            ru: "Интерактивный каталог и понятный путь до корзины.",
            en: "Interactive catalog and a clear path to the cart.",
        },
        did: {
            ru: "JWT-авторизация, фильтры по категориям, пагинация, корзина в модальном окне, профиль, интеграция с Django.",
            en: "JWT auth, category filters, pagination, modal cart, profile, Django integration.",
        },
        result: {
            ru: "Полный пользовательский сценарий от каталога до корзины.",
            en: "Full user flow from catalog to cart.",
        },
    },
    {
        id: "filmix",
        name: "FilMix",
        stack: ["Node.js", "Express", "PostgreSQL", "JavaScript"],
        repo: `${contacts.github}/FilMix-movie-site`,
        desc: {
            ru: "Каталог фильмов с админкой и импортом через TMDB.",
            en: "Movie catalog with admin panel and TMDB import.",
        },
        task: {
            ru: "Убрать ручной ввод данных о фильмах.",
            en: "Remove manual entry of movie data.",
        },
        did: {
            ru: "Интеграция с TMDB API: актёры, бюджет, трейлеры и постеры по названию. Авторизация, избранное, отзывы, подборки.",
            en: "TMDB API integration: cast, budget, trailers, posters by title. Auth, favorites, reviews, collections.",
        },
        result: {
            ru: "Фильм добавляется в каталог одним кликом по названию.",
            en: "A movie is added in one click by title.",
        },
    },
    {
        id: "luma",
        name: "Luma",
        stack: ["HTML/CSS/JS", "Django"],
        repo: `${contacts.github}/luma-hotel-website`,
        desc: {
            ru: "Сервис бронирования отелей на Django.",
            en: "Hotel booking service on Django.",
        },
        task: {
            ru: "Многостраничный сервис от выбора номера до управления бронями.",
            en: "Multi-page service from room choice to managing bookings.",
        },
        did: {
            ru: "Формы бронирования с валидацией, личный кабинет, отзывы, обратная связь, адаптивная семантическая вёрстка.",
            en: "Booking forms with validation, user dashboard, reviews, contact form, responsive semantic markup.",
        },
        result: {
            ru: "Многостраничный сервис с авторизацией и историей броней.",
            en: "Multi-page service with auth and booking history.",
        },
    },
    {
        id: "starbucks",
        name: "Starbucks Info Site",
        stack: ["Python", "Django", "HTML/CSS"],
        repo: `${contacts.github}/starbucks-info-site`,
        desc: {
            ru: "Информационный сайт о Starbucks с каталогом продукции и поиском.",
            en: "Informational Starbucks website with a product catalog and search.",
        },
        task: {
            ru: "Собрать многостраничный информационный сайт с удобным каталогом, которым можно управлять без правки кода.",
            en: "Build a multi-page informational site with a catalog that can be managed without editing code.",
        },
        did: {
            ru: "Каталог из четырёх категорий (напитки, еда, стаканы, зерновой кофе), поиск по названию, страницы о компании, доставке, регионах и официальное заявление. Управление товарами и картинками через Django Admin, адаптивная вёрстка на CSS.",
            en: "Catalog with four categories (drinks, food, cups, coffee beans), search by name, pages about the company, delivery, regions and an official statement. Products and images managed via Django Admin, responsive CSS layout.",
        },
        result: {
            ru: "Сайт, в котором контент обновляется через админку, а товары удобно искать и фильтровать по категориям.",
            en: "A site where content is updated through the admin panel and products are easy to search and filter by category.",
        },
    },
];
export const services: { t: L; d: L }[] = [
    {
        t: { ru: "Лендинги и сайты", en: "Landing pages & sites" },
        d: {
            ru: "Адаптивная вёрстка по Figma, быстрая загрузка, SEO-основа.",
            en: "Responsive build from Figma, fast, SEO-ready.",
        },
    },
    {
        t: { ru: "React / Next.js приложения", en: "React / Next.js apps" },
        d: {
            ru: "Интерфейсы с состоянием, API, авторизацией.",
            en: "Stateful UIs with APIs and auth.",
        },
    },
    {
        t: {
            ru: "Доработка существующего сайта",
            en: "Fixes for existing sites",
        },
        d: {
            ru: "Баги, адаптив, новые блоки и функции.",
            en: "Bugs, responsive fixes, new blocks and features.",
        },
    },
];
export const process: L[] = [
    {
        ru: "Бриф: цели, примеры, сроки",
        en: "Brief: goals, references, deadlines",
    },
    {
        ru: "Оценка и договорённость о цене",
        en: "Estimate and price agreement",
    },
    {
        ru: "Разработка с промежуточными показами",
        en: "Development with progress demos",
    },
    { ru: "Правки и сдача", en: "Revisions and handover" },
];
export const timeline: { when: string; t: L; d: L }[] = [
    {
        when: "2025 — now",
        t: { ru: "Проектная Frontend-разработка", en: "Frontend project work" },
        d: {
            ru: "Четыре проекта на React, Node.js и Django.",
            en: "Four projects on React, Node.js and Django.",
        },
    },
    {
        when: "2025 – 2026",
        t: {
            ru: "Skillbox — Frontend-разработчик",
            en: "Skillbox — Frontend Developer",
        },
        d: {
            ru: "Курс по современной фронтенд-экосистеме.",
            en: "Course on the modern frontend ecosystem.",
        },
    },
    {
        when: "2022 – 2026",
        t: {
            ru: "Innovative Technical College, Алматы",
            en: "Innovative Technical College, Almaty",
        },
        d: {
            ru: "Разработчик программного обеспечения.",
            en: "Software developer.",
        },
    },
];
