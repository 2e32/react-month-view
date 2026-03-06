interface ContainerProps extends React.ComponentPropsWithRef<'div'> {
  block?: boolean;
}

interface MonthName {
  month: number;
  name: string;
  shortName: string;
}

interface MonthProps extends Omit<React.ComponentPropsWithRef<'button'>, 'onChange'> {
  value: number;
  selected?: boolean;
  current?: boolean;
  onChange?: (value: number) => void;
}

interface MonthViewRenderOptionProps {
  month: number;
  name: string;
  shortName: string;
  selected: boolean;
  current: boolean;
  disabled: boolean;
  defaultOption: React.ReactElement<MonthProps>;
  change?: (month: number) => void;
}

interface MonthViewBaseProps extends Omit<
  React.ComponentPropsWithRef<'div'>,
  'onChange' | 'onSelect'
> {
  value?: number;
  options?: number[];
  optionsPerRow?: number;
  locale?: string;
  rowClassName?: string;
  disabled?: boolean;
  block?: boolean;
  showCurrent?: boolean;
  optionContent?: (props: MonthName) => React.ReactNode;
  optionDisabled?: (month: number) => boolean;
  renderOption?: (props: MonthViewRenderOptionProps) => React.ReactNode;
  onSelect?: (month: number) => void;
  onDeselect?: (month: number) => void;
}

interface MonthViewPropsWithDeselect extends MonthViewBaseProps {
  allowDeselect: true;
  onChange?: (month: number | undefined) => void;
}

interface MonthViewPropsWithoutDeselect extends MonthViewBaseProps {
  allowDeselect?: false;
  onChange?: (month: number) => void;
}

type MonthViewProps = MonthViewPropsWithDeselect | MonthViewPropsWithoutDeselect;

export type {
  ContainerProps,
  MonthName,
  MonthProps,
  MonthViewProps,
  MonthViewPropsWithDeselect,
  MonthViewPropsWithoutDeselect,
  MonthViewRenderOptionProps,
};
