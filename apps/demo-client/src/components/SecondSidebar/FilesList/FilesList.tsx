import { Text, makeStyles, mergeClasses, tokens } from '@fluentui/react-components';
import { recentFiles, formatTime } from '../../../data/mockData';
import { DocIcon } from '../../shared/icons';
import styles from './FilesList.module.css';

const useStyles = makeStyles({
  itemHover: {
    ':hover': {
      backgroundColor: tokens.colorSubtleBackgroundHover,
    },
  },
  name: {
    color: tokens.colorNeutralForeground1,
  },
  meta: {
    color: tokens.colorNeutralForeground2,
  },
  dot: {
    color: tokens.colorNeutralForeground3,
  },
  modifiedBy: {
    color: tokens.colorNeutralForeground2,
  },
  time: {
    color: tokens.colorNeutralForeground3,
  },
  location: {
    color: tokens.colorNeutralForeground3,
  },
});

const typeColors: Record<string, string> = {
  docx: '#2B579A',
  xlsx: '#217346',
  pptx: '#D24726',
  pdf: '#E74856',
  image: '#0078D4',
};

export default function FilesList() {
  const fluentStyles = useStyles();

  return (
    <div className={styles.list}>
      {recentFiles.map(file => (
        <button key={file.id} className={mergeClasses(styles.item, fluentStyles.itemHover)}>
          <span className={styles.fileIcon} style={{ color: typeColors[file.type] ?? '#8A8886' }}>
            <DocIcon size={20} />
          </span>
          <div className={styles.textBlock}>
            <Text
              className={mergeClasses(styles.name, fluentStyles.name)}
              weight="semibold"
              truncate
              wrap={false}
            >
              {file.name}
            </Text>
            <div className={mergeClasses(styles.meta, fluentStyles.meta)}>
              <Text className={mergeClasses(styles.modifiedBy, fluentStyles.modifiedBy)} size={200}>
                {file.modifiedBy.name}
              </Text>
              <Text className={mergeClasses(styles.dot, fluentStyles.dot)} size={200}>
                ·
              </Text>
              <Text className={mergeClasses(styles.time, fluentStyles.time)} size={200}>
                {formatTime(file.modifiedAt)}
              </Text>
            </div>
            <Text className={mergeClasses(styles.location, fluentStyles.location)} size={100}>
              {file.location}
            </Text>
          </div>
        </button>
      ))}
    </div>
  );
}
