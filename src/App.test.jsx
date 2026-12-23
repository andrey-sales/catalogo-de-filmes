import { expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

function abrir(caminho) {
  window.history.pushState({}, '', caminho);
  render(<App />);
}

test.each([
  ['/', 'Catálogo de Filmes'],
  ['/planos', 'Planos'],
  ['/sobre/meunome', 'Sobre'],
  ['/detalhes/Vingadores', 'Vingadores'],
  ['/detalhes/Avatar%20O%20Caminho%20da%20%C3%81gua', 'Avatar O Caminho da Água'],
  ['/detalhes/Inexistente', 'Filme não encontrado!'],
  ['/rota-inexistente', 'Página Não Encontrada!'],
])('%s mostra o título "%s"', (caminho, titulo) => {
  abrir(caminho);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(titulo);
});

test('a home lista os três filmes', () => {
  abrir('/');
  expect(screen.getAllByText('Detalhes')).toHaveLength(3);
});

test('os planos mostram as plataformas', () => {
  abrir('/planos');
  expect(
    screen.getAllByText('Plataformas: Assista na TV, computador, celular ou tablet')
  ).toHaveLength(3);
});

test('os comentários aparecem sem avisos do React', () => {
  const erro = vi.spyOn(console, 'error').mockImplementation(() => {});
  abrir('/detalhes/Vingadores');
  expect(screen.getByText('Gian Macarrão')).toBeInTheDocument();
  expect(erro).not.toHaveBeenCalled();
  erro.mockRestore();
});
