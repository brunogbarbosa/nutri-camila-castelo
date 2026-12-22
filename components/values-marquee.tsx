import { LeafIcon } from "./icons";

function ValuesGroup() {
  return (
    <div className="values-group">
      <span>EMAGRECIMENTO LEVE E SAUDÁVEL</span><LeafIcon />
      <span>SEM ABRIR MÃO DO QUE VOCÊ GOSTA</span><LeafIcon />
      <span>PRESENCIAL EM BELÉM · ONLINE</span><LeafIcon />
    </div>
  );
}

export function ValuesMarquee() {
  return (
    <div className="values-strip" aria-hidden="true" data-motion-zone>
      <div className="values-track" aria-hidden="true">
        <ValuesGroup />
        <ValuesGroup />
      </div>
    </div>
  );
}
