import * as pages from './pages';
import config from 'config';

const result = {
  [pages.defaultPage]: `${config.UI_URL_PREFIX}/${pages.defaultPage}`,
  [pages.gameDetails]: `${config.UI_URL_PREFIX}/${pages.gameDetails}`,
  [pages.gamesList]: `${config.UI_URL_PREFIX}/${pages.gamesList}`,
  [pages.login]: `${config.UI_URL_PREFIX}/${pages.login}`,
  [pages.secretPage]: `${config.UI_URL_PREFIX}/${pages.secretPage}`,
};

export default result;
