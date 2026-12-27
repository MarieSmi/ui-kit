# Кнопка главного действия без текста

Подключите `tokens.css`, `fonts/fonts.css`, `components/button/button.css`, затем `components/main-action-button-icon/main-action-button-icon.css`.

```html
<button type="button" class="btn btn--icon main-action-button-icon main-action-button-icon--brand" aria-label="Добавить"><span class="btn__icon" aria-hidden="true"></span></button>
<button type="button" class="btn btn--icon main-action-button-icon main-action-button-icon--default" aria-label="Добавить"><span class="btn__icon" aria-hidden="true"></span></button>
<button type="button" class="btn btn--icon main-action-button-icon main-action-button-icon--pale" aria-label="Добавить"><span class="btn__icon" aria-hidden="true"></span></button>
```

Укажите действие в aria-label.
Для недоступной кнопки используйте `disabled`. Для демонстрации состояний есть классы `.is-hover`, `.is-active`, `.is-readonly`.
