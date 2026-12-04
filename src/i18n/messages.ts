import type { Lang } from "@/lib/types";

const en = {
    homePageDescription:
        "cheeklist.fun | Explore Minecraft challenges across four difficulty levels, collect rare items, and track your progress.",
    easyPageDescription:
        "Start with easy Minecraft challenges for casual players. Complete basic tasks and track your progress with cheeklist.fun.",
    normalPageDescription:
        "Take on normal Minecraft challenges with a mix of easy and demanding tasks. Follow your progress and find new goals to try.",
    hardPageDescription:
        "Test your Minecraft skills with hard challenges for experienced players. Tackle demanding tasks and track every completion.",
    insanePageDescription:
        "Push your Minecraft skills to the limit with insane challenges. Take on ambitious goals and track your toughest achievements.",
    musicDiscsPageDescription:
        "Track your Minecraft music disc collection with an interactive checklist. Mark the discs you find and see what's missing.",
    armorTrimsPageDescription:
        "Complete your Minecraft armor trim collection with an interactive checklist. Mark each template you find and track progress.",
    aboutPageDescription:
        "Learn about Minecraft Checklist Challenge, its goals, supported game version, and how to share feedback with the developer.",
    changelogPageDescription:
        "Follow cheeklist.fun updates: new Minecraft challenges, collection additions, bug fixes, and improvements to the checklist.",
    privacyPageDescription:
        "Read the cheeklist.fun privacy policy to learn about data collection, cookies, analytics, and how your information is used.",
    hardTitle: "Hard Challenges (optional)",
    hardSubtitle:
        "These challenges are for those who found the regular ones insufficient",
    difficulty: "Difficulty",
    easy: "Easy",
    normal: "Normal",
    hard: "Hard",
    insane: "Insanity",
    collections: "Collections",
    musicDiscs: "Music Discs",
    armorTrims: "Armor Trims",
    current: "current",
    about: "About website",
    changelog: "Changelog",
    lastUpdate: "Last update",
    devBy: "Designed and developed by",
    sourceCode: "Source code available on",
    status: "Status",
    found: "Found",
    notFound: "Not Found",
    progressStorageError:
        "Progress could not be loaded or saved. Changes on this page will not be saved. Existing saved data has not been overwritten.",
    aboutQuestion: "What is this website?",
    aboutIntro:
        "Minecraft Checklist Challenge is a non-commercial open-source project created for Minecraft players who felt that the challenges provided by the game itself were not enough.",
    aboutMotivation:
        "Minecraft is a sandbox game, and although it has an informal end goal, many players want clearer and more structured objectives. By completing these objectives, you will see the game from a different perspective and experience a much wider range of game mechanics.",
    aboutPurpose:
        "This project exists precisely for that purpose — to structure challenges and help players easily track their progress without distracting them from the gameplay.",
    feedbackQuestion: "How can I contact you?",
    feedbackIntro:
        "If you have ideas on how to improve the project, have found a bug, or have any other feedback, feel free to contact us via email:",
    versionQuestion: "What version of Minecraft is website ready for?",
    versionAnswer:
        "26.3. The website will be updated alongside new Minecraft releases.",
    fontQuestion: "What font does this website use?",
    disclaimerTitle: "Disclaimer",
    disclaimer:
        "NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.",
    aboutTitle: "About",
    dated: "Dated:",
    features: "Features:",
    privacyTitle: "Privacy Policy",
    welcome: "Welcome!",
    "intro-1":
        "Hi, this website will help you organize your tasks in Minecraft.",
    "intro-2": "You can do these tasks in any order.",
    "intro-3":
        "If you want additional challenge, just do these tasks before completing the game (killing the Ender Dragon).",
    "intro-4":
        "Though, it is not recommended to use this website if you are new to the game, since it can spoil stuff for you.",
    chooseDifficulty: "Choose your difficulty and start tracking your progress",
    understand: "I understand",
    privacyNotice: 'By clicking "I understand" you agree to our',
    privacyLink: "privacy policy",
    goodLuck: "Good Luck!",
    easyDescription: "For casual players. Basic challenges only.",
    normalDescription: "For advanced players. Both easy and hard challenges.",
    hardDescription: "For true hardcore players. Hard challenges.",
    insaneDescription: "Insane mode. Only choose if you don't sleep.",
    completed: "completed",
    foundCount: "found",
    difficultyLabel: "difficulty:",
    collectionLabel: "Collection:"
};

export type MessageKey = keyof typeof en;

