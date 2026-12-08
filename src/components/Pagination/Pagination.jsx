import React from 'react';
import PaginationMUI from '@mui/material/Pagination';
import useTheme from 'misc/hooks/useTheme';

function Pagination({
  count,
  onChange,
  page,
}) {
  const { theme } = useTheme();
  return (
    <PaginationMUI
      count={count}
      onChange={(event, value) => onChange(value)}
      page={page}
      shape="rounded"
      sx={{
        '& .MuiPaginationItem-root.Mui-selected': {
          background: theme.button.color.primary.background,
          color: theme.button.color.primary.text,
        },
      }}
    />
  );
}

export default Pagination;
