import '@fontsource/gloock/latin-400.css';
import '@fontsource-variable/instrument-sans';
import '@fontsource/instrument-serif/latin-400-italic.css';
import './globals.css';

export const metadata = {
  title: 'Planner Gatinhos 2027 | Aurora e Darwin',
  description: 'Organize a saúde, a alimentação, os gastos e as memórias dos seus gatos em 146 páginas. Para imprimir em A4 ou A5 ou usar no tablet.',
};

export default function RootLayout({ children }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
