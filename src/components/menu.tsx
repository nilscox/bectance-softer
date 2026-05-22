import {
  autoUpdate,
  FloatingPortal,
  offset,
  useClick,
  useDismiss,
  useFloating,
  useFocus,
  useInteractions,
} from '@floating-ui/react';
import React, { useState } from 'react';
import type { Extend, SVGComponent } from '../utils';

export function useMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const { context, refs, floatingStyles } = useFloating({
    open: isOpen,
    onOpenChange: setIsOpen,
    whileElementsMounted: autoUpdate,
    placement: 'bottom-end',
    middleware: [offset(8)],
  });

  const { getReferenceProps, getFloatingProps } = useInteractions([
    useClick(context),
    useFocus(context),
    useDismiss(context),
  ]);

  return {
    context,
    refs,
    floatingStyles,
    getReferenceProps,
    getFloatingProps,
  };
}

export function MenuButton({
  menu,
  ...props
}: Extend<React.ComponentProps<'button'>, { menu: ReturnType<typeof useMenu> }>) {
  return (
    <button
      ref={menu.refs.setReference}
      type="button"
      data-open={menu.context.open ? true : undefined}
      {...menu.getReferenceProps(props)}
    />
  );
}

export function Menu({
  menu,
  children,
}: {
  menu: ReturnType<typeof useMenu>;
  children: React.ReactNode;
}) {
  if (!menu.context.open) {
    return null;
  }

  return (
    <FloatingPortal root={document.getElementById('root')}>
      <div
        ref={menu.refs.setFloating}
        style={menu.floatingStyles}
        className="p-2 bg-white shadow-md rounded-md border border-gray-200"
        {...menu.getFloatingProps()}
      >
        {children}
      </div>
    </FloatingPortal>
  );
}

export function ButtonMenuItem({
  Icon,
  children,
  ...props
}: Extend<
  React.ComponentProps<'button'>,
  {
    Icon?: SVGComponent;
    children: React.ReactNode;
  }
>) {
  return (
    <button
      type="button"
      className="row gap-2 items-center font-medium px-2 py-1 w-full hover:bg-gray-100 rounded-sm cursor-pointer"
      {...props}
    >
      {Icon && <Icon className="size-4" />}
      {children}
    </button>
  );
}
