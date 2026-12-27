(() => {
  function expand(button, open) {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    if (!panel) return;
    button.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    if (open && panel.matches('.ui-menu')) {
      const branch = button.closest('.ui-menu__branch');
      if (!branch) return;
      panel.style.position = '';
      panel.style.insetInlineStart = '';
      const rect = panel.getBoundingClientRect();
      if (rect.right > document.documentElement.clientWidth) {
        if (branch.getBoundingClientRect().left >= rect.width) panel.style.insetInlineStart = '-' + rect.width + 'px';
        else panel.style.position = 'static';
      }
    }
  }

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !(event.target instanceof Element)) return;
    const branch = event.target.closest('.ui-menu__branch');
    const button = branch?.querySelector('[data-menu-expand][aria-expanded="true"]');
    if (button) {
      event.preventDefault();
      expand(button, false);
      button.focus();
    }
  });

  document.addEventListener('input', event => {
    const field = event.target;
    if (!(field instanceof Element) || !field.matches('[data-menu-search]')) return;
    const menu = field.closest('.ui-menu');
    if (!menu) return;
    const query = field.value.trim().toLocaleLowerCase();
    let count = 0;
    for (const row of menu.querySelectorAll('[data-menu-result]')) {
      row.hidden = !row.textContent.toLocaleLowerCase().includes(query);
      if (!row.hidden) count++;
    }
    for (const group of menu.querySelectorAll('[data-menu-group]')) {
      group.hidden = !group.querySelector('[data-menu-result]:not([hidden])');
    }
    const empty = menu.querySelector('[data-menu-empty]');
    if (empty) empty.hidden = count > 0;
  });

  document.addEventListener('change', event => {
    const field = event.target;
    if (!(field instanceof HTMLInputElement)) return;
    const tree = field.closest('[data-menu-tree]');
    if (tree && field.type === 'checkbox') {
      const root = tree.querySelector('[data-menu-parent]');
      const leaves = [...tree.querySelectorAll('input[type="checkbox"]:not([data-menu-parent])')];
      if (!root || !leaves.length) return;
      if (field === root) leaves.forEach(child => { child.checked = root.checked; });
      root.checked = leaves.every(child => child.checked);
      root.indeterminate = !root.checked && leaves.some(child => child.checked);
    }
    const mixed = field.closest('[data-menu-mixed]');
    if (mixed) {
      const all = mixed.querySelector('[data-menu-all]');
      const boxes = [...mixed.querySelectorAll('input[type="checkbox"]')];
      if (!all) return;
      if (field === all) boxes.forEach(box => { box.checked = false; });
      all.checked = !boxes.some(box => box.checked);
    }
  });

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || !(event.target instanceof Element)) return;

    const toggle = event.target.closest('[data-menu-expand]');
    for (const button of document.querySelectorAll('.ui-menu__branch > [data-menu-expand][aria-expanded="true"], .ui-menu__tree-toggle[aria-expanded="true"]')) {
      if (!button.closest('.ui-menu__branch').contains(event.target)) expand(button, false);
    }
    if (toggle) {
      expand(toggle, toggle.getAttribute('aria-expanded') !== 'true');
      return;
    }
    const pin = event.target.closest('[data-menu-pin]');
    if (pin) {
      pin.setAttribute('aria-pressed', String(pin.getAttribute('aria-pressed') !== 'true'));
      return;
    }
    if (event.target.closest('[data-menu-mixed] .ui-menu__radio')) return;
    const action = event.target.closest('button.ui-menu__item, [data-menu-action], .ui-menu__radio');
    const menu = action?.closest('.ui-menu[popover]');
    if (menu?.matches(':popover-open') && !action.matches(':disabled, [aria-disabled="true"]')) {
      menu.hidePopover();
    }
  });
})();
