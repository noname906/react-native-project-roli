import { createContext } from 'react';

// A két téma színei
export const temak = {
  vilagos: {
    hatter: '#f2f2f2',
    kartya: '#ffffff',
    szoveg: '#222222',
    masodlagos: '#555555',
    keret: '#cccccc',
  },
  sotet: {
    hatter: '#121212',
    kartya: '#1e1e1e',
    szoveg: '#eeeeee',
    masodlagos: '#aaaaaa',
    keret: '#444444',
  },
};

// Alapértelmezett érték: Provider nélkül ez érvényes
export const TemaContext = createContext({
  tema: 'vilagos',
  temaValtas: () => {},
});
