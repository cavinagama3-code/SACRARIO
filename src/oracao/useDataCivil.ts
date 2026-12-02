import { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { dataCivil } from './datas';
import { observarDataCivil } from './observarData';

/**
 * Data civil local ("2026-12-02") que se atualiza sozinha à meia-noite
 * e ao voltar do segundo plano. Também devolve o Date do momento da mudança.
 */
export function useDataCivil(): { data: string; agora: Date } {
  const [estado, setEstado] = useState(() => {
    const agora = new Date();
    return { data: dataCivil(agora), agora };
  });

  useEffect(
    () =>
      observarDataCivil((data) => setEstado({ data, agora: new Date() }), {
        agora: () => new Date(),
        agendar: (fn, ms) => {
          const id = setTimeout(fn, ms);
          return () => clearTimeout(id);
        },
        aoVoltarAoApp: (fn) => {
          const inscricao = AppState.addEventListener('change', (s) => {
            if (s === 'active') fn();
          });
          return () => inscricao.remove();
        },
      }),
    [],
  );

  return estado;
}
