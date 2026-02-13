import { FxRollIcon } from '../../shared/icons';
import styles from './FxRollEmpty.module.css';

export default function FxRollEmpty() {
  return (
    <div className={styles.empty}>
      <div className={styles.icon}>
        <FxRollIcon size={48} />
      </div>
      <h3 className={styles.title}>Select an FX Roll alert</h3>
      <p className={styles.subtitle}>Choose an alert from the left panel to view details and trade.</p>
    </div>
  );
}
