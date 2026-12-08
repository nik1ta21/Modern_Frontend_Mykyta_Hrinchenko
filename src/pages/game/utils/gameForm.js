import {
  MAX_GENRE_LENGTH,
  MAX_TITLE_LENGTH,
  MAX_YEAR,
  MIN_YEAR,
} from 'constants/game';

export const fields = {
  developerId: 'developerId',
  genre: 'genre',
  title: 'title',
  yearReleased: 'yearReleased',
};

export const EMPTY_FORM = {
  [fields.developerId]: '',
  [fields.genre]: '',
  [fields.title]: '',
  [fields.yearReleased]: '',
};

/** Form keeps every value as a string, as text inputs and selects expect. */
export const toForm = (game) => ({
  [fields.developerId]: String(game.developer.id),
  [fields.genre]: game.genre,
  [fields.title]: game.title,
  [fields.yearReleased]: String(game.yearReleased),
});

export const toRequest = (form) => ({
  developerId: Number(form.developerId),
  genre: form.genre.trim(),
  title: form.title.trim(),
  yearReleased: Number(form.yearReleased),
});

const validateText = (value, maxLength) => {
  const text = value.trim();
  if (!text) {
    return { id: 'validation.required' };
  }
  if (text.length > maxLength) {
    return { id: 'validation.maxLength', values: { max: maxLength } };
  }
  return null;
};

const validateYear = (value) => {
  if (!value.trim()) {
    return { id: 'validation.required' };
  }
  const year = Number(value);
  if (!Number.isInteger(year) || year < MIN_YEAR || year > MAX_YEAR) {
    return { id: 'validation.year', values: { max: MAX_YEAR, min: MIN_YEAR } };
  }
  return null;
};

/**
 * Returns errors as {field: {id, values}} for intl messages.
 * An empty object means the form is valid.
 */
export const validate = (form) => {
  const errors = {
    [fields.developerId]: form.developerId
      ? null
      : { id: 'validation.required' },
    [fields.genre]: validateText(form.genre, MAX_GENRE_LENGTH),
    [fields.title]: validateText(form.title, MAX_TITLE_LENGTH),
    [fields.yearReleased]: validateYear(form.yearReleased),
  };
  return Object.fromEntries(Object
    .entries(errors)
    .filter(([, error]) => error));
};
