import { SearchIcon } from '../icons';
import styles from './SearchBox.module.css';

interface SearchBoxProps {
  placeholder?: string;
  compact?: boolean;
}

export default function SearchBox({ placeholder = 'Search', compact }: SearchBoxProps) {
  return (
    <div className={`${styles.searchBox} ${compact ? styles.compact : ''}`}>
      <SearchIcon size={14} className={styles.icon} />
      <input type="text" placeholder={placeholder} className={styles.input} />
    </div>
  );
}
