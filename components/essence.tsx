import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Emagrecimento leve", detail: "Emagrecer de forma leve e saudável, sem abrir mão do que você gosta — esse é o ponto de partida do acompanhamento.", Icon: LeafIcon },
  { title: "Sem sofrimento nem culpa", detail: "Promover saúde através da alimentação não precisa ser sinônimo de sofrimento, culpa ou comer pouco.", Icon: MotionIcon },
  { title: "Estratégias para a sua rotina", detail: "Mais do que um plano alimentar: entender a sua rotina e construir estratégias que façam sentido para você, de um jeito leve, possível e sustentável.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Mais que um<br /><em>plano alimentar.</em></h2>
          <p className={styles.note} data-reveal>No acompanhamento da Camila, o cuidado vai além do plano: é um processo individualizado, pensado para a sua rotina e para seguir com leveza.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como funciona <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
