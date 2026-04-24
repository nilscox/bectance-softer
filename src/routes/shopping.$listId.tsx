import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/shopping/$listId')({
  component: RouteComponent,
});

function RouteComponent() {
  const { listId } = Route.useParams();

  return <div>Shopping list {listId}</div>;
}
