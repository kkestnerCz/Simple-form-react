import React from 'react';
import { render, fireEvent, screen, waitForElementToBeRemoved } from '@testing-library/react';
import App from './App';
import { validate } from './validate';

const fill = (label, value) => {
  const input = screen.getByLabelText(label);
  fireEvent.change(input, { target: { value } });
  fireEvent.blur(input);
};

const fillAll = () => {
  fill('Email', 'jana@example.com');
  fill('Jméno a příjmení', 'Jana Nováková');
  fill('Text zprávy', 'Dobrý den');
};

const sendButton = () => screen.getByText('Odeslat').closest('button');

test('validate najde chyby', () => {
  expect(validate({ name: 'Jana', email: 'jana@', text: 'a' })).toEqual({
    name: 'Zadejte jméno a příjmení',
    email: 'Zadejte platný email',
    text: 'Zpráva je moc krátká',
  });
});

test('chyba se ukáže po opuštění pole', () => {
  render(<App />);
  expect(screen.queryByText('Zadejte platný email')).toBeNull();
  fill('Email', 'jana');
  expect(screen.getByText('Zadejte platný email')).toBeInTheDocument();
  expect(sendButton()).toBeDisabled();
});

test('správně vyplněný formulář jde odeslat', () => {
  render(<App />);
  fillAll();
  expect(sendButton()).toBeEnabled();
  fireEvent.click(sendButton());
  expect(screen.getByText(/Formulář je v pořádku/)).toBeInTheDocument();
  expect(screen.getByLabelText('Email')).toHaveValue('');
});

test('začít znovu vymaže pole', async () => {
  render(<App />);
  fillAll();
  fireEvent.click(screen.getByText('Začít znovu'));
  fireEvent.click(screen.getByText('Ano'));
  await waitForElementToBeRemoved(() => screen.queryByText('Ano'));
  expect(screen.getByLabelText('Email')).toHaveValue('');
  expect(sendButton()).toBeDisabled();
});
