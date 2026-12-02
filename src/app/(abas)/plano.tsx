import { TelaProvisoria } from '@/componentes/TelaProvisoria';

/** Destino do caderno. É também a aba Plano. */
export default function TelaPlano() {
  return (
    <TelaProvisoria
      titulo="Plano do dia"
      proposito="Aqui você vai organizar sua rotina de oração e marcar o que rezou hoje, sem cobranças."
      quando="Criar, editar e marcar itens do plano chega no Marco D."
    />
  );
}
