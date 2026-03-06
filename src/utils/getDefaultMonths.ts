import { MONTHS_IN_YEAR } from '../constants';

const getDefaultMonths = (): number[] => Array.from({ length: MONTHS_IN_YEAR }, (_, i) => i);

export default getDefaultMonths;
