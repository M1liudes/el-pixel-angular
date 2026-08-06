# 🏠 Homes — Angular Housing App

> Приложение для поиска и просмотра жилья, разработанное в рамках изучения Angular по официальному туториалу.

![Angular](https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)

---

## 📖 О проекте

**Homes** — это single-page application для просмотра доступного жилья. Пользователи могут:

- Просматривать список доступных локаций
- Фильтровать жильё по городу
- Переходить на детальную страницу каждого объекта
- Отправлять заявку на аренду

Проект был реализован по официальному гайду [Angular — Build your first Angular app](https://angular.dev/tutorials/first-app) с дополнительными улучшениями (HTTP, фильтрация).

---

## ✨ Основные возможности

- 🏘️ **Список локаций** — отображение карточек жилья с фото, названием и городом
- 🔍 **Поиск по городу** — фильтрация списка в реальном времени
- 📄 **Детальная страница** — подробная информация о каждом объекте
- 📝 **Форма заявки** — реактивная форма для подачи заявки на аренду
- 🌐 **HTTP клиент** — загрузка данных с JSON Server через fetch API
- ⚡ **Standalone компоненты** — современный подход без NgModules
- 🎨 **Адаптивный дизайн** — корректно работает на мобильных устройствах

---

## 🛠️ Технологический стек

| Категория         | Технология                                                       |
| ----------------- | ---------------------------------------------------------------- |
| **Frontend**      | Angular 19, TypeScript, CSS                                      |
| **Архитектура**   | Standalone Components, Signals (`input()`), Dependency Injection |
| **Маршрутизация** | Angular Router с параметризованными путями                       |
| **Данные**        | `fetch` API, JSON Server (mock backend)                          |
| **Формы**         | Reactive Forms (`FormGroup`, `FormControl`)                      |
| **Кодстайл**      | ESLint + Prettier                                                |

---

## 📂 Структура проекта

```
├── 📁 public/
│   ├── 📁 assets/            # 🖼️ Изображения домов (house-1.jpg ... house-10.jpg)
│   ├── 📄 favicon.ico        # 🌐 Иконка сайта
│   ├── 📄 location-pin.png   # 📍 Иконка локации
│   └── 📄 logo.svg           # 🏷️ Логотип приложения
│
├── 📁 src/
│   ├── 📁 app/
│   │   ├── 📁 features/
│   │   │   ├── 📁 home/                 # 🏠 Главная страница
│   │   │   ├── 📁 housing-location/     # 🏡 Компонент карточки
│   │   │   └── 📁 details/              # 📋 Страница деталей
│   │   ├── 📁 models/
│   │   │   └── 📄 housing-location.ts   # 📘 Интерфейс данных
│   │   ├── 📁 services/
│   │   │   └── 📄 housing.ts            # ⚙️ HTTP сервис
│   │   ├── 📄 app.routes.ts             # 🛣️ Маршруты
│   │   ├── 📄 app.config.ts             # ⚡ Конфиг приложения
│   │   └── 📄 app.ts                    # 🎯 Корневой компонент
│   ├── 📄 main.ts                       # 🚀 Точка входа (client)
│   ├── 📄 main.server.ts                # 🚀 Точка входа (server)
│   ├── 📄 server.ts                     # 🖥️ Express SSR сервер
│   └── 📄 index.html                    # 📃 Главный HTML
│
├── 📄 db.json                # 🗄️ Моковая база данных
├── 📄 angular.json           # ⚙️ Конфиг Angular CLI
├── 📄 eslint.config.js       # 🔍 Конфиг ESLint
├── 📄 package.json           # 📦 Зависимости
└── 📄 tsconfig.json          # 📝 Конфиг TypeScript
```

---

## 🚀 Установка и запуск

### 1. Клонируй репозиторий

```bash
git clone https://github.com/M1liudes/el-pixel-angular.git
cd el-pixel-angular
```

### 2. Установи зависимости

```bash
npm install
```

### 3. Запусти JSON Server (в отдельном терминале)

```bash
npx json-server --watch db.json
```

> Сервер поднимется на `http://localhost:3000`

### 4. Запусти Angular приложение (в другом терминале)

```bash
ng serve
```

Открой в браузере: **http://localhost:4200**

---

## 🖼️ Скриншоты

### 🏠 Главная страница

> Список всех локаций с поиском по городу

<img src="docs/screenshots/home.png" alt="Home page" width="600">

---

### 🔍 Результаты фильтрации

> Поиск по городу "Oakland"

<img src="docs/screenshots/filter.png" alt="Filter results" width="600">

---

### 📋 Страница деталей

> Подробная информация о жилье

<img src="docs/screenshots/details.png" alt="Details page" width="600">

---

### 📝 Форма заявки

> Отправка заявки на проживание

<img src="docs/screenshots/apply-form.png" alt="Apply form" width="600">

---

## 🎓 Что было изучено

В процессе работы над проектом я освоил:

### 🧩 Основы Angular

- ✅ Создание **standalone компонентов**
- ✅ Работа с **шаблонами** и `@if` / `@for` синтаксисом (Control Flow)
- ✅ **Property binding** (`[src]`, `[routerLink]`) и **event binding** (`(click)`)
- ✅ **Two-way data binding** через формы

### 🧭 Маршрутизация

- ✅ Настройка `Routes` и `RouterOutlet`
- ✅ Навигация через `RouterLink`
- ✅ Получение параметров маршрута через `ActivatedRoute`

### 🎣 Signals и современный Angular

- ✅ **Input Signals** (`input.required<T>()`)
- ✅ Использование `inject()` вместо конструктора
- ✅ **ChangeDetectorRef** для ручного запуска change detection

### 🌐 Работа с данными

- ✅ Создание **сервисов** с `@Injectable`
- ✅ HTTP-запросы через `fetch` API
- ✅ Асинхронная загрузка данных с промисами

### 📝 Формы

- ✅ **Reactive Forms** (`FormGroup`, `FormControl`)
- ✅ Привязка формы к шаблону через `formControlName`
- ✅ Обработка отправки формы

### 🛠️ Инструменты разработки

- ✅ **Angular CLI** — генерация компонентов (`ng g c`)
- ✅ **ESLint + Prettier** — кодстайл и автоформатирование
- ✅ **Conventional Commits** — оформление истории Git

---

## 🔗 Ресурсы и ссылки

- 📖 [Angular Documentation](https://angular.dev/)
- 🎓 [Tutorial: Build your first Angular app](https://angular.dev/tutorials/first-app)
- 🛠️ [Angular CLI Reference](https://angular.dev/tools/cli)
- 📦 [JSON Server](https://github.com/typicode/json-server)
- 📏 [Conventional Commits](https://www.conventionalcommits.org/)

## 👨‍💻 Автор

Разработано в рамках стажировки **El-Pixel** • 2026
