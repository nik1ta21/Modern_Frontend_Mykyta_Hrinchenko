import GamesPage from 'pages/games';
import React from 'react';

import PageContainer from './components/PageContainer';

const Games = (props) => {
  return (
    <PageContainer>
      <GamesPage {...props} />
    </PageContainer>
  );
};

export default Games;
