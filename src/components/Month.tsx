import { forwardRef } from 'react';
import cn from 'classnames';

import type { MonthProps } from '../types';

const Month = forwardRef<HTMLButtonElement, MonthProps>((props, ref) => {
  const {
    value,
    children,
    className,
    selected = false,
    current = false,
    onClick,
    onChange,
    ...rest
  }: MonthProps = props;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onChange?.(value);
    onClick?.(e);
  };

  return (
    <button
      {...rest}
      ref={ref}
      type="button"
      className={cn(
        'e-month-view__month',
        {
          'e-month-view__month--selected': selected,
          'e-month-view__month--current': current && !selected,
        },
        className
      )}
      onClick={handleClick}
    >
      <span className="e-month-view__month-text">{children}</span>
    </button>
  );
});

Month.displayName = 'Month';

export default Month;
