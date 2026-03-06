import { useCallback, useMemo, forwardRef } from 'react';

import type { MonthViewProps } from './types';
import { OPTIONS_PER_ROW_DEFAULT } from './constants';
import { Container, Rows, Row, Cell, Month, EmptyMonth } from './components';
import {
  getCurrentMonth,
  getMonthNames,
  isValidValue,
  isValidOptionsPerRow,
  splitArrayToRows,
  useOptions,
} from './utils';

const MonthView = forwardRef<HTMLDivElement, MonthViewProps>((props, ref) => {
  const {
    value,
    options,
    optionsPerRow,
    locale,
    rowClassName,
    disabled = false,
    block = false,
    showCurrent = false,
    allowDeselect = false,
    optionContent,
    optionDisabled,
    renderOption,
    onSelect,
    onDeselect,
    onChange,
    ...rest
  }: MonthViewProps = props;

  const currentValue = isValidValue(value) ? value : undefined;
  const currentMonth = getCurrentMonth();
  const monthPerRow = isValidOptionsPerRow(optionsPerRow) ? optionsPerRow : OPTIONS_PER_ROW_DEFAULT;

  const months = useOptions({ options });
  const monthRows = useMemo(() => splitArrayToRows(months, monthPerRow), [months, monthPerRow]);

  const monthNames = useMemo(() => getMonthNames(locale), [locale]);

  const handleChange = useCallback(
    (month: number) => {
      if (currentValue !== month) {
        onSelect?.(month);
        onChange?.(month);
      } else {
        if (allowDeselect) {
          onDeselect?.(currentValue);

          // После деструктуризации allowDeselect и onChange перестают быть связанными
          // TypeScript не может вывести, что onChange принимает undefined
          const change = onChange as ((month: number | undefined) => void) | undefined;
          change?.(undefined);
        }
      }
    },
    [currentValue, allowDeselect, onSelect, onDeselect, onChange]
  );

  const rows = monthRows.map((row, rowIndex) => {
    const cells = row.map((month) => {
      const isSelected = currentValue === month;
      const isCurrent = currentMonth === month;
      const isDisabled = disabled || !!optionDisabled?.(month);

      const monthInfo = monthNames[month];

      const defaultOption = (
        <Month
          value={month}
          selected={isSelected}
          current={showCurrent ? isCurrent : false}
          disabled={isDisabled}
          onChange={isDisabled ? undefined : handleChange}
        >
          {optionContent ? optionContent(monthInfo) : monthInfo.shortName}
        </Month>
      );

      return (
        <Cell key={month}>
          {renderOption
            ? renderOption({
                month,
                name: monthInfo.name,
                shortName: monthInfo.shortName,
                selected: isSelected,
                current: isCurrent,
                disabled: isDisabled,
                defaultOption,
                change: isDisabled ? undefined : handleChange,
              })
            : defaultOption}
        </Cell>
      );
    });

    const emptyCellsCount = monthPerRow - cells.length;

    return (
      <Row key={rowIndex} className={rowClassName}>
        {cells}
        {emptyCellsCount > 0 &&
          Array.from({ length: emptyCellsCount }, (_, monthIndex) => (
            <Cell key={`empty-${rowIndex}-${monthIndex}`}>
              <EmptyMonth />
            </Cell>
          ))}
      </Row>
    );
  });

  return (
    <Container ref={ref} block={block} {...rest}>
      <Rows>{rows}</Rows>
    </Container>
  );
});

MonthView.displayName = 'MonthView';

export default MonthView;
