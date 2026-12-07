import { test } from 'node:test';
import assert from 'node:assert/strict';
import { textos } from '../renda/livro-natal/historia.mjs';
import { cena } from '../renda/livro-natal/desenhos.mjs';

const base = { nome: 'Lara', genero: 'f', idade: 5, cidade: 'Jaraguá do Sul', qualidade: 'corajoso' };

test('livro tem capa e 7 cenas com o nome da criança', () => {
  const p = textos(base);
  assert.equal(p.length, 8);
  assert.equal(p[0].titulo, 'Lara e a Noite que Salvou o Natal');
  for (const pag of p.slice(1)) assert.match(pag.texto, /Lara/);
});

test('concorda menina e menino', () => {
  assert.match(textos(base)[2].texto, /a menina mais corajosa/);
  assert.match(textos({ ...base, nome: 'Davi', genero: 'm', qualidade: 'esperto' })[2].texto, /o menino mais esperto/);
});

test('bichinho entra na história só quando existe', () => {
  assert.doesNotMatch(textos(base)[3].texto, /logo atrás/);
  assert.match(textos({ ...base, pet: 'Mingau', petTipo: 'gato' })[3].texto, /o gatinho Mingau logo atrás/);
  assert.match(textos({ ...base, pet: 'Mel', petTipo: 'cachorro', petGenero: 'f' })[3].texto, /a cachorrinha Mel/);
});

test('texto digitado não vira código dentro do desenho', () => {
  const svg = cena('manha', base, { nome: '<script>x</script>' });
  assert.doesNotMatch(svg, /<script>/);
});
