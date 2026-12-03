const compactUsd = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 1,
});

/** 2_400_000 → '$2.4M' */
export const formatCompactUsd = (amount: number): string => compactUsd.format(amount);
