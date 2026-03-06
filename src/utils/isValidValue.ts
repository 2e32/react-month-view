import { MONTH_MIN, MONTH_MAX } from '../constants';

const isValidValue = (value: unknown): value is number => {
  return (
    typeof value === 'number' && Number.isInteger(value) && value >= MONTH_MIN && value <= MONTH_MAX
  );
};

export default isValidValue;
