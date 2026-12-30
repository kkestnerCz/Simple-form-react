// Vrátí chybovou hlášku pro každé pole, prázdný text znamená, že je pole v pořádku.
export const validate = ({ name, email, text }) => ({
  name: /^\S+( \S+)+$/.test(name.trim()) ? '' : 'Zadejte jméno a příjmení',
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()) ? '' : 'Zadejte platný email',
  text: text.trim().length >= 3 ? '' : 'Zpráva je moc krátká',
});
