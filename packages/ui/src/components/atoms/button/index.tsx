import { ComponentProps } from 'react';
import { Button as PrimitiveButton } from '../../ui/button';

export const Button = (props: ComponentProps<typeof PrimitiveButton>) => {
  return <PrimitiveButton className="rounded-full" {...props} />;
};
