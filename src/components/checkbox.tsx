import { Checkbox as ArkCheckbox } from '@ark-ui/react/checkbox';
import clsx from 'clsx';
import { CheckIcon } from 'lucide-react';
import type { ComponentProps } from 'react';
import type { Classes, Extend } from '../utils';

export function Checkbox({
  label,
  checked,
  classes,
  ...props
}: Extend<
  ComponentProps<'input'>,
  {
    label?: React.ReactNode;
    classes?: Classes<'root' | 'label' | 'control'>;
  }
>) {
  return (
    <ArkCheckbox.Root
      checked={checked}
      className={clsx(
        classes?.root,
        'cursor-pointer row gap-1.5 items-center data-focus-visible:outline-2 rounded-sm',
      )}
    >
      <ArkCheckbox.Control
        className={clsx(
          classes?.control,
          'size-4 border rounded-sm text-white data-[state=checked]:bg-gray-400 transition-colors',
        )}
      >
        <ArkCheckbox.Indicator>
          <CheckIcon className="size-full" />
        </ArkCheckbox.Indicator>
      </ArkCheckbox.Control>

      {label && <ArkCheckbox.Label className={classes?.label}>{label}</ArkCheckbox.Label>}

      <ArkCheckbox.HiddenInput {...props} />
    </ArkCheckbox.Root>
  );
}
