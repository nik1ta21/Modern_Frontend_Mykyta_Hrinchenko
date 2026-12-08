import { createUseStyles } from 'react-jss';
import { useIntl } from 'react-intl';
import React from 'react';
import Hover from 'components/Hover';
import IconButton from 'components/IconButton';
import IconDelete from 'components/icons/Delete';
import Typography from 'components/Typography';
import useIsMobile from 'misc/hooks/useIsMobile';
import useTheme from 'misc/hooks/useTheme';

const getClasses = createUseStyles((theme) => ({
  container: {
    alignItems: 'center',
    borderBottom: `1px solid ${theme.pageContainer.border}`,
    display: 'flex',
    gap: `${theme.spacing(2)}px`,
    justifyContent: 'space-between',
    padding: `${theme.spacing(1)}px ${theme.spacing(2)}px`,
    width: '100%',
    '&:hover $deleteButton': {
      visibility: 'visible',
    },
  },
  deleteButton: {
    visibility: 'hidden',
  },
  deleteButtonVisible: {
    visibility: 'visible',
  },
  info: {
    display: 'flex',
    flexDirection: 'column',
    gap: `${theme.spacing(0.5)}px`,
    minWidth: 0,
  },
}));

function GameRow({
  game,
  onClick,
  onDelete,
}) {
  const { formatMessage } = useIntl();
  const { theme } = useTheme();
  const classes = getClasses({ theme });
  // There is no hover on touch screens, so the button is always shown there
  const isMobile = useIsMobile();

  return (
    <Hover onClick={onClick}>
      <div className={classes.container}>
        <div className={classes.info}>
          <Typography
            noWrap
            variant="subtitle"
          >
            <strong>{game.title}</strong>
          </Typography>
          <Typography
            color="secondary"
            noWrap
          >
            {`${game.developer} · ${game.yearReleased}`}
          </Typography>
        </div>
        <div
          className={isMobile ? classes.deleteButtonVisible : classes.deleteButton}
          onClick={(event) => event.stopPropagation()}
          title={formatMessage({ id: 'delete' })}
        >
          <IconButton onClick={onDelete}>
            <IconDelete
              color="error"
              size={24}
            />
          </IconButton>
        </div>
      </div>
    </Hover>
  );
}

export default GameRow;
