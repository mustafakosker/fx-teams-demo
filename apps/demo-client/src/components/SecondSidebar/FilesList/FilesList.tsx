import { recentFiles, formatTime } from '../../../data/mockData';
import { DocIcon } from '../../shared/icons';
import styles from './FilesList.module.css';

const typeColors: Record<string, string> = {
  docx: '#2B579A',
  xlsx: '#217346',
  pptx: '#D24726',
  pdf: '#E74856',
  image: '#0078D4',
};

export default function FilesList() {
  return (
    <div className={styles.list}>
      {recentFiles.map(file => (
        <button key={file.id} className={styles.item}>
          <span className={styles.fileIcon} style={{ color: typeColors[file.type] ?? '#8A8886' }}>
            <DocIcon size={20} />
          </span>
          <div className={styles.textBlock}>
            <span className={styles.name}>{file.name}</span>
            <div className={styles.meta}>
              <span className={styles.modifiedBy}>{file.modifiedBy.name}</span>
              <span className={styles.dot}>·</span>
              <span className={styles.time}>{formatTime(file.modifiedAt)}</span>
            </div>
            <span className={styles.location}>{file.location}</span>
          </div>
        </button>
      ))}
    </div>
  );
}
