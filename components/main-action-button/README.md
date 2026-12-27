# Кнопка главного действия с текстом

Подключите `tokens.css`, `fonts/fonts.css`, `components/button/button.css`, затем `components/main-action-button/main-action-button.css`.

```html
<button type="button" class="btn btn--size-m btn--same-outlined btn--style-brand main-action-button main-action-button--main"><span class="btn__icon" aria-hidden="true"></span>Объект</button>
<button type="button" class="btn btn--size-m btn--same-outlined btn--style-brand main-action-button main-action-button--extra"><span class="btn__icon" aria-hidden="true"></span>Объект</button>
```

Замените «Объект» подписью действия. Плюс и текст образуют одну кнопку.
Для недоступной кнопки используйте `disabled`. Для демонстрации состояний есть классы `.is-hover`, `.is-active`, `.is-readonly`.
