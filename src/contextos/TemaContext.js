import React, { createContext, useContext, useState } from 'react';

const TEMAS = {
  claro: {
    escuro: false,
    fundo: '#F1F5F9',
    card: '#FFFFFF',
    borda: '#E2E8F0',
    texto: '#0F172A',
    textoSecundario: '#64748B',
    primaria: '#1B5E9A',
    abaAtivaBg: '#EFF6FF',
    avatarBg: '#DBEAFE',
    avatarTexto: '#1D4ED8',
  },
  escuro: {
    escuro: true,
    fundo: '#0F172A',
    card: '#1E293B',
    borda: '#334155',
    texto: '#F8FAFC',
    textoSecundario: '#94A3B8',
    primaria: '#38BDF8',
    abaAtivaBg: '#1E3A5F',
    avatarBg: '#1E3A5F',
    avatarTexto: '#7DD3FC',
  },
};

const TemaContext = createContext({
  temaEscuro: false,
  alternarTema: () => {},
  cores: TEMAS.claro,
});

export function TemaProvider({ children }) {
  const [temaEscuro, setTemaEscuro] = useState(false);

  function alternarTema() {
    setTemaEscuro((anterior) => !anterior);
  }

  const cores = temaEscuro ? TEMAS.escuro : TEMAS.claro;

  return (
    <TemaContext.Provider value={{ temaEscuro, alternarTema, cores }}>
      {children}
    </TemaContext.Provider>
  );
}

export function useTema() {
  return useContext(TemaContext);
}