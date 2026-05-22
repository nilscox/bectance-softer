import { Field as ArkField } from '@ark-ui/react/field';
import clsx from 'clsx';
import type { Classes, Extend } from '../utils';

export function Textarea({
  label,
  classes,
  ...props
}: Extend<
  React.ComponentProps<'textarea'>,
  {
    label?: React.ReactNode;
    classes?: Classes<'root' | 'label' | 'textarea'>;
  }
>) {
  return (
    <ArkField.Root className={clsx(classes?.root, 'col gap-1')}>
      <ArkField.Label className={clsx(classes?.label, 'max-w-fit font-medium')}>
        {label}
      </ArkField.Label>

      <ArkField.Textarea
        className={clsx(classes?.textarea, 'border rounded-sm w-full px-2 py-1')}
        {...props}
      />

      <ArkField.HelperText />

      <ArkField.ErrorText />
    </ArkField.Root>
  );
}
