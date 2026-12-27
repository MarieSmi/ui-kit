# ui-kit

## Локальный запуск

Нужен Node.js. Установка пакетов и сборка не требуются.

Из корня проекта выполните команду ниже или выберите действие «Запустить демо» в Codex.

```sh
node scripts/serve.js 5177 /catalog/
```

Откройте [локальное демо](http://127.0.0.1:5177/catalog/).


**Демо (каталог кита):** https://mariesmi.github.io/ui-kit/catalog/

Компоненты и токены для интерактивных HTML-прототипов по макетам Figma.

- **Токены** — `tokens.css`: цвета, отступы, радиусы и типографика как CSS-переменные с именами из Figma.
- **Компоненты** — `components/<имя>/`: у каждого свой CSS и, если нужно, JS.
- **Шрифты** — `fonts/`: Inter и иконочные шрифты из макетов, подключаются через `fonts/fonts.css`.
- **Каталог** — `catalog/index.html`: плитка всех компонентов, страница на каждый компонент, цвета, размеры,
  тени и иконки; навигация слева, переключение темы и размера.
  Открывается через локальный сервер. Версия для артефакта Claude, где
  всё вшито в один файл, собирается командой `python3 tools/catalog/build-artifact.py <файл>`.

Зависимостей нет, собирать ничего не нужно.

## Подключение

Файлы раздаёт jsDelivr прямо из GitHub по тегу:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/MarieSmi/ui-kit@1.22.0/tokens.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/MarieSmi/ui-kit@1.22.0/components/<имя>/<имя>.css">
<script src="https://cdn.jsdelivr.net/gh/MarieSmi/ui-kit@1.22.0/components/<имя>/<имя>.js"></script>
```

- `tokens.css` подключается **первым**: компоненты берут значения из его переменных.
- Версия в адресе (`@1.22.0`) — git-тег. Подключённый прототип не меняется сам, новую версию нужно указать явно.
- Во всех адресах одного прототипа должна стоять одна и та же версия.
- В артефактах Claude адреса `cdn.jsdelivr.net/gh/` не работают: там код кита вшивается в файл.

## Шрифты

Компоненты шрифты не подключают: они только называют `font-family` через токены. Шрифты из кита
прототип подключает сам, отдельным файлом:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/MarieSmi/ui-kit@1.22.0/fonts/fonts.css">
```

| Шрифт | Файлы | Где используется |
|---|---|---|
| Inter 400 / 500 / 600, прямой и курсив | `fonts/Inter/`: переменные `woff2`, запасные `ttf` | текст, `--font-font-family-default` |
| cbuc-icons | `fonts/cbuc-icons.ttf` (CbucIcons 1.6.3) | иконки 16 и 32 px, `--icon-font-family-*` |
| cbuc-icons24 | `fonts/cbuc-icons24.ttf` (CbucIcons 1.6.3) | иконки 24 px, `--icon-font-family-m_icon_font-family` |
| Accordion-Font | `fonts/Accordion-Font.ttf` | иконки аккордеона |

Шрифтов тем Large и mobile (SF Pro, sbis-mobile-icons) в ките нет.

Все иконки `cbuc-icons` и `cbuc-icons24` с именами — на странице «Иконки» каталога: по клику копируется символ
иконки (`&#xe9e2;`), который вставляется в разметку компонента. Имён в файлах шрифтов нет, список собирает
`node tools/icons/build.js <путь к _glyphs.less>` по таблице «имя → код» шрифта cbuc-icons из проекта Saby.

## Токены

`tokens.css` собран из библиотеки Figma
[🌍 Global Variables](https://www.figma.com/design/mcpY3I5yWjkPfnk1IdEiqw/): 521 переменная из
коллекций globalColor (274), globalSize (225) и globalShadow (22). Значения по умолчанию лежат в
`:root`, остальные режимы переключаются атрибутами на `<html>`:

```html
<html data-ui-theme="default-dark" data-ui-size="large">
```

| Атрибут | Значения | Без атрибута |
|---|---|---|
| `data-ui-theme` — цвета и тени | `default-dark`, `large-light`, `dark-v3`, `large-dark`, `pink`, `dark-v2`, `blackblue`, `gray` | Default Light |
| `data-ui-size` — размеры и шрифты | `mobile`, `large`, `large-mobile` | default |

Префикс `ui-` в атрибутах нужен, чтобы не конфликтовать с `data-theme`, который хост артефактов Claude
ставит на `<html>` для светлой и тёмной темы.

Алиасы из Figma сохранены как ссылки: `--icon-danger_icon-color` в тёмной теме ссылается на
`var(--text-danger_text-color)`, поэтому меняется вместе с ним.

**Обновить токены.** `tokens.css` руками не правится. Попросите Claude перевыгрузить переменные из
Figma: он обновит файлы в `tools/tokens/`, запустит `python3 tools/tokens/build.py` и покажет, что
изменилось. Изменение имени или удаление переменной в Figma — мажорная версия кита.

## Состав

| Компонент | Папка | Макет Figma | С версии |
|---|---|---|---|
| Вспомогательная область: шапка, сцена, панель сценариев | [`components/demo-frame`](components/demo-frame/) | `xMQ3ZEN4AUINgwjVoxR8hS` · `18715:93398` | 1.0.0 |
| Кнопка: 8 видов, стили, размеры m / xl / 5xl, кнопка-иконка | [`components/button`](components/button/) | `nuC4KFMiS36uDWDUp9wKGl` · `322:2761` | 1.1.0 |
| Чекбокс: outlined / filled / ghost, resetValue, третье состояние, подпись слева | [`components/checkbox`](components/checkbox/) | `nuC4KFMiS36uDWDUp9wKGl` · `14613:12425` | 1.2.0 |
| Чипсы: контрастные и неконтрастные, ghost, стили выбранного, размеры m / l / xl / 5xl, подпись, иконка и счётчик, круглые, кнопки «Добавление данных», опциональные свойства | [`components/chips`](components/chips/) | `nuC4KFMiS36uDWDUp9wKGl` · `20059:4296`, `20059:4457`, `18813:5910`; `rHabzni5OI5D4fxBLQdj2m` · `4608:8103` | 1.7.0 |
| Поля ввода: однострочное, многострочное, дата (период, календарь), время; метка слева / сверху / прыгающая, размеры m / l / xl, контрастный фон, обязательность, иконка и счётчик | [`components/input`](components/input/) | `nuC4KFMiS36uDWDUp9wKGl` · `15786:3347`, `15769:14088`, `15769:13000`, `15769:13857` | 1.9.0 |
| Плавающий тулбар: стили default / info / contrast / unaccented / success, кнопки-иконки, удаление, подтверждение, подпись со стрелкой, разделитель | [`components/toolbar`](components/toolbar/) | `xf4ot0TI7serEN9WyA5TVo` · `1592:91557` и код Saby PlatformToolbar (до 1.20.0 — `rHabzni5OI5D4fxBLQdj2m` · `854:7085`) | 1.4.0 |
| Виджет: рамка при наведении и выделении, кружки-плюсы на сторонах, слот для тулбара, родитель (уровень 2), пустое состояние | [`components/widget`](components/widget/) | `rHabzni5OI5D4fxBLQdj2m` · `131:17349` | 1.5.0 |
| Окно редактора свойств: шапка с названием, облачка, строки «метка + редактор», размер с меню величин и Min/Max, скругления, границы, тень и фон с раскрытием, выбор цвета, окно тени, чипсы и крестики; необязательный JS | [`components/property-editor`](components/property-editor/) | `rHabzni5OI5D4fxBLQdj2m` · `4625:846`, `4608:7879`, `4629:3533`, `4629:3606`, `4629:2697` | 1.12.0 |
| Редакторы PropertyGrid из прототипа STV: размер с меню величин и Min/Max, тень (окно цвета тени, готовые тени, окно «Тень»), отступы, скругления, фон с окном цвета, границы с типом линии; по сторонам и углам, отдельное окно цвета | [`components/pg-editors`](components/pg-editors/) | `lw5BTOhkhczQmdiTvlnhnG` · `23882:236259` (не сверено, перенесено из STV) | 1.14.0 |
| Мастер-список: «Список» и «Навигация», счётчики, кнопка-стрелка, переключатель, дерево до 3 уровней, заголовок группы | [`components/master-list`](components/master-list/) | `nuC4KFMiS36uDWDUp9wKGl` · `25581:1272`, `34211:1076`, `14187:114` | 1.8.0 |
| Окно текстового редактора: шапка, боковые панели, верхний тулбар, область документа; ввод и события команд | [`components/text-editor`](components/text-editor/) | из table-widget · `1265:76984` (ключ файла не указан, повторно не сверено) | 1.15.0 |
| Кнопка закрытия: крестик окна или панели, 5 видов, размеры s / m / l | [`components/close-button`](components/close-button/) | `nuC4KFMiS36uDWDUp9wKGl` · `close/closeButton` (из кода Saby, не сверено) | 1.17.0 |
| Кнопка главного действия с текстом | [`components/main-action-button`](components/main-action-button/) | [plus/text](https://www.figma.com/design/nuC4KFMiS36uDWDUp9wKGl/?node-id=33495-13868) | 1.23.0 |
| Кнопка главного действия без текста | [`components/main-action-button-icon`](components/main-action-button-icon/) | [plus/ellipse](https://www.figma.com/design/nuC4KFMiS36uDWDUp9wKGl/?node-id=4008-17821) | 1.23.0 |
| Кнопка сохранения, 3 стиля, размеры m / l / xl / 5xl | [`components/done-button`](components/done-button/) | [done/doneButton](https://www.figma.com/design/nuC4KFMiS36uDWDUp9wKGl/?node-id=4008-17755) | 1.23.0 |
| Кнопка-стрелка: круглая и вытянутая, стили подложки, 4 направления, размеры s / m / mt / xl / 5xl | [`components/arrow-button`](components/arrow-button/) | `nuC4KFMiS36uDWDUp9wKGl` · `arrow/arrowButton` (из кода Saby, не сверено) | 1.17.0 |
| Кнопка «Назад»: стрелка или стрелка в круге, заголовок экрана | [`components/back`](components/back/) | `nuC4KFMiS36uDWDUp9wKGl` · `other / backButtonArrow` (из кода Saby, не сверено) | 1.17.0 |
| Хлебные крошки: путь до папки, шапка проводника с кнопкой «Назад», сворачивание в «…» | [`components/breadcrumbs`](components/breadcrumbs/) | `nuC4KFMiS36uDWDUp9wKGl` (из кода Saby, не сверено) | 1.17.0 |
| Поле выбора: значение из списка со стрелкой в оформлении поля ввода, меню под полем | [`components/combobox`](components/combobox/) | `nuC4KFMiS36uDWDUp9wKGl` (из кода Saby, не сверено) | 1.17.0 |
| Меню, выбор и вложенные команды | [`components/menu`](components/menu/) | [Figma](https://www.figma.com/design/VN4mmF4SyNlVItzbIz5H2u?node-id=90267-61739) · [Пояснения](https://www.figma.com/design/VN4mmF4SyNlVItzbIz5H2u?node-id=90267-61792) · [Цвет при наведении](https://www.figma.com/design/VN4mmF4SyNlVItzbIz5H2u?node-id=90267-61598) · [Поиск](https://www.figma.com/design/VN4mmF4SyNlVItzbIz5H2u?node-id=90267-61180) · [Группы](https://www.figma.com/design/VN4mmF4SyNlVItzbIz5H2u?node-id=90267-61197) · [Действия](https://www.figma.com/design/VN4mmF4SyNlVItzbIz5H2u?node-id=90267-61223) · [Подвал](https://www.figma.com/design/VN4mmF4SyNlVItzbIz5H2u?node-id=90267-61666) · [Группы выбора](https://www.figma.com/design/VN4mmF4SyNlVItzbIz5H2u?node-id=90267-61933) · [Общий выбор](https://www.figma.com/design/VN4mmF4SyNlVItzbIz5H2u?node-id=90267-62010) · [Подменю](https://www.figma.com/design/VN4mmF4SyNlVItzbIz5H2u?node-id=90267-62056) · [Дерево](https://www.figma.com/design/VN4mmF4SyNlVItzbIz5H2u?node-id=90267-62294) · [Раскрытие](https://www.figma.com/design/VN4mmF4SyNlVItzbIz5H2u?node-id=90267-62445) | 1.22.0 |
| Переключатель: filled / outlined, размеры s / m / l, подпись слева или справа, только чтение | [`components/switch`](components/switch/) | `nuC4KFMiS36uDWDUp9wKGl` · `switch` `1450:6298` (из кода Saby, не сверено) | 1.17.0 |
| Тумблер: 2–4 варианта на общей подложке, подписи, иконки, счётчик, контрастная подложка, размеры xs … 5xl, вертикальный | [`components/tumbler`](components/tumbler/) | `nuC4KFMiS36uDWDUp9wKGl` · `tumblerHorizontal` (из кода Saby, не сверено) | 1.17.0 |
| Вкладки: стили primary / secondary / unaccented, иконки и счётчики, главная вкладка, выравнивание, линия снизу | [`components/tabs`](components/tabs/) | `nuC4KFMiS36uDWDUp9wKGl` · `tabs/horizontal` (из кода Saby, не сверено) | 1.17.0 |
| Аккордеон и сайдбар: разделы с иконками, подразделы, группы, свёрнутый вид, шапка с логотипом и кнопкой сворачивания | [`components/accordion`](components/accordion/) | «Аккордеон [30.07.26]» (из кода Saby, не сверено) | 1.17.0 |
| Шапка окна конструктора: чтение и редактирование, название, размеры экрана, история, масштаб, последняя редакция, «Изменить» / «Сохранить», крестик | [`components/builder-header`](components/builder-header/) | нет макета (перенесена из прототипа builder-file-standarts, не сверено) | 1.20.0 |
| Левый сайдбар конструктора «Страницы»: список страниц, переименование, меню «⋮», окно настройки страницы; вписан, по ховеру, закреплён | [`components/left-sidebar`](components/left-sidebar/) | `rHabzni5OI5D4fxBLQdj2m` · `5:28393` (перенесён из прототипа, не сверено) | 1.20.0 |
| Правый сайдбар конструктора: тулбар с пунктами, панели вкладок, шапка панели, строки полей и слоёв; вписан, по ховеру, закреплён | [`components/right-sidebar`](components/right-sidebar/) | `rHabzni5OI5D4fxBLQdj2m` · `5:28859` | 1.18.0 |
| Магазин виджетов: виджеты small / medium / big, разделы с превью, расширенный вид с деревом категорий; нужен `scroll-shadow` | [`components/shop`](components/shop/) | `rHabzni5OI5D4fxBLQdj2m` · `1517:69549` | 1.18.0 |
| Окно конструктора: шапка, левый сайдбар, холст, правый сайдбар — раскладка из компонентов кита | [`components/builder-window`](components/builder-window/) | нет макета (раскладка из EditorWindow saby-components, не сверено) | 1.21.0 |
| Тень прокрутки: полоса 8px сверху и снизу прокручиваемого блока; общая для всех компонентов с прокруткой | [`components/scroll-shadow`](components/scroll-shadow/) | `nuC4KFMiS36uDWDUp9wKGl` · `15499:1120`, `15499:1122` | 1.20.0 |

Связь компонентов Figma с классами кита — в [`figma-map.json`](figma-map.json): ключи component set и
соответствие их свойств классам. По ней инстанс из макета переводится в разметку кита.

## Как добавить компонент

Компонент попадает в кит, когда он нужен хотя бы во втором прототипе.

1. **Проверь макет.** Компонент в Figma — настоящий компонент с вариантами, без detached-копий. Состояния
   — варианты свойства `State` с одинаковыми значениями во всём ките: `Default`, `Hover`, `Active`,
   `Focus`, `Disabled`.
2. **Создай папку** `components/<имя>/` с файлами `<имя>.css` и, если нужно, `<имя>.js`.
3. **Пиши только на токенах.** Никаких hex и размеров числами там, где есть токен. Если нужного токена нет,
   сначала добавь его в `tokens.css` с именем из Figma.
4. **Добавь компонент в каталог** — во всех вариантах и состояниях.
5. **Допиши строку в таблицу «Состав»** и запись в `CHANGELOG.md`.
6. **Выпусти версию** (ниже).

### Правила именования

| Что | Правило | Пример |
|---|---|---|
| Папка и файлы | имя компонента латиницей, kebab-case | `components/pin/pin.css` |
| Классы | короткий префикс компонента, дальше BEM | `.pin`, `.pin__dot`, `.df-head__title` |
| Варианты | модификатор с именем свойства и значения из Figma | `.pin--type-click` |
| Состояния | класс `is-*` по значению `State` из Figma | `.is-hover`, `.is-disabled` |
| Токены | имя переменной из Figma в нижнем регистре, `/` и пробелы → `-` | `Border/unaccented_border-color` → `--border-unaccented_border-color` |
| JS | один глобальный объект на компонент, PascalCase | `DemoFrame.mount({...})` |

Состояния, которые браузер ставит сам (`:hover`, `:focus-visible`, `:disabled`), стилизуются и через
псевдокласс, и через класс `is-*`. Класс нужен каталогу и сценариям демо, чтобы показать состояние без мыши.

## Новая версия

Версии по [semver](https://semver.org/lang/ru/):

- **патч** `1.0.1` — исправления, вид и API не меняются;
- **минор** `1.1.0` — новый компонент, вариант или токен, старое работает как раньше;
- **мажор** `2.0.0` — что-то переименовано или удалено, прототипы при переходе могут разъехаться.

1. Закоммить изменения в `main` и допиши `CHANGELOG.md`.
2. Поставь тег и отправь его: `git tag 1.1.0 && git push origin 1.1.0`.
3. В прототипе поменяй версию во всех адресах кита.
