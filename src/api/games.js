import axios from 'misc/requests';
import config from 'config';

const gamesUrl = () => `${config.GAMES_SERVICE}/game`;

export const getGames = ({
  developerId,
  page,
  size,
  title,
  yearReleased,
}) => axios.post(`${gamesUrl()}/_list`, {
  developerId,
  page,
  size,
  title,
  yearReleased,
});

export const getGame = (id) => axios.get(`${gamesUrl()}/${id}`);

export const createGame = (game) => axios.post(gamesUrl(), game);

export const updateGame = (id, game) => axios.put(`${gamesUrl()}/${id}`, game);

export const deleteGame = (id) => axios.delete(`${gamesUrl()}/${id}`);

export const getDevelopers = () => axios
  .get(`${config.GAMES_SERVICE}/developer`);
