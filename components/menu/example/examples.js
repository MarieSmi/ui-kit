// Static Figma examples. Each filter keeps the other sections independent.
(() => {
  const panel = (title, body) => `<div class="ui-menu" aria-label="${title}">${body}</div>`;
  const list = (rows, attrs = '') => `<ul class="ui-menu__list" ${attrs}>${rows}</ul>`;
  const leading = glyph => glyph ? `<span aria-hidden="true" class="ui-menu__leading">${glyph}</span>` : '';
  const item = (text, glyph = '') => `<li><button type="button" class="ui-menu__item ui-menu__choice">${leading(glyph)}${text}</button></li>`;
  const items = labels => labels.map(text => item(text)).join('');
  const checkbox = text => `<label class="checkbox checkbox--outlined ui-menu__item ui-menu__choice">
    <input type="checkbox" class="checkbox__input"><span class="checkbox__box" aria-hidden="true"></span>
    <span class="checkbox__caption">${text}</span></label>`;
  const boxes = labels => labels.map(text => '<li>' + checkbox(text) + '</li>').join('');
  const radio = (text, name, attrs = '') => `<li><label class="ui-menu__item ui-menu__choice">
    <input type="radio" class="ui-menu__radio" name="${name}" ${attrs}>
    <span class="ui-menu__radio-marker" aria-hidden="true"></span><span class="ui-menu__choice-text">${text}</span></label></li>`;
  const group = text => `<div class="ui-menu__group ui-menu__group--left">${text}</div>`;
  const combined = [
    ['Общий пункт и категории', panel('Документы', list(radio('Все документы', 'documents', 'checked data-menu-all') +
      boxes(['Отчетность', 'Реализация', 'Поступление']), 'data-menu-mixed'))],
    ['Независимые группы', panel('Перевозки', group('Вид сообщения') +
      list(radio('Городское', 'route', 'checked') + radio('Пригородное', 'route') + radio('Междугородное', 'route')) +
      group('Вид перевозки') + list(boxes(['Для собственных нужд', 'Коммерческие перевозки'])))]
  ];
  const choices = document.querySelector('[data-mode="many"]').parentElement;
  for (const [title, content] of combined) {
    choices.insertAdjacentHTML('beforeend', `<section class="example-variant" data-mode="combined" hidden><h3>${title}</h3>${content}</section>`);
  }

  bindFilter('choice-mode', renderChoiceMode);

  const sections = [
    ['Действия', [['На согласование', ''], ['Распечатать', ''], ['Пометить', '']]],
    ['Чат', [['Скопировать ссылку', ''], ['Переназначить', ''], ['Удалить чат', '']]]
  ];
  const search = `<label class="ui-menu__search"><span class="ui-menu__search-icon" aria-hidden="true"></span>
    <span class="rsb__search">
      <input class="rsb__search-input" type="search" placeholder="Найти" aria-label="Найти команду" data-menu-search>
    </span></label>`;
  const grouped = document.querySelector('#grouping .example-row');
  grouped.innerHTML = panel('Поиск по командам', search + sections.map(([title, rows]) =>
    '<section data-menu-group>' + group(title) + list(rows.map(([label, glyph]) =>
      item(label, glyph).replace('<li>', '<li data-menu-result>')).join('')) + '</section>').join('') +
    '<div class="ui-menu__header" role="status" data-menu-empty hidden>Ничего не найдено</div>');
  bindFilter('grouping-type', position => {
    for (const heading of grouped.querySelectorAll('.ui-menu__group')) heading.className = 'ui-menu__group ui-menu__group--' + position;
    for (const icon of grouped.querySelectorAll('.ui-menu__leading')) icon.hidden = position !== 'icons';
  });

  const toggle = (text, id, glyph = '') => `<button type="button" class="ui-menu__item ui-menu__choice" data-menu-expand
    aria-controls="${id}" aria-expanded="false">${leading(glyph)}${text}</button>`;
  const cascade = (label, glyph, id, rows) => `<li class="ui-menu__branch">${toggle(label, id, glyph)}
    <div class="ui-menu" id="${id}" hidden>${list(items(rows))}</div></li>`;
  const inline = (label, id, rows) => '<li>' + toggle(label, id) + list(rows, 'id="' + id + '" hidden') + '</li>';
  const hierarchy = {
    cascade: list(cascade('Событие', '', 'event-list', ['Встреча', 'Звонок']) +
      cascade('Совещание', '', 'meeting-list', ['В офисе', 'Онлайн']) +
      item('Обед', '') + item('На выезде', '') + item('Отпуск', '')),
    inline: list(inline('Расположение', 'cities', inline('Санкт-Петербург', 'districts', items(['Центральный', 'Приморский'])) +
      item('Ярославль')) + inline('Поддержка', 'support',
        inline('Устройства', 'devices', item('Компьютеры')) +
        inline('Приложения', 'apps', item('Установка'))) +
      inline('SabyGet', 'saby',
        inline('Чаты', 'chats', item('Общие вопросы')) +
        inline('Чаты специализированные', 'special-chats', item('Помощь с документами'))) + item('Чат')),
    tree: list(boxes(['Аналитические сервисы']) + `<li class="ui-menu__branch" data-menu-tree><div class="ui-menu__tree-row">
      ${checkbox('Отчетность').replace('type="checkbox"', 'type="checkbox" data-menu-parent')}
      <button type="button" class="ui-menu__tree-toggle" data-menu-expand aria-label="Разделы отчетности" aria-expanded="false" aria-controls="reports"></button>
      </div><div class="ui-menu" id="reports" hidden>${list(boxes(['ЭО новые клиенты', 'ЭО продление', 'Гостиницы - МВД']))}</div></li>` +
      boxes(['Коммуникации/корпорат. сеть', 'Телефония/CRM', 'Saby Get', 'Прочие продажи']))
  };
  bindFilter('hierarchy-type', mode => {
    document.querySelector('#hierarchy .example-row').innerHTML = panel('Вложенные пункты', hierarchy[mode]);
  });

  bindFilter('footer-type', mode => {
    const extra = document.querySelector('#extra-items');
    const menu = extra.closest('.ui-menu');
    const more = menu.querySelector('.ui-menu__more');
    extra.hidden = true;
    menu.querySelector('.ui-menu__footer').hidden = mode !== 'link';
    more.hidden = mode === 'link';
    more.classList.toggle('ui-menu__more--dots', mode === 'dots');
    more.querySelector('button').setAttribute('aria-expanded', 'false');
  });
})();
