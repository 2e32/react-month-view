import { useMemo } from 'react';

import type { MonthViewProps } from '../../types';
import { MONTH_MIN, MONTH_MAX } from '../../constants';
import getDefaultMonths from '../getDefaultMonths';

type UseOptionsParams = Pick<MonthViewProps, 'options'>;

const useOptions = ({ options }: UseOptionsParams) => {
  const months = useMemo(() => {
    return Array.isArray(options) && options.length
      ? [...new Set(options)].filter((n) => n >= MONTH_MIN && n <= MONTH_MAX)
      : getDefaultMonths();
  }, [options]);

  return months;
};

export default useOptions;
