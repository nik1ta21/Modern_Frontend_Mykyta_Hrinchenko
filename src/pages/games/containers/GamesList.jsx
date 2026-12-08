import { createUseStyles } from 'react-jss';
import { useIntl } from 'react-intl';
import React, { useEffect, useMemo, useState } from 'react';
import Button from 'components/Button';
import Card from 'components/Card';
import CardContent from 'components/CardContent';
import CardTitle from 'components/CardTitle';
import IconAdd from 'components/icons/Add';
import IconFilter from 'components/icons/Filter';
import Loading from 'components/Loading';
import MenuItem from 'components/MenuItem';
import Pagination from 'components/Pagination';
import Select from 'components/Select';
import Snackbar from 'components/Snackbar';
import Typography from 'components/Typography';
import * as pages from 'constants/pages';
import pagesURLs from 'constants/pagesURLs';
import useChangePage from 'misc/hooks/useChangePage';
import useDevelopers from 'misc/hooks/useDevelopers';
import useLocationSearch from 'misc/hooks/useLocationSearch';
import useTheme from 'misc/hooks/useTheme';
import { NEW_GAME_ID } from 'constants/game';
import { deleteGame, getGames } from 'api/games';
import { getErrorMessage } from 'api/errors';

import DeleteGameDialog from '../components/DeleteGameDialog';
import GameRow from '../components/GameRow';
import GamesFilter from '../components/GamesFilter';
import {
  PAGE_SIZES,
  buildLocationSearch,
  isFilterApplied,
  parseListParams,
  toListRequest,
} from '../utils/listParams';

const getClasses = createUseStyles((theme) => ({
  footer: {
    alignItems: 'center',
    display: 'flex',
    flexWrap: 'wrap',
    gap: `${theme.spacing(2)}px`,
    justifyContent: 'space-between',
    padding: `0px ${theme.spacing(2)}px`,
  },
  headerActions: {
    display: 'flex',
    gap: `${theme.spacing(1)}px`,
  },
  pageSize: {
    alignItems: 'center',
    display: 'flex',
    gap: `${theme.spacing(1)}px`,
  },
}));

const initialDeletion = {
  errorMessage: null,
  game: null,
  isDeleting: false,
};

