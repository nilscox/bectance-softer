import { useMutation, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { produce } from 'immer';
import { useReducer } from 'react';
import { toast } from 'react-toastify';
import { clone, defined, hasId } from 'src/utils';
import { shoppingListApi, type ShoppingList } from './shopping-list.api';

export function useShoppingList(listId: string) {
  const queryClient = useQueryClient();

  const query = useSuspenseQuery(shoppingListApi.fetchList(listId));

  const [list, dispatch] = useReducer(produce(producer), clone(query.data));

  const onError = async (error: Error) => {
    toast.error(error.message);

    dispatch({
      type: 'listChanged',
      list: await queryClient.fetchQuery(shoppingListApi.fetchList(listId)),
    });
  };

  const updateListMutation = useMutation({
    ...shoppingListApi.updateList(listId),
    onMutate: ({ description }) => dispatch({ type: 'descriptionChanged', description }),
    onError,
  });

  const addItemMutation = useMutation({
    ...shoppingListApi.addItem(listId),
    onMutate: ({ itemId, label }) => dispatch({ type: 'itemAdded', itemId, label }),
    onError,
  });

  const removeItemMutation = useMutation({
    ...shoppingListApi.removeItem(listId),
    onMutate: ({ itemId }) => dispatch({ type: 'itemRemoved', itemId }),
    onError,
  });

  const updateItemLabelMutation = useMutation({
    ...shoppingListApi.updateItemLabel(listId),
    onMutate: ({ itemId, label }) => dispatch({ type: 'itemLabelUpdated', itemId, label }),
    onError,
  });

  const setItemCheckedMutation = useMutation({
    ...shoppingListApi.setItemChecked(listId),
    onMutate: ({ itemId, checked }) => dispatch({ type: 'itemChecked', itemId, checked }),
    onError,
  });

  return [
    list,
    {
      updateListMutation,
      addItemMutation,
      removeItemMutation,
      updateItemLabelMutation,
      setItemCheckedMutation,
    },
  ] as const;
}

type ShoppingListAction =
  | { type: 'listChanged'; list: ShoppingList }
  | { type: 'descriptionChanged'; description: string }
  | { type: 'itemAdded'; itemId: string; label: string }
  | { type: 'itemRemoved'; itemId: string }
  | { type: 'itemLabelUpdated'; itemId: string; label: string }
  | { type: 'itemChecked'; itemId: string; checked: boolean };

function producer(state: ShoppingList, action: ShoppingListAction): void {
  if (action.type === 'listChanged') {
    Object.assign(state, action.list);
  }

  if (action.type === 'descriptionChanged') {
    state.description = action.description;
  }

  if (action.type === 'itemAdded') {
    const existing = state.items.find(
      (item) => item.label.toLowerCase() === action.label.toLowerCase(),
    );

    if (existing) {
      return;
    }

    state.items.push({
      id: action.itemId,
      label: action.label,
      checked: false,
    });
  }

  if (action.type === 'itemRemoved') {
    const index = state.items.findIndex(hasId(action.itemId));

    if (index < 0) {
      return;
    }

    state.items.splice(index, 1);
  }

  if (action.type === 'itemLabelUpdated') {
    const item = defined(state.items.find(hasId(action.itemId)));

    item.label = action.label;
  }

  if (action.type === 'itemChecked') {
    const item = defined(state.items.find(hasId(action.itemId)));

    item.checked = action.checked;
  }
}
