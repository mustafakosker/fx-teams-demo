import { ChatIcon } from '../../shared/icons';
import styles from './EmptyState.module.css';

export default function EmptyState() {
  return (
    <div className={styles.empty}>
      <div className={styles.icon}>
        <ChatIcon size={48} />
      </div>
      <h3 className={styles.title}>Select a chat to start messaging</h3>
      <p className={styles.subtitle}>Choose a conversation from the left panel to view messages.</p>
    </div>
  );
}
