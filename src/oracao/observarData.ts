/**
 * Observa a data civil local e avisa quando ela muda:
 * - na virada da meia-noite com a tela aberta (temporizador até 00:00 + meio segundo);
 * - quando o app volta do segundo plano (o temporizador pode ter ficado parado).
 * As dependências entram como parâmetros para poder testar sem relógio real.
 */
import { dataCivil, msAteProximaMeiaNoite } from './datas';

export type Cancelar = () => void;

export type DependenciasRelogio = {
  agora: () => Date;
  agendar: (fn: () => void, ms: number) => Cancelar;
  /** Chama fn sempre que o app volta a ficar ativo. */
  aoVoltarAoApp: (fn: () => void) => Cancelar;
};

export function observarDataCivil(aoMudar: (data: string) => void, dep: DependenciasRelogio): Cancelar {
  let ultima = dataCivil(dep.agora());
  let cancelarTimer: Cancelar = () => undefined;

  const conferir = () => {
    const atual = dataCivil(dep.agora());
    if (atual !== ultima) {
      ultima = atual;
      aoMudar(atual);
    }
    agendarProxima();
  };

  const agendarProxima = () => {
    cancelarTimer();
    cancelarTimer = dep.agendar(conferir, msAteProximaMeiaNoite(dep.agora()) + 500);
  };

  agendarProxima();
  const cancelarApp = dep.aoVoltarAoApp(conferir);
  return () => {
    cancelarTimer();
    cancelarApp();
  };
}
