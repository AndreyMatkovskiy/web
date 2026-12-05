function createItem(name, items = []) {
  return {
    name: name,
    hasChildren: items.length > 0,
    items: items
  };
}

const data = createItem('Каталог товаров', [
  createItem('Мойки', [
    createItem('Ulgran', [
      createItem('Smth'),
      createItem('Smth')
    ]),
    createItem('Vigro Mramor'),
    createItem('Handmade', [
      createItem('Smth'),
      createItem('Smth')
    ]),
    createItem('Vigro Glass')
  ]),
  createItem('Фильтры', [
    createItem('Ulgran', [
      createItem('Smth'),
      createItem('Smth')
    ]),
    createItem('Vigro Mramor')
  ])
]);

function ListItems(element, data) {
  this.element = element;
  this.data = data;

  this.renderChildren = function (item) {
    return `
      <div class="list-item">
        <div class="list-item__inner list-item__leaf">
          <img class="list-item__folder" src="img/folder.png" alt="">
          <span>${item.name}</span>
        </div>
      </div>
    `;
  };

  this.renderParent = function (item) {
    let childrenHtml = '';

    for (const child of item.items) {
      if (child.hasChildren) {
        childrenHtml += this.renderParent(child);
      }
      else {
        childrenHtml += this.renderChildren(child);
      }
    }

    return `
      <div class="list-item list-item_open" data-parent>
        <button class="list-item__inner" type="button"
                data-open aria-expanded="true">
          <img class="list-item__arrow" src="img/chevron-down.png" alt="">
          <img class="list-item__folder" src="img/folder.png" alt="">
          <span>${item.name}</span>
        </button>
        <div class="list-item__items">${childrenHtml}</div>
      </div>
    `;
  };

  this.render = function () {
    this.element.innerHTML = this.renderParent(this.data);
  };

  this.init = function () {
    this.element.addEventListener('click', function (event) {
      const button = event.target.closest('[data-open]');
      if (!button)
        return;

      const parent = button.closest('[data-parent]');
      const isOpen = parent.classList.toggle('list-item_open');
      button.setAttribute('aria-expanded', String(isOpen));
    });
  };
}

const catalog = new ListItems(document.getElementById('list-items'), data);
catalog.render();
catalog.init();