import cn from 'classnames';

const EmptyMonth = ({ className, ...rest }: React.ComponentPropsWithoutRef<'div'>) => (
  <div className={cn('e-month-view__empty-month', className)} {...rest} />
);

export default EmptyMonth;
