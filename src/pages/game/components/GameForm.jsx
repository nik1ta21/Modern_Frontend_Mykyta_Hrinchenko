import { createUseStyles } from 'react-jss';
import { useIntl } from 'react-intl';
import React from 'react';
import MenuItem from 'components/MenuItem';
import Select from 'components/Select';
import TextField from 'components/TextField';
import Typography from 'components/Typography';
import useTheme from 'misc/hooks/useTheme';

import { fields } from '../utils/gameForm';

const getClasses = createUseStyles((theme) => ({
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: `${theme.spacing(2)}px`,
  },
}));

function GameForm({
  developers,
  disabled,
  errors,
  form,
  onChange,
}) {
  const { formatMessage } = useIntl();
  const { theme } = useTheme();
  const classes = getClasses({ theme });

  const errorText = (field) => errors[field]
    && formatMessage({ id: errors[field].id }, errors[field].values);

  const renderTextField = (field, labelId, multiline = false) => (
    <TextField
      disabled={disabled}
      helperText={errorText(field)}
      isError={Boolean(errors[field])}
      label={formatMessage({ id: labelId })}
      multiline={multiline}
      onChange={({ target }) => onChange(field, target.value)}
      required
      value={form[field]}
    />
  );

  return (
    <div className={classes.container}>
      {renderTextField(fields.title, 'field.title')}
      <div>
        <Typography
          color={errors[fields.developerId] ? 'error' : 'secondary'}
          variant="caption"
        >
          {`*${formatMessage({ id: 'field.developer' })}`}
        </Typography>
        <Select
          disabled={disabled}
          fullWidth
          isError={Boolean(errors[fields.developerId])}
          onChange={({ target }) => onChange(fields.developerId, target.value)}
          value={form[fields.developerId]}
        >
          {developers.map((developer) => (
            <MenuItem
              key={developer.id}
              value={String(developer.id)}
            >
              {developer.name}
            </MenuItem>
          ))}
        </Select>
        {errors[fields.developerId] && (
          <Typography
            color="error"
            variant="caption"
          >
            {errorText(fields.developerId)}
          </Typography>
        )}
      </div>
      {renderTextField(fields.yearReleased, 'field.yearReleased')}
      {renderTextField(fields.genre, 'field.genre', true)}
    </div>
  );
}

export default GameForm;
