import React, { useState } from 'react';
import './App.css';

// MaterialUi
import TextField from '@material-ui/core/TextField';
import Grid from '@material-ui/core/Grid';
import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogTitle from '@material-ui/core/DialogTitle';
import { createTheme, ThemeProvider } from '@material-ui/core/styles';
import InputAdornment from '@material-ui/core/InputAdornment';
// Ikony
import DeleteIcon from '@material-ui/icons/Delete';
import SendIcon from '@material-ui/icons/Send';
import EmailIcon from '@material-ui/icons/Email';
import PersonIcon from '@material-ui/icons/Person';

import { validate } from './validate';

const theme = createTheme({
  palette: {
    primary: {
      main: '#ec8600',
    },
  },
});

const emptyForm = { name: '', email: '', text: '' };

const withIcon = (icon) => ({
  startAdornment: <InputAdornment position="start">{icon}</InputAdornment>,
});

const SimpleForm = () => {
  const [values, setValues] = useState(emptyForm);
  const [touched, setTouched] = useState({});
  const [dialogOpen, setDialogOpen] = useState(false);
  const [sent, setSent] = useState(false);

  // chyby se dají vždy spočítat z hodnot, proto nemají vlastní state
  const errors = validate(values);
  const isValid = Object.values(errors).every((error) => error === '');

  const handleChange = ({ target: { name, value } }) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setSent(false);
  };

  const handleBlur = ({ target: { name } }) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const resetForm = () => {
    setValues(emptyForm);
    setTouched({});
  };

  const handleReset = () => {
    resetForm();
    setSent(false);
    setDialogOpen(false);
  };

  // Ukázka nemá backend, tady by se hodnoty poslaly na server.
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;
    resetForm();
    setSent(true);
  };

  // společné vlastnosti všech polí, chyba se ukáže až po opuštění pole
  const fieldProps = (name) => {
    const error = touched[name] ? errors[name] : '';
    return {
      id: name,
      name,
      value: values[name],
      onChange: handleChange,
      onBlur: handleBlur,
      error: error !== '',
      helperText: error || ' ', // mezera drží místo, aby chyba neposunula tlačítka
      fullWidth: true,
    };
  };

  return (
    <ThemeProvider theme={theme}>
      <form className="App" onSubmit={handleSubmit} noValidate>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              {...fieldProps('email')}
              type="email"
              label="Email"
              InputProps={withIcon(<EmailIcon />)}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              {...fieldProps('name')}
              label="Jméno a příjmení"
              InputProps={withIcon(<PersonIcon />)}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField {...fieldProps('text')} label="Text zprávy" multiline minRows={4} />
          </Grid>
          <Grid item xs={12}>
            <Button
              type="submit"
              startIcon={<SendIcon />}
              style={{ marginRight: 10 }}
              variant="contained"
              color="primary"
              disabled={!isValid}
            >
              Odeslat
            </Button>
            <Button
              startIcon={<DeleteIcon />}
              variant="outlined"
              color="primary"
              onClick={() => setDialogOpen(true)}
            >
              Začít znovu
            </Button>
          </Grid>
        </Grid>
        <p role="status">{sent && 'Formulář je v pořádku. V ukázce se nikam neposílá.'}</p>
      </form>

      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        aria-labelledby="reset-dialog-title"
      >
        <DialogTitle id="reset-dialog-title">Určitě začít znovu?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)} color="primary">
            Ne
          </Button>
          <Button onClick={handleReset} color="primary">
            Ano
          </Button>
        </DialogActions>
      </Dialog>
    </ThemeProvider>
  );
};

export default SimpleForm;
