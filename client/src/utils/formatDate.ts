// The API sends calendar dates as 'YYYY-MM-DD'. `new Date('2031-03-14')` is midnight UTC, and
// formatting it in the visitor's timezone shows 13 March anywhere west of Greenwich — so both
// the parsing and the formatting are pinned to UTC.
const longDate = new Intl.DateTimeFormat('en-GB', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'});
const shortDate = new Intl.DateTimeFormat('en-GB', {day: 'numeric', month: 'short', timeZone: 'UTC'});
const monthName = new Intl.DateTimeFormat('en-GB', {month: 'long', timeZone: 'UTC'});

const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

const parseIsoDate = (isoDate: string): Date => {
    if (!ISO_DATE_REGEX.test(isoDate)) {
        throw new Error(`Expected a date as YYYY-MM-DD, got "${isoDate}"`);
    }

    return new Date(`${isoDate}T00:00:00Z`);
};

/** '2031-03-14' → '14 March 2031' */
export const formatLongDate = (isoDate: string): string => longDate.format(parseIsoDate(isoDate));

/** '2031-03-14' → '14 Mar' */
export const formatShortDate = (isoDate: string): string => shortDate.format(parseIsoDate(isoDate));

/** '2031-03-14' → 'March' */
export const formatMonth = (isoDate: string): string => monthName.format(parseIsoDate(isoDate));

/** ('2031-03-14', '2031-03-21') → '14 Mar – 21 Mar 2031' */
export const formatDateRange = (fromIso: string, toIso: string): string =>
    `${formatShortDate(fromIso)} – ${formatShortDate(toIso)} ${parseIsoDate(toIso).getUTCFullYear()}`;
