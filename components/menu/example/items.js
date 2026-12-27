// Each row pairs the resting and hover nodes from _menu/Bricks/itemMenu/default.
const variants = [
  ["default",true,"none",false,["90267:61224","Поручение"],["90267:61409","Поручение"]],
  ["default",true,"left",false,["90267:61228","Поручение"],["90267:61413","Поручение"]],
  ["default",true,"right",false,["90267:61232","Поручение"],["90267:61417","Поручение"]],
  ["extra command",true,"none",false,["90267:61236","Поручение"],["90267:61421","Поручение"]],
  ["extra command2",true,"none",false,["90269:53783","ПоручениеКнопка"],["90269:53793","ПоручениеКнопка"]],
  ["extra command",true,"left",false,["90267:61241","Поручение"],["90267:61426","Поручение"]],
  ["extra command2",true,"left",false,["90269:53788","ПоручениеКнопка"],["90269:53798","ПоручениеКнопка"]],
  ["actions",true,"none",false,["90267:61246","Поручение"],["90267:61431","Поручение"]],
  ["actions",true,"left",false,["90267:61250","Поручение"],["90267:61436","Поручение"]],
  ["pin",true,"none",false,["90267:61254","Поручение"],["90267:61441","Поручение"]],
  ["pin",false,"none",false,["90267:61258","Поручение"],["90267:61446","Поручение"]],
  ["radio",true,"none",false,["90267:61262","Поручение"],["90267:61451","Поручение"]],
  ["radio",true,"left",false,["90267:61267","Поручение"],["90267:61456","Поручение"]],
  ["radio",true,"right",false,["90267:61272","Поручение"],["90267:61461","Поручение"]],
  ["checkbox",true,"none",false,["90267:61277","Поручение"],["90267:61466","Поручение"]],
  ["checkbox",true,"left",false,["90267:61282","Поручение"],["90267:61471","Поручение"]],
  ["checkbox",true,"right",false,["90267:61287","Поручение"],["90267:61476","Поручение"]],
  ["radio",false,"none",false,["90267:61292","Поручение"],["90267:61481","Поручение"]],
  ["radio",false,"left",false,["90267:61297","Поручение"],["90267:61486","Поручение"]],
  ["radio",false,"right",false,["90267:61302","Поручение"],["90267:61491","Поручение"]],
  ["checkbox",false,"none",false,["90267:61307","Поручение"],["90267:61496","Поручение"]],
  ["checkbox",false,"left",false,["90267:61312","Поручение"],["90267:61501","Поручение"]],
  ["checkbox",false,"right",false,["90267:61317","Поручение"],["90267:61506","Поручение"]],
  ["default",true,"none",true,["90267:61322","Поручение"],["90267:61511","Поручение"]],
  ["default",true,"left",true,["90267:61327","Поручение"],["90267:61516","Поручение"]],
  ["default",true,"right",true,["90267:61332","Поручение"],["90267:61521","Поручение"]],
  ["radio",true,"none",true,["90267:61337","Поручение"],["90267:61526","Поручение"]],
  ["radio",true,"left",true,["90267:61343","Поручение"],["90267:61532","Поручение"]],
  ["radio",true,"right",true,["90267:61349","Поручение"],["90267:61538","Поручение"]],
  ["checkbox",true,"none",true,["90267:61355","Поручение"],["90267:61544","Поручение"]],
  ["checkbox",true,"left",true,["90267:61361","Поручение"],["90267:61550","Поручение"]],
  ["checkbox",true,"right",true,["90267:61367","Поручение"],["90267:61556","Поручение"]],
  ["radio",false,"none",true,["90267:61373","Поручение"],["90267:61562","Поручение"]],
  ["radio",false,"left",true,["90267:61379","Поручение"],["90267:61568","Поручение"]],
  ["radio",false,"right",true,["90267:61385","Поручение"],["90267:61574","Поручение"]],
  ["checkbox",false,"none",true,["90267:61391","Поручение"],["90267:61580","Поручение"]],
  ["checkbox",false,"left",true,["90267:61397","Поручение"],["90267:61586","Поручение"]],
  ["checkbox",false,"right",true,["90267:61403","Поручение"],["90267:61592","Поручение"]]
];

