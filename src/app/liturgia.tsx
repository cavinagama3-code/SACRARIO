import { TelaProvisoria } from '@/componentes/TelaProvisoria';

/**
 * Destino da Bíblia. Não exibe leituras: a Liturgia do dia depende
 * de texto licenciado, que ainda não temos (ver ESCOPO_V1.md).
 */
export default function TelaLiturgia() {
  return (
    <TelaProvisoria
      titulo="Liturgia do dia"
      proposito="Aqui ficarão as leituras, o salmo e o evangelho do dia."
      quando="Esta tela ainda não mostra leituras. Elas só entram quando houver um texto litúrgico com licença de uso confirmada."
    />
  );
}
