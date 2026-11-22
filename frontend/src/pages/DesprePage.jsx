import { Link } from "react-router-dom";
import styles from "./DesprePage.module.css";

export default function DesprePage() {
  return (
    <section className={`panel ${styles.wrapper}`}>
      <div>
        <h2>Despre Atelierul SynthHub</h2>
        <p className={styles.lead}>
          SynthHub este un showroom și magazin dedicat sintetizatoarelor hardware — de la
          instrumente analogice clasice la arhitecturi FM, hibride și sisteme modulare
          Eurorack, gândit pentru muzicieni, producători și pasionați de sunet.
        </p>
      </div>

      <div className={styles.pillars}>
        <div className={styles.pillar}>
          <h3>Selecție actuală</h3>
          <p>
            Include sintetizatoare aflate în producție activă, cu specificații tehnice
            reale, filtrare rapidă după tipul de sinteză și căutare instantanee.
          </p>
        </div>
        <div className={styles.pillar}>
          <h3>Colecție personală &amp; Coș</h3>
          <p>
            Poți adăuga echipamente noi în catalog, marca modelele pe care le ai deja în
            studio și configura rapid o comandă împreună cu accesoriile potrivite.
          </p>
        </div>
        <div className={styles.pillar}>
          <h3>Arhivă istorică</h3>
          <p>
            Secțiunea de istorie prezintă momentele cheie ale sintezei sonore, din 1920
            până în prezent, alături de instrumentele care au schimbat muzica modernă.
          </p>
        </div>
      </div>

      <div>
        <Link to="/" className="btn">
          Înapoi la colecție
        </Link>
      </div>
    </section>
  );
}