const groupNames = {
  'extra command': 'Дополнительные команды',
  'extra command2': 'Дополнительные команды',
  actions: 'Команды при наведении',
  pin: 'Закрепление'
};
const positionNames = { none: 'Без иконки', left: 'Иконка слева', right: 'Иконка справа' };

function icon(glyph) {
  return '<span class="ui-menu__choice-icon" aria-hidden="true">' + glyph + '</span>';
}

function command(glyph, name, style = 'secondary') {
  return '<button type="button" class="btn btn--link btn--style-' + style + ' btn--size-m btn--icon ui-menu__icon-command" aria-label="' + name + '">' +
    '<span class="btn__icon" aria-hidden="true">' + glyph + '</span></button>';
}

function preview(type, selected, position, hierarchy, state, hover) {
  const [node, text] = state;
  const choice = type === 'checkbox' || type === 'radio';
  const marker = type === 'checkbox'
    ? '<span class="checkbox__box" aria-hidden="true"></span>'
    : '<span class="ui-menu__radio-marker" aria-hidden="true"></span>';
  const classes = ['ui-menu__item', 'ui-menu__choice'];
  if (type === 'checkbox') classes.push('checkbox', 'checkbox--outlined');
  if (hover) classes.push('is-hover');
  const glyph = icon('\ue6a4');
  const label = '<span class="ui-menu__choice-text">Поручение</span>';
  const name = type === 'radio' ? ' name="' + [type, position, hierarchy, hover].join('-') + '"' : '';
  const input = choice ? '<input class="' + (type === 'checkbox' ? 'checkbox__input' : 'ui-menu__radio') + '" type="' + type + '"' + name + (selected ? ' checked' : '') + '>' : '';
  const main = input + (choice && position !== 'left' ? marker : '') + (position === 'left' ? glyph : '') + label +
    (position === 'right' ? glyph : '') + (choice && position === 'left' ? marker : '');
  const attrs = ' class="' + classes.join(' ') + '" data-figma-node="' + node + '"';
  const arrow = hierarchy ? '<span class="ui-menu__trailing">' + icon('\ue9ab') + '</span>' : '';
  if (choice) return '<td><label' + attrs + '>' + main + arrow + '</label></td>';
  if (type === 'pin') {
    return '<td><button type="button"' + attrs + ' data-menu-pin aria-label="Закрепить поручение" aria-pressed="' + selected + '">' + main +
      '<span class="ui-menu__trailing ui-menu__hover-command">' + icon('\uea09') + icon('\ue97c') + '</span></button></td>';
  }
  let commands = '';
  if (type === 'actions') commands = command('\ue660', 'Изменить') + command('\ue65c', 'Удалить', 'danger');
  if (type === 'extra command') commands = command('\ue67d', 'Дополнительная команда');
  if (type === 'extra command2' && text.includes('Кнопка')) {
    commands = '<button type="button" class="btn btn--link btn--style-link btn--size-m">Кнопка</button>';
  }
  if (!commands) return '<td><button type="button"' + attrs + '>' + main + arrow + '</button></td>';
  const hide = type === 'actions' ? ' ui-menu__hover-command' : '';
  return '<td><div' + attrs + ' data-menu-commands><button type="button" class="ui-menu__main" data-menu-action>' + main + '</button>' +
    '<span class="ui-menu__trailing' + hide + '">' + commands + '</span></div></td>';
}

const groups = new Map([['Без стрелки', ''], ['Со стрелкой', '']]);
const choices = new Map();
for (const [type, selected, position, hierarchy, resting, hovered] of variants) {
  const name = groupNames[type];
  const label = [positionNames[position]];
  if (type === 'checkbox' || type === 'radio') label.push(selected ? 'выбран' : 'не выбран');
  if (type === 'pin') label.push(selected ? 'закреплён' : 'не закреплён');
  if (type === 'extra command' || type === 'extra command2') label.push(type === 'extra command' ? 'иконка команды' : 'кнопка команды');
  const body = '<tr><th scope="row">' + label.join(', ') + '</th>' +
    preview(type, selected, position, hierarchy, resting, false) + preview(type, selected, position, hierarchy, hovered, true) + '</tr>';
  if (name) {
    groups.set(name, (groups.get(name) ?? '') + body);
  } else {
    const key = type + '-' + hierarchy;
    choices.set(key, (choices.get(key) ?? '') + body);
  }
}

