import type { SofterStore } from '@softer-components/redux-adapter';
import { createLink, createRootRouteWithContext, Outlet } from '@tanstack/react-router';
import { CookingPot, List, Settings, ShoppingCart } from 'lucide-react';
import type { SVGProps } from 'react';

export const Route = createRootRouteWithContext<{
  store: SofterStore;
}>()({
  component: Layout,
});

function Layout() {
  return (
    <div className="max-w-4xl mx-auto px-4">
      <Header />
      <Navigation />
      <Main />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="py-12">
      <h1 className="text-4xl">Bectance</h1>
    </header>
  );
}

function Main() {
  return (
    <main className="py-4">
      <Outlet />
    </main>
  );
}

function Footer() {
  return (
    <footer className="border-t pt-2 text-center text-gray-400 text-sm">That's a footer</footer>
  );
}

function Navigation() {
  return (
    <nav className="row justify-start gap-4 items-center max-w-full overflow-x-auto">
      <NavLink to="/" Icon={ShoppingCart}>
        Courses
      </NavLink>

      <NavLink to="/shopping" Icon={List}>
        Historique
      </NavLink>

      <NavLink to="/recipes" Icon={CookingPot}>
        Recettes
      </NavLink>

      <NavLink to="/settings" Icon={Settings}>
        Paramètres
      </NavLink>
    </nav>
  );
}

type SVGComponent = React.ComponentType<SVGProps<SVGSVGElement>>;

const NavLink = createLink(
  ({ Icon, children, ...props }: { Icon: SVGComponent } & React.ComponentProps<'a'>) => (
    <a
      {...props}
      className="row gap-2 items-center bg-gray-100 rounded-md px-2 py-1 font-medium data-[status=active]:text-gray-900 text-gray-500 transition-colors -outline-offset-1"
    >
      <Icon className="size-5" /> {children}
    </a>
  ),
);
