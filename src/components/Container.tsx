import { forwardRef } from 'react';
import cn from 'classnames';

import type { ContainerProps } from '../types';

const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ block = false, className, ...rest }, ref) => (
    <div
      ref={ref}
      className={cn('e-month-view', { 'e-month-view--block': block }, className)}
      {...rest}
    />
  )
);

Container.displayName = 'Container';

export default Container;
