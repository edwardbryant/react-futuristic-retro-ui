import { Button } from '../components/Button';
import { Panel } from '../components/Panel';
import styles from './LinkCards.module.css';

/* A heading and a grid of panels, each with some text and a link. Only for pages in Storybook. */
const LinkCards = ({ title, items, variant }) => (
  <section className={styles.LinkCards}>
    <h2>{title}</h2>
    <div className={styles.LinkCards__grid}>
      {items.map((item) => (
        <Panel key={item.title} title={item.title} headingLevel={3} variant={variant}>
          <div className={styles.LinkCards__card}>
            <p>{item.text}</p>
            <Button size="small" href={item.href} target={item.target}>{item.link}</Button>
          </div>
        </Panel>
      ))}
    </div>
  </section>
);

export default LinkCards;