export const messages = {
    en,
    ru: {
        homePageDescription:
            "cheeklist.fun | Выполняйте задания Minecraft на четырёх уровнях сложности, собирайте редкие предметы и отмечайте свой прогресс.",
        easyPageDescription:
            "Начните с лёгких заданий Minecraft для спокойной игры. Выполняйте простые задачи и отмечайте свой прогресс на cheeklist.fun.",
        normalPageDescription:
            "Выполняйте задания Minecraft средней сложности: от простых до трудных. Находите новые цели для игры и отмечайте свой прогресс.",
        hardPageDescription:
            "Проверьте свои навыки в сложных заданиях Minecraft для опытных игроков. Выполняйте трудные задачи и отмечайте каждую победу.",
        insanePageDescription:
            "Испытайте себя в безумных заданиях Minecraft. Беритесь за самые трудные цели, отмечайте достижения и следите за своим прогрессом.",
        musicDiscsPageDescription:
            "Соберите коллекцию музыкальных пластинок Minecraft. Отмечайте найденные диски в интерактивном списке и следите за прогрессом.",
        armorTrimsPageDescription:
            "Соберите все кузнечные шаблоны для отделки брони в Minecraft. Отмечайте найденные предметы в списке и отслеживайте свой прогресс.",
        aboutPageDescription:
            "Узнайте о проекте Minecraft Checklist Challenge, его целях и поддерживаемой версии игры. Найдите контакты для обратной связи.",
        changelogPageDescription:
            "Следите за обновлениями cheeklist.fun: новые задания Minecraft, пополнение коллекций, исправления ошибок и улучшения чеклиста.",
        privacyPageDescription:
            "Читайте политику конфиденциальности cheeklist.fun: как сайт собирает и использует данные, применяет cookies и средства аналитики.",
        hardTitle: "Сложные Задания (необязательно)",
        hardSubtitle: "Эти задания для тех, кому не хватило обычных",
        difficulty: "Сложность",
        easy: "Легко",
        normal: "Нормально",
        hard: "Сложно",
        insane: "Безумие",
        collections: "Коллекции",
        musicDiscs: "Пластинки",
        armorTrims: "Кузнечные Шаблоны",
        current: "текущая",
        about: "О сайте",
        changelog: "История изменений",
        lastUpdate: "Последнее обновление",
        devBy: "Дизайн и разработка",
        sourceCode: "Исходный код доступен на",
        status: "Статус",
        found: "Найдено",
        notFound: "Не Найдено",
        progressStorageError:
            "Не удалось загрузить или сохранить прогресс. Изменения на этой странице не сохранятся. Прежние сохранённые данные не перезаписаны.",
        aboutQuestion: "Что это за сайт?",
        aboutIntro:
            "Minecraft Checklist Challenge — некоммерческий проект, созданный для игроков Minecraft, которым оказалось мало задач, которые игра ставит перед ними.",
        aboutMotivation:
            "Minecraft — игра-песочница и, пусть в игре и есть условная цель, хочется более четких и струтурированных задач. Выполнив такие задачи, Вы увидите игру под другим ракурсом, попробуете гораздо больше различных игровых механик.",
        aboutPurpose:
            "Именно для этого и служит данный проект — структурировать задания и помогать игроку легко отслеживать прогресс, чтобы он не отвлекался от геймплея.",
        feedbackQuestion: "Как с вами связаться?",
        feedbackIntro:
            "Если у Вас есть идеи как можно улучшить проект, Вы нашли ошибку или у Вас есть другие замечания, можете смело писать на почту:",
        versionQuestion: "Для какой версии Minecraft подходит этот сайт?",
        versionAnswer:
            "26.3. Сайт будет обновляться по мере выхода новых версий Minecraft.",
        fontQuestion: "Какой шрифт используется на сайте?",
        disclaimerTitle: "Дисклеймер",
        disclaimer:
            "НЕ ЯВЛЯЕТСЯ ОФИЦИАЛЬНЫМ ПРОДУКТОМ MINECRAFT. НЕ ОДОБРЕНО И НЕ СВЯЗАНО С КОМПАНИЕЙ MOJANG ИЛИ MICROSOFT.",
        aboutTitle: "О сайте",
        dated: "Датировано:",
        features: "Изменения:",
        privacyTitle: "Политика Конфиденциальности",
        welcome: "Добро пожаловать!",
        "intro-1":
            "Привет, этот сайт поможет Вам организовать задания в Minecraft.",
        "intro-2": "Вы можете выполнять задания в любом порядке.",
        "intro-3":
            "Если Вы хотите более тяжелого испытания, просто выполняйте задания до прохождения игры (убийства Дракона Края).",
        "intro-4":
            "Тем не менее, не рекомендуется использовать этот сайт, если Вы новичок, так как это может испортить впечатления от первой игры.",
        chooseDifficulty: "Выберите сложность и начните отслеживать прогресс",
        understand: "Я понимаю",
        privacyNotice: 'Нажимая "Я понимаю", Вы соглашаетесь с нашей',
        privacyLink: "политикой конфиденциальности",
        goodLuck: "Удачи!",
        easyDescription: "Для казуальных игроков. Только простейшие задания.",
        normalDescription:
            "Для продвинутых игроков. Как легкие, так и сложные задания.",
        hardDescription: "Для настоящих хардкорщиков. Трудные задания.",
        insaneDescription:
            "Безумный режим. Выбирайте, только если вы никогда не спите.",
        completed: "выполнено",
        foundCount: "найдено",
        difficultyLabel: "сложность:",
        collectionLabel: "Коллекция:"
    }
} satisfies Record<Lang, Record<MessageKey, string>>;
