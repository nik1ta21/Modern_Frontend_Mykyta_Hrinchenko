export const DEFAULT_PAGE_SIZE = 5;
export const PAGE_SIZES = [5, 10, 20];

const FIRST_PAGE = 1;

const toPositiveInteger = (value, defaultValue) => {
  const number = Number(value);
  return Number.isInteger(number) && number > 0 ? number : defaultValue;
};

const toOptionalNumber = (value) => (value ? Number(value) : undefined);

/** Filter and pagination are kept in the URL, so they survive a page reload. */
export const parseListParams = (locationSearch) => {
  const size = Number(locationSearch.size);
  return {
    developerId: locationSearch.developerId || '',
    page: toPositiveInteger(locationSearch.page, FIRST_PAGE),
    size: PAGE_SIZES.includes(size) ? size : DEFAULT_PAGE_SIZE,
    title: locationSearch.title || '',
    yearReleased: locationSearch.yearReleased || '',
  };
};

export const toListRequest = (listParams) => ({
  developerId: toOptionalNumber(listParams.developerId),
  page: listParams.page,
  size: listParams.size,
  title: listParams.title || undefined,
  yearReleased: toOptionalNumber(listParams.yearReleased),
});

/** Applies the changes and drops empty values to keep the URL clean. */
export const buildLocationSearch = (locationSearch, changes) => Object
  .fromEntries(Object
    .entries({
      ...locationSearch,
      ...changes,
    })
    .filter(([, value]) => value !== '' && value !== undefined));

export const isFilterApplied = (listParams) => Boolean(listParams.title
  || listParams.developerId
  || listParams.yearReleased);
