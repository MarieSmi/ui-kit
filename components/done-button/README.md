# Кнопка сохранения

[done/doneButton в Figma](https://www.figma.com/design/nuC4KFMiS36uDWDUp9wKGl/?node-id=4008-17755)

Подключите по порядку `tokens.css`, `fonts/fonts.css`, `components/button/button.css` и `components/done-button/done-button.css`.

```html
<button type="button" class="btn btn--icon btn--filled btn--style-success done-button" aria-label="Сохранить">
  <span class="btn__icon" aria-hidden="true"></span>
</button>
```

Выберите одну пару классов оформления.

| style | Классы |
| --- | --- |
| success (пример выше) | `btn--filled btn--style-success` |
| unaccented | `btn--outlined btn--style-success` |
| pale | `btn--filled btn--style-pale` |

Размер задаёт класс `btn--size-m` (24), `btn--size-l` (28), `btn--size-xl` (32, по умолчанию) или `btn--size-5xl` (48).
Галочку добавляет CSS. Наведение и нажатие наследуются от [базовой кнопки](../button/).
Для отправки формы используйте `type="submit"`.
