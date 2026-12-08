import { useEffect, useState } from 'react';
import { getDevelopers } from 'api/games';

/**
 * Loads developers for selects. If loading fails the list stays empty:
 * the page that uses it shows its own error for the main request.
 */
function useDevelopers() {
  const [developers, setDevelopers] = useState([]);

  useEffect(() => {
    getDevelopers()
      .then(setDevelopers)
      .catch(() => setDevelopers([]));
  }, []);

  return developers;
}

export default useDevelopers;
