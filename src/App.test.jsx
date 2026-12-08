import { render, screen, within } from '@testing-library/react';
import App from './App';

test('presenta Santander como la etapa actual y separa los empleos anteriores', () => {
  render(<App />);
  const work = screen.getByRole('region', { name: 'Experiencia' });
  const jobs = within(work).getAllByRole('article');
  expect(jobs).toHaveLength(3);
  expect(within(jobs[0]).getByRole('heading', { name: 'Santander Digital Services' })).toBeVisible();
  expect(within(jobs[0]).getByText('Software Engineer')).toBeVisible();
  expect(within(jobs[0]).getByText(/MongoDB/)).toBeVisible();
  expect(within(jobs[1]).getByRole('heading', { name: 'Bluetab, an IBM Company' })).toBeVisible();
  expect(within(jobs[1]).getByText('Software Engineer')).toBeVisible();
  expect(within(jobs[1]).getByText(/cliente del sector bancario/)).toBeVisible();
  expect(within(jobs[2]).getByRole('heading', { name: 'ALTEN' })).toBeVisible();
  expect(within(jobs[2]).getByText(/consultor para un organismo nacional.*proyecto Java/)).toBeVisible();
  expect(within(work).getAllByText(/actualidad/i)).toHaveLength(1);
});

test('enlaza el código, la demo verificada y el contacto', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: 'Ver código del agregador' })).toHaveAttribute('href', 'https://github.com/tefkat1521/scrapingFront');
  expect(screen.getByRole('link', { name: 'Abrir demo del agregador' })).toHaveAttribute('href', expect.stringContaining('.cloudfront.net/'));
  const school = screen.getByRole('article', { name: /gestor de incidencias TIC/i });
  expect(within(school).getAllByRole('link')).toHaveLength(1);
  expect(within(school).getByRole('link', { name: 'Ver código del gestor TIC' })).toHaveAttribute('href', expect.stringContaining('IncidenciasTIC_PIO_BAROJA'));
  const linkedin = screen.getByRole('link', { name: 'Escribirme por LinkedIn' });
  const github = screen.getByRole('link', { name: 'Mi perfil de GitHub' });
  expect(linkedin).toHaveAttribute('href', expect.stringContaining('linkedin.com/in/'));
  expect(github).toHaveAttribute('href', 'https://github.com/tefkat1521');
  expect(linkedin.querySelector('img')).toHaveAttribute('src', './icons/linkedin.png');
  expect(github.querySelector('img')).toHaveAttribute('src', './icons/github.png');
});

test('no deja enlaces vacíos ni anclas duplicadas', () => {
  const { container } = render(<App />);
  const ids = [...container.querySelectorAll('[id]')].map(element => element.id);
  expect(new Set(ids).size).toBe(ids.length);
  for (const link of screen.getAllByRole('link')) {
    const href = link.getAttribute('href');
    expect(href).toBeTruthy();
    if (href.startsWith('#')) expect(ids).toContain(href.slice(1));
  }
});
