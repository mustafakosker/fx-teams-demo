import type { Status } from '../../../types';
import styles from './Avatar.module.css';

interface AvatarProps {
  name: string;
  size?: 'small' | 'medium' | 'large';
  status?: Status;
  color?: string;
}

const sizeMap = { small: 28, medium: 36, large: 40 };

function getInitials(name: string): string {
  const parts = name.split(' ');
  if (parts.length >= 2) return parts[0][0] + parts[1][0];
  return name[0] ?? '';
}

function getColor(name: string): string {
  const colors = ['#6264A7', '#E74856', '#0078D4', '#00B294', '#8764B8', '#CA5010', '#038387'];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
}

export default function Avatar({ name, size = 'medium', status, color }: AvatarProps) {
  const px = sizeMap[size];
  const bg = color ?? getColor(name);
  const fontSize = size === 'small' ? 11 : size === 'medium' ? 13 : 14;

  return (
    <div className={styles.avatar} style={{ width: px, height: px, minWidth: px }}>
      <div className={styles.circle} style={{ backgroundColor: bg, fontSize }}>
        {getInitials(name)}
      </div>
      {status && (
        <span className={`${styles.presence} ${styles[status]}`} />
      )}
    </div>
  );
}
