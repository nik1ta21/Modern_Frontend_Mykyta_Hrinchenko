import { useIntl } from 'react-intl';
import React from 'react';
import Button from 'components/Button';
import Card from 'components/Card';
import CardActions from 'components/CardActions';
import CardContent from 'components/CardContent';
import CardTitle from 'components/CardTitle';
import Dialog from 'components/Dialog';
import Typography from 'components/Typography';

function DeleteGameDialog({
  errorMessage,
  game,
  isDeleting,
  onCancel,
  onConfirm,
}) {
  const { formatMessage } = useIntl();

  return (
    <Dialog
      onClose={() => !isDeleting && onCancel()}
      open={Boolean(game)}
    >
      <Card>
        <CardTitle>
          <Typography variant="title">
            {formatMessage({ id: 'delete.title' })}
          </Typography>
        </CardTitle>
        <CardContent>
          <Typography>
            {formatMessage({ id: 'delete.question' }, { title: game?.title })}
          </Typography>
          {errorMessage && (
            <Typography color="error">
              {errorMessage}
            </Typography>
          )}
        </CardContent>
        <CardActions>
          <Button
            colorVariant="secondary"
            disabled={isDeleting}
            onClick={onCancel}
          >
            {formatMessage({ id: 'cancel' })}
          </Button>
          <Button
            isLoading={isDeleting}
            onClick={onConfirm}
            variant="primary"
          >
            {formatMessage({ id: 'delete' })}
          </Button>
        </CardActions>
      </Card>
    </Dialog>
  );
}

export default DeleteGameDialog;
