import { createUseStyles } from 'react-jss';
import { useIntl } from 'react-intl';
import React, { useState } from 'react';
import Button from 'components/Button';
import MenuItem from 'components/MenuItem';
import Select from 'components/Select';
import TextField from 'components/TextField';
import Typography from 'components/Typography';
import useTheme from 'misc/hooks/useTheme';
import { MAX_YEAR, MIN_YEAR } from 'constants/game';

const getClasses = createUseStyles((theme) => ({
  actions: {
    display: 'flex',
    gap: `${theme.spacing(1)}px`,
    justifyContent: 'flex-end',
  },
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: `${theme.spacing(2)}px`,
  },
  fields: {
    alignItems: 'flex-end',
    display: 'grid',
    gap: `${theme.spacing(2)}px`,
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  },
}));

const ALL_DEVELOPERS = '';

const isValidYear = (year) => {
  const number = Number(year);
  return Number.isInteger(number) && number >= MIN_YEAR && number <= MAX_YEAR;
};

function GamesFilter({
  developers,
  initialValues,
  onApply,
  onReset,
}) {
  const { formatMessage } = useIntl();
  const { theme } = useTheme();
  const classes = getClasses({ theme });
  const [values, setValues] = useState(initialValues);
  const [isYearInvalid, setIsYearInvalid] = useState(false);

  const onChange = (field, value) => setValues({
    ...values,
    [field]: value,
  });

  const apply = () => {
    const year = values.yearReleased.trim();
    if (year && !isValidYear(year)) {
      setIsYearInvalid(true);
      return;
    }
    setIsYearInvalid(false);
    onApply({
      ...values,
      title: values.title.trim(),
      yearReleased: year,
    });
  };

  return (
    <div className={classes.container}>
      <div className={classes.fields}>
        <TextField
          label={formatMessage({ id: 'filter.title' })}
          onChange={({ target }) => onChange('title', target.value)}
          value={values.title}
        />
        <div>
          <Typography variant="caption">
            {formatMessage({ id: 'filter.developer' })}
          </Typography>
          <Select
            displayEmpty
            fullWidth
            onChange={({ target }) => onChange('developerId', target.value)}
            value={values.developerId}
          >
            <MenuItem value={ALL_DEVELOPERS}>
              {formatMessage({ id: 'filter.all' })}
            </MenuItem>
            {developers.map((developer) => (
              <MenuItem
                key={developer.id}
                value={String(developer.id)}
              >
                {developer.name}
              </MenuItem>
            ))}
          </Select>
        </div>
        <TextField
          helperText={isYearInvalid && formatMessage(
            { id: 'filter.yearError' },
            { max: MAX_YEAR, min: MIN_YEAR },
          )}
          isError={isYearInvalid}
          label={formatMessage({ id: 'filter.year' })}
          onChange={({ target }) => onChange('yearReleased', target.value)}
          value={values.yearReleased}
        />
      </div>
      <div className={classes.actions}>
        <Button
          colorVariant="secondary"
          onClick={onReset}
        >
          {formatMessage({ id: 'filter.reset' })}
        </Button>
        <Button
          onClick={apply}
          variant="primary"
        >
          {formatMessage({ id: 'filter.apply' })}
        </Button>
      </div>
    </div>
  );
}

export default GamesFilter;
