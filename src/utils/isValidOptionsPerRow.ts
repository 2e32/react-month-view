import { OPTIONS_PER_ROW_MIN, OPTIONS_PER_ROW_MAX } from '../constants';

const isValidOptionsPerRow = (value: unknown): value is number => {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= OPTIONS_PER_ROW_MIN &&
    value <= OPTIONS_PER_ROW_MAX
  );
};

export default isValidOptionsPerRow;
