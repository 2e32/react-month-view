const splitArrayToRows = <T>(items: readonly T[], itemsPerRow: number) => {
  const rows: T[][] = [];
  const rowSize = Number.isInteger(itemsPerRow) && itemsPerRow > 0 ? itemsPerRow : 1;

  for (let i = 0; i < items.length; i += rowSize) {
    rows.push(items.slice(i, i + rowSize));
  }

  return rows;
};

export default splitArrayToRows;