function GamesList() {
  const { formatMessage } = useIntl();
  const { theme } = useTheme();
  const classes = getClasses({ theme });
  const changePage = useChangePage();
  const developers = useDevelopers();
  const locationSearch = useLocationSearch();
  const listParams = useMemo(
    () => parseListParams(locationSearch),
    [locationSearch],
  );

  const [games, setGames] = useState({
    errorMessage: null,
    isLoading: true,
    list: [],
    totalElements: 0,
    totalPages: 0,
  });
  const [reloadCounter, setReloadCounter] = useState(0);
  const [isFilterOpened, setIsFilterOpened] = useState(
    () => isFilterApplied(listParams),
  );
  const [deletion, setDeletion] = useState(initialDeletion);
  const [notification, setNotification] = useState(null);

  const changeListParams = (changes, replace = false) => changePage({
    locationSearch: buildLocationSearch(locationSearch, changes),
    replace,
  });

  useEffect(() => {
    let isActual = true;
    setGames((prevGames) => ({
      ...prevGames,
      errorMessage: null,
      isLoading: true,
    }));
    getGames(toListRequest(listParams))
      .then(({ list, totalElements, totalPages }) => {
        if (!isActual) {
          return;
        }
        // E.g. the last game of the last page was deleted
        if (totalPages > 0 && listParams.page > totalPages) {
          changeListParams({ page: totalPages }, true);
          return;
        }
        setGames({
          errorMessage: null,
          isLoading: false,
          list,
          totalElements,
          totalPages,
        });
      })
      .catch((error) => isActual && setGames((prevGames) => ({
        ...prevGames,
        errorMessage: getErrorMessage(
          error,
          formatMessage({ id: 'error.load' }),
        ),
        isLoading: false,
      })));
    return () => {
      isActual = false;
    };
    // Reload only when the request parameters change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listParams, reloadCounter]);

  const onApplyFilter = ({ developerId, title, yearReleased }) => {
    changeListParams({
      developerId,
      page: undefined,
      title,
      yearReleased,
    });
  };

  const onResetFilter = () => {
    changeListParams({
      developerId: undefined,
      page: undefined,
      title: undefined,
      yearReleased: undefined,
    });
    setIsFilterOpened(false);
  };

  const onConfirmDelete = () => {
    const { game } = deletion;
    setDeletion({
      ...deletion,
      errorMessage: null,
      isDeleting: true,
    });
    deleteGame(game.id)
      .then(() => {
        setDeletion(initialDeletion);
        setNotification(formatMessage(
          { id: 'delete.success' },
          { title: game.title },
        ));
        setReloadCounter(reloadCounter + 1);
      })
      .catch((error) => setDeletion({
        errorMessage: getErrorMessage(
          error,
          formatMessage({ id: 'delete.error' }),
        ),
        game,
        isDeleting: false,
      }));
  };

  const renderContent = () => {
    if (games.isLoading) {
      return <Loading />;
    }
    if (games.errorMessage) {
      return (
        <Loading variant="error">
          <Typography color="error">
            {games.errorMessage}
          </Typography>
        </Loading>
      );
    }
    if (!games.list.length) {
      return (
        <Loading variant="noData">
          <Typography>
            {formatMessage({ id: 'noData' })}
          </Typography>
        </Loading>
      );
    }
    return games.list.map((game) => (
      <GameRow
        game={game}
        key={game.id}
        onClick={() => changePage({
          pathname: `${pagesURLs[pages.gameDetails]}/${game.id}`,
        })}
        onDelete={() => setDeletion({
          ...initialDeletion,
          game,
        })}
      />
    ));
  };

  return (
    <Card>
      <CardTitle>
        <div>
          <Typography variant="title">
            <strong>{formatMessage({ id: 'title' })}</strong>
          </Typography>
          <Typography color="secondary">
            {formatMessage(
              { id: 'total' },
              { count: games.totalElements },
            )}
          </Typography>
        </div>
        <div className={classes.headerActions}>
          <Button
            colorVariant={isFilterApplied(listParams) ? 'primary' : 'secondary'}
            onClick={() => setIsFilterOpened(!isFilterOpened)}
            startIcon={(
              <IconFilter
                color={isFilterApplied(listParams) ? theme.button.color.primary.text : 'default'}
                size={20}
              />
            )}
          >
            {formatMessage({ id: 'filter' })}
          </Button>
          <Button
            onClick={() => changePage({
              pathname: `${pagesURLs[pages.gameDetails]}/${NEW_GAME_ID}`,
            })}
            startIcon={(
              <IconAdd
                color={theme.button.color.primary.text}
                size={20}
              />
            )}
            variant="primary"
          >
            {formatMessage({ id: 'add' })}
          </Button>
        </div>
      </CardTitle>
      {isFilterOpened && (
        <CardContent>
          <GamesFilter
            developers={developers}
            initialValues={{
              developerId: listParams.developerId,
              title: listParams.title,
              yearReleased: listParams.yearReleased,
            }}
            key={JSON.stringify(listParams)}
            onApply={onApplyFilter}
            onReset={onResetFilter}
          />
        </CardContent>
      )}
      <CardContent disablePadding>
        {renderContent()}
      </CardContent>
      <div className={classes.footer}>
        <div className={classes.pageSize}>
          <Typography>
            {formatMessage({ id: 'pageSize' })}
          </Typography>
          <Select
            onChange={({ target }) => changeListParams({
              page: undefined,
              size: target.value,
            })}
            size="small"
            value={listParams.size}
          >
            {PAGE_SIZES.map((size) => (
              <MenuItem
                key={size}
                value={size}
              >
                {size}
              </MenuItem>
            ))}
          </Select>
        </div>
        {games.totalPages > 1 && (
          <Pagination
            count={games.totalPages}
            onChange={(page) => changeListParams({ page })}
            page={listParams.page}
          />
        )}
      </div>
      <DeleteGameDialog
        errorMessage={deletion.errorMessage}
        game={deletion.game}
        isDeleting={deletion.isDeleting}
        onCancel={() => setDeletion(initialDeletion)}
        onConfirm={onConfirmDelete}
      />
      <Snackbar
        message={notification}
        onClose={() => setNotification(null)}
        open={Boolean(notification)}
      />
    </Card>
  );
}

export default GamesList;
