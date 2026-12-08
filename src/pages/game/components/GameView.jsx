import { createUseStyles } from 'react-jss';
import { useIntl } from 'react-intl';
import React from 'react';
import Typography from 'components/Typography';
import useTheme from 'misc/hooks/useTheme';

const getClasses = createUseStyles((theme) => ({
  container: {
    display: 'grid',
    gap: `${theme.spacing(2)}px ${theme.spacing(3)}px`,
    gridTemplateColumns: 'max-content 1fr',
  },
}));

function GameView({
  game,
}) {
  const { formatMessage } = useIntl();
  const { theme } = useTheme();
  const classes = getClasses({ theme });

  const rows = [
    { labelId: 'field.title', value: game.title },
    { labelId: 'field.developer', value: game.developer.name },
    { labelId: 'field.yearReleased', value: game.yearReleased },
    { labelId: 'field.genre', value: game.genre },
  ];

  return (
    <div className={classes.container}>
      {rows.map(({ labelId, value }) => (
        <React.Fragment key={labelId}>
          <Typography color="secondary">
            {formatMessage({ id: labelId })}
          </Typography>
          <Typography
            variant="subtitle"
            wordBreak="break-word"
          >
            {value}
          </Typography>
        </React.Fragment>
      ))}
    </div>
  );
}

export default GameView;
