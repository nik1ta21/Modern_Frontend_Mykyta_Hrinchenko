import { createUseStyles } from 'react-jss';
import { useIntl } from 'react-intl';
import { useParams } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import Button from 'components/Button';
import Card from 'components/Card';
import CardActions from 'components/CardActions';
import CardContent from 'components/CardContent';
import CardTitle from 'components/CardTitle';
import IconArrowBack from 'components/icons/ArrowBack';
import IconButton from 'components/IconButton';
import IconEdit from 'components/icons/Edit';
import Loading from 'components/Loading';
import Snackbar from 'components/Snackbar';
import Typography from 'components/Typography';
import * as pages from 'constants/pages';
import pagesURLs from 'constants/pagesURLs';
import useChangePage from 'misc/hooks/useChangePage';
import useDevelopers from 'misc/hooks/useDevelopers';
import useTheme from 'misc/hooks/useTheme';
import { NEW_GAME_ID } from 'constants/game';
import { createGame, getGame, updateGame } from 'api/games';
import { getErrorMessage } from 'api/errors';

import GameForm from '../components/GameForm';
import GameView from '../components/GameView';
import {
  EMPTY_FORM,
  toForm,
  toRequest,
  validate,
} from '../utils/gameForm';

const getClasses = createUseStyles((theme) => ({
  titleLeft: {
    alignItems: 'center',
    display: 'flex',
    gap: `${theme.spacing(1)}px`,
    minWidth: 0,
  },
}));

const modes = {
  edit: 'edit',
  view: 'view',
};

function GameDetails() {
  const { formatMessage } = useIntl();
  const { theme } = useTheme();
  const classes = getClasses({ theme });
  const changePage = useChangePage();
  const developers = useDevelopers();
  const { id } = useParams();
  const isCreation = id === NEW_GAME_ID;

  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState({
    errorMessage: null,
    isLoading: !isCreation,
  });
  const [mode, setMode] = useState(isCreation ? modes.edit : modes.view);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState({
    errorMessage: null,
    isSaving: false,
  });
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    // After creation the URL changes to the new id, but the game is already here
    if (isCreation || String(game?.id) === id) {
      return;
    }
    let isActual = true;
    setLoading({ errorMessage: null, isLoading: true });
    getGame(id)
      .then((loadedGame) => {
        if (isActual) {
          setGame(loadedGame);
          setLoading({ errorMessage: null, isLoading: false });
        }
      })
      .catch((error) => isActual && setLoading({
        errorMessage: getErrorMessage(
          error,
          formatMessage({ id: 'error.load' }),
        ),
        isLoading: false,
      }));
    return () => {
      isActual = false;
    };
    // Reload only when the request parameters change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const goToList = () => changePage({
    pathname: pagesURLs[pages.gamesList],
  });

  const startEditing = () => {
    setForm(toForm(game));
    setErrors({});
    setSaving({ errorMessage: null, isSaving: false });
    setMode(modes.edit);
  };

  const onChange = (field, value) => {
    setForm({
      ...form,
      [field]: value,
    });
  };

  const onCancel = () => {
    if (isCreation) {
      goToList();
    } else {
      setMode(modes.view);
    }
  };

  const onSaved = (savedGame) => {
    setGame(savedGame);
    setSaving({ errorMessage: null, isSaving: false });
    setMode(modes.view);
    setNotification(formatMessage({
      id: isCreation ? 'create.success' : 'save.success',
    }));
    if (isCreation) {
      changePage({
        pathname: `${pagesURLs[pages.gameDetails]}/${savedGame.id}`,
        replace: true,
      });
    }
  };

  const onSave = () => {
    const formErrors = validate(form);
    setErrors(formErrors);
    if (Object.keys(formErrors).length) {
      return;
    }
    setSaving({ errorMessage: null, isSaving: true });
    const request = toRequest(form);
    (isCreation ? createGame(request) : updateGame(id, request))
      .then(onSaved)
      .catch((error) => setSaving({
        errorMessage: getErrorMessage(
          error,
          formatMessage({ id: 'error.save' }),
        ),
        isSaving: false,
      }));
  };

  const renderTitle = () => {
    if (isCreation) {
      return formatMessage({ id: 'createTitle' });
    }
    return game?.title || '';
  };

  const renderContent = () => {
    if (loading.isLoading) {
      return <Loading />;
    }
    if (loading.errorMessage) {
      return (
        <Loading variant="error">
          <Typography color="error">
            {loading.errorMessage}
          </Typography>
        </Loading>
      );
    }
    if (mode === modes.view) {
      return <GameView game={game} />;
    }
    return (
      <GameForm
        developers={developers}
        disabled={saving.isSaving}
        errors={errors}
        form={form}
        onChange={onChange}
      />
    );
  };

  const isEditing = mode === modes.edit && !loading.isLoading
    && !loading.errorMessage;

  return (
    <Card>
      <CardTitle>
        <div className={classes.titleLeft}>
          <Button
            colorVariant="secondary"
            onClick={goToList}
            startIcon={<IconArrowBack size={20} />}
            variant="text"
          >
            {formatMessage({ id: 'back' })}
          </Button>
          <Typography
            noWrap
            variant="title"
          >
            <strong>{renderTitle()}</strong>
          </Typography>
        </div>
        {mode === modes.view && game && (
          <div title={formatMessage({ id: 'edit' })}>
            <IconButton onClick={startEditing}>
              <IconEdit size={24} />
            </IconButton>
          </div>
        )}
      </CardTitle>
      <CardContent>
        {renderContent()}
      </CardContent>
      {isEditing && (
        <>
          {saving.errorMessage && (
            <CardContent>
              <Typography color="error">
                {saving.errorMessage}
              </Typography>
            </CardContent>
          )}
          <CardActions>
            <Button
              colorVariant="secondary"
              disabled={saving.isSaving}
              onClick={onCancel}
            >
              {formatMessage({ id: 'cancel' })}
            </Button>
            <Button
              isLoading={saving.isSaving}
              onClick={onSave}
              variant="primary"
            >
              {formatMessage({ id: isCreation ? 'create' : 'save' })}
            </Button>
          </CardActions>
        </>
      )}
      <Snackbar
        message={notification}
        onClose={() => setNotification(null)}
        open={Boolean(notification)}
      />
    </Card>
  );
}

export default GameDetails;
