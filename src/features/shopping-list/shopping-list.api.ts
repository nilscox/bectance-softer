import { mutationOptions, queryOptions } from '@tanstack/react-query';
import { clone, hasId, wait } from '../../utils';

export type ShoppingList = {
  description: string;
  items: ShoppingListItem[];
};

export type ShoppingListItem = {
  id: string;
  label: string;
  checked: boolean;
};

const lists = new Map<string, ShoppingList>([
  [
    'next',
    {
      description: ['Salade', 'Wellington végétarien', 'Quenelles aux olives', 'Soupe'].join('\n'),
      items: [
        { id: '1', label: 'Sauce tomate', checked: false },
        { id: '2', label: 'Olives', checked: false },
        { id: '3', label: 'Champignons', checked: false },
        { id: '4', label: 'Oignons', checked: false },
        { id: '5', label: 'Châtaignes', checked: false },
        { id: '6', label: 'Noix', checked: false },
        { id: '7', label: 'Haricots verts', checked: false },
        { id: '8', label: 'Betteraves', checked: false },
      ],
    },
  ],
]);

function fetchList(listId: string) {
  return queryOptions({
    queryKey: ['shoppingList', listId],
    async queryFn() {
      await wait(1500);

      return clone(findList(listId));
    },
  });
}

function updateList(listId: string) {
  return mutationOptions({
    async mutationFn({ description }: { description: string }) {
      await before();

      const list = findList(listId);

      list.description = description;
    },
  });
}

function addItem(listId: string) {
  return mutationOptions({
    async mutationFn({ itemId, label }: { itemId: string; label: string }) {
      await before();

      const list = findList(listId);

      if (list.items.find(hasId(itemId))) {
        throw new Error(`List ${listId} already have an item with id ${itemId}`);
      }

      list.items.push({
        id: itemId,
        label,
        checked: false,
      });
    },
  });
}

function removeItem(listId: string) {
  return mutationOptions({
    async mutationFn({ itemId }: { itemId: string }) {
      await before();

      const list = findList(listId);
      const item = findListItem(listId, itemId);

      list.items.splice(list.items.indexOf(item), 1);
    },
  });
}

function updateItemLabel(listId: string) {
  return mutationOptions({
    async mutationFn({ itemId, label }: { itemId: string; label: string }) {
      await before();

      const item = findListItem(listId, itemId);

      item.label = label;
    },
  });
}

function setItemChecked(listId: string) {
  return mutationOptions({
    async mutationFn({ itemId, checked }: { itemId: string; checked: boolean }) {
      await before();

      const item = findListItem(listId, itemId);

      item.checked = checked;
    },
  });
}

export const shoppingListApi = {
  fetchList,
  updateList,
  addItem,
  removeItem,
  updateItemLabel,
  setItemChecked,
};

function findList(listId: string) {
  const list = lists.get(listId);

  if (!list) {
    throw new Error(`Cannot find list ${listId}`);
  }

  return list;
}

function findListItem(listId: string, itemId: string) {
  const list = findList(listId);
  const item = list.items.find(hasId(itemId));

  if (!item) {
    throw new Error(`Cannot find list item ${itemId}`);
  }

  return item;
}

declare global {
  var error: Error | undefined;
}

async function before() {
  await wait(500);

  if (globalThis.error) {
    throw globalThis.error;
  }
}
