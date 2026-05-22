import { createFileRoute } from '@tanstack/react-router';
import { ShoppingList, shoppingListApi } from '../features/shopping-list';

export const Route = createFileRoute('/')({
  component: Index,
  pendingComponent: () => <Skeleton />,
  async loader({ context: { queryClient } }) {
    await queryClient.ensureQueryData(shoppingListApi.fetchList('next'));
  },
});

function Skeleton() {
  return (
    <>
      <section className="my-4">
        <div className="bg-gray-100 rounded-md animate-pulse min-h-32" />
      </section>

      <div className="my-4 col gap-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="bg-gray-100 max-w-96 h-8 rounded-md animate-pulse" />
        ))}
      </div>
    </>
  );
}

function Index() {
  return (
    <>
      <ShoppingList listId="next" />
    </>
  );
}
