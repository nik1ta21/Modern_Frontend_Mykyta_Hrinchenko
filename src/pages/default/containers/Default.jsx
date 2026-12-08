import { useIntl } from 'react-intl';
import React from 'react';
import Button from 'components/Button';
import Link from 'components/Link';
import Typography from 'components/Typography';
import * as pages from 'constants/pages';
import pagesURLs from 'constants/pagesURLs';

function Default() {
  const { formatMessage } = useIntl();

  return (
    <>
      <Typography>
        {formatMessage({ id: 'title' })}
      </Typography>
      <Link
        to={{
          pathname: `${pagesURLs[pages.gamesList]}`,
        }}
      >
        <Button variant="primary">
          {formatMessage({ id: 'goToGames' })}
        </Button>
      </Link>
    </>
  );
}

export default Default;
