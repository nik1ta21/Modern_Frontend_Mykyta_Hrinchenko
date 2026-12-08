import React from 'react';
import AlertMUI from '@mui/material/Alert';
import SnackbarMUI from '@mui/material/Snackbar';

const severities = {
  error: 'error',
  success: 'success',
};

const DEFAULT_AUTO_HIDE_DURATION_MS = 4000;

function Snackbar({
  autoHideDuration = DEFAULT_AUTO_HIDE_DURATION_MS,
  message,
  onClose,
  open,
  severity = severities.success,
}) {
  return (
    <SnackbarMUI
      anchorOrigin={{ horizontal: 'center', vertical: 'bottom' }}
      autoHideDuration={autoHideDuration}
      onClose={(event, reason) => {
        if (reason !== 'clickaway') {
          onClose();
        }
      }}
      open={open}
    >
      <AlertMUI
        onClose={onClose}
        severity={severity}
        variant="filled"
      >
        {message}
      </AlertMUI>
    </SnackbarMUI>
  );
}

export default Snackbar;
