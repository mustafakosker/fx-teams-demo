import SearchBox from '../shared/SearchBox/SearchBox';
import Avatar from '../shared/Avatar/Avatar';
import { MoreIcon, SettingsIcon } from '../shared/icons';
import { currentUser } from '../../data/mockData';
import styles from './TitleBar.module.css';

export default function TitleBar() {
  return (
    <header className={styles.titleBar}>
      <div className={styles.left}>
        <button className={styles.navBtn} title="Back">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button className={styles.navBtn} title="Forward">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <div className={styles.center}>
        <SearchBox placeholder="Search" />
      </div>

      <div className={styles.right}>
        <button className={styles.iconBtn} title="Settings">
          <SettingsIcon size={16} />
        </button>
        <button className={styles.iconBtn} title="More options">
          <MoreIcon size={16} />
        </button>
        <div className={styles.userAvatar}>
          <Avatar name={currentUser.name} size="small" status={currentUser.status} />
        </div>
        <div className={styles.windowControls}>
          <button className={`${styles.winBtn} ${styles.minimize}`} title="Minimize" />
          <button className={`${styles.winBtn} ${styles.maximize}`} title="Maximize" />
          <button className={`${styles.winBtn} ${styles.close}`} title="Close" />
        </div>
      </div>
    </header>
  );
}
