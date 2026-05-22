import { Field } from '@ark-ui/react/field';
import { useForm, useStore } from '@tanstack/react-form';
import { Edit2, Ellipsis, LoaderCircle, Trash2 } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import { Checkbox } from '../../components/checkbox';
import { ButtonMenuItem, Menu, MenuButton, useMenu } from '../../components/menu';
import { Textarea } from '../../components/textarea';
import { type ShoppingListItem } from './shopping-list.api';
import { useShoppingList } from './shopping-list.state';

export function ShoppingList({ listId }: { listId: string }) {
  const [
    list,
    {
      updateListMutation,
      addItemMutation,
      removeItemMutation,
      updateItemLabelMutation,
      setItemCheckedMutation,
    },
  ] = useShoppingList(listId);

  const elements = useRef(new Map<string, HTMLElement | null>());

  const highlightItem = useCallback((itemId: string) => {
    const element = elements.current.get(itemId);

    if (element) {
      element.scrollIntoView();
      element.setAttribute('data-highlight', 'true');
      setTimeout(() => element.removeAttribute('data-highlight'), 500);
    }
  }, []);

  return (
    <>
      <section className="my-4">
        <Textarea
          label="Description"
          value={list.description}
          onChange={(event) => updateListMutation.mutate({ description: event.target.value })}
          rows={4}
        />
      </section>

      <section className="my-4">
        {list.items.map((item) => (
          <ListItem
            key={item.id}
            ref={(element) => {
              elements.current.set(item.id, element);
              return () => void elements.current.delete(item.id);
            }}
            items={list.items}
            item={item}
            highlightItem={highlightItem}
            onUpdateLabel={async (label) => {
              updateItemLabelMutation.mutateAsync({ itemId: item.id, label });
            }}
            onCheck={(checked) => setItemCheckedMutation.mutate({ itemId: item.id, checked })}
            onRemove={() => removeItemMutation.mutate({ itemId: item.id })}
          />
        ))}

        <ItemForm
          items={list.items}
          placeholder="Ajouter un produit"
          highlightItem={highlightItem}
          onSubmit={async (label) => {
            addItemMutation.mutateAsync({ itemId: String(list.items.length + 1), label });
          }}
        />
      </section>
    </>
  );
}

function ListItem({
  ref,
  items,
  item,
  highlightItem,
  onUpdateLabel,
  onCheck,
  onRemove,
}: {
  ref: React.Ref<HTMLDivElement>;
  items: ShoppingListItem[];
  item: ShoppingListItem;
  highlightItem: (itemId: string) => void;
  onUpdateLabel: (label: string) => Promise<void>;
  onCheck: (checked: boolean) => void;
  onRemove: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const menu = useMenu();

  if (editing) {
    return (
      <ItemForm
        items={items}
        highlightItem={highlightItem}
        onSubmit={(label) => onUpdateLabel(label).then(() => setEditing(false))}
        defaultValue={item.label}
      />
    );
  }

  return (
    <div
      ref={ref}
      className="group max-w-96 hover:bg-gray-100 row gap-2 items-center data-highlight:bg-amber-400/25 rounded-md data-highlight:transition-none transition-colors px-2"
    >
      <Checkbox
        checked={item.checked}
        onChange={(event) => onCheck(event.target.checked)}
        label={item.label}
        classes={{ root: 'py-1 w-full', label: 'flex-1 text-lg', control: 'size-5' }}
      />

      <MenuButton
        menu={menu}
        className="cursor-pointer opacity-0 group-hover:opacity-100 data-open:opacity-100 transition-opacity p-1 focus:opacity-100"
      >
        <Ellipsis className="size-4" />
      </MenuButton>

      <Menu menu={menu}>
        <ButtonMenuItem
          Icon={Edit2}
          onClick={() => {
            menu.context.onOpenChange(false);
            setEditing(true);
          }}
        >
          Modifier
        </ButtonMenuItem>
        <ButtonMenuItem Icon={Trash2} onClick={onRemove}>
          Supprimer
        </ButtonMenuItem>
      </Menu>
    </div>
  );
}

function ItemForm({
  items,
  highlightItem,
  onSubmit,
  placeholder,
  defaultValue = '',
}: {
  items: ShoppingListItem[];
  highlightItem: (itemId: string) => void;
  onSubmit: (label: string) => Promise<void>;
  placeholder?: string;
  defaultValue?: string;
}) {
  const form = useForm({
    defaultValues: {
      label: defaultValue,
    },
    async onSubmit({ value }) {
      if (value.label === '') {
        return;
      }

      const existing = items.find((item) => item.label.toLowerCase() === value.label.toLowerCase());

      if (existing) {
        highlightItem(existing.id);
        return;
      }

      await onSubmit(value.label);
      form.resetField('label');
    },
  });

  const isSubmitting = useStore(form.store, (state) => state.isSubmitting);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
    >
      <form.Field name="label">
        {(field) => (
          <div className="row gap-1.5 items-center px-2 py-1">
            <Checkbox disabled classes={{ root: 'invisible', control: 'size-5' }} />

            <Field.Root>
              <Field.Input
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                placeholder={placeholder}
                autoFocus
                autoComplete="off"
                className="text-lg outline-none"
              />
              <Field.ErrorText>{field.state.meta.errors[0]}</Field.ErrorText>
            </Field.Root>

            {isSubmitting && (
              <div>
                <LoaderCircle className="animate-spin size-4" />
              </div>
            )}
          </div>
        )}
      </form.Field>
    </form>
  );
}