const showcase = document.querySelector('#item-showcase');
const actions = document.querySelector('#item-actions');

for (const [name, body] of groups) {
  const target = body ? actions : showcase;
  target.insertAdjacentHTML('beforeend', '<section class="item-matrix"><h3>' + name + '</h3>' +
    '<div class="item-matrix-scroll"><table><thead><tr><th scope="col">Вариант</th><th scope="col">Покой</th><th scope="col">Наведение</th></tr></thead>' +
    (body ? '<tbody>' + body + '</tbody>' : '<tbody data-arrow="' + (name === 'Со стрелкой') + '"></tbody>') +
    '</table></div></section>');
}

function bindFilter(id, render) {
  const control = document.getElementById(id);
  const update = () => render(control.querySelector(':checked').value);
  control.addEventListener('change', update);
  update();
}

const styles = ['secondary', 'primary', 'success', 'danger', 'warning', 'info'];
bindFilter('style-mode', mode => {
  const action = '<button type="button" class="btn btn--link btn--size-m ui-menu__action" data-menu-action>Кнопка</button>';
  document.querySelector('#menu-styles tbody').innerHTML = styles.map(style => {
    const cells = ['', ' is-hover'].map(state => {
      const classes = 'ui-menu__item ui-menu__item--' + style + state;
      if (mode === 'plain') return '<td><button type="button" class="' + classes + '">Поручение</button></td>';
      return '<td><div class="' + classes + ' ui-menu__item--buttons">' +
        '<button type="button" class="ui-menu__command" data-menu-action>Поручение</button>' +
        action.repeat(style === 'secondary' ? 2 : 1) + '</div></td>';
    });
    return '<tr><th scope="row">' + style + '</th>' + cells.join('') + '</tr>';
  }).join('');
});

bindFilter('item-type', type => {
  for (const body of showcase.querySelectorAll('tbody[data-arrow]')) {
    body.innerHTML = choices.get(type + '-' + body.dataset.arrow);
  }
});

bindFilter('action-type', type => {
  const title = groupNames[type === 'extra' ? 'extra command' : type];
  for (const section of actions.querySelectorAll('.item-matrix')) {
    section.hidden = section.querySelector('h3').textContent !== title;
  }
});

function renderChoiceMode(mode) {
  for (const section of document.querySelectorAll('[data-mode]')) {
    section.hidden = section.dataset.mode !== mode;
  }
}

// Glyphs from _menu/item (90267:61673).
const commandIcons = {
  'Задача': '\ue739', 'Документ': '\ue919', 'Скопировать ссылку': '\ue6a7',
  'Распечатать': '\ue633', 'Пометить': '\uea18', 'Таблица Excel': '\ue737', 'Презентация PowerPoint': '\ue733'
};
const commands = [...document.querySelectorAll('#command-examples button.ui-menu__item')].map(button => ({
  button, label: button.textContent, glyph: commandIcons[button.textContent]
}));
bindFilter('command-icons', position => {
  document.querySelector('#comment-example').hidden = position !== 'comments';
  document.querySelector('#command-examples').hidden = position === 'comments';
  if (position === 'comments') return;
  for (const { button, label, glyph } of commands) {
    const caption = document.createElement('span');
    caption.className = 'ui-menu__choice-text';
    caption.textContent = label;
    button.replaceChildren(caption);
    button.classList.toggle('ui-menu__choice', position !== 'none' && Boolean(glyph));
    if (position !== 'none' && glyph) {
      button.insertAdjacentHTML(position === 'left' ? 'afterbegin' : 'beforeend', icon(glyph));
    }
  }
});
