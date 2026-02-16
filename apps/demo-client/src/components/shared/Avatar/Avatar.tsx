import { Avatar as FluentAvatar } from '@fluentui/react-components';
import type { PresenceBadgeStatus } from '@fluentui/react-components';
import type { Status } from '../../../types';

interface AvatarProps {
  name: string;
  size?: 'small' | 'medium' | 'large';
  status?: Status;
  color?: string;
}

const fluentSizeMap: Record<string, 28 | 36 | 40> = { small: 28, medium: 36, large: 40 };

const statusMap: Record<string, PresenceBadgeStatus> = {
  available: 'available',
  away: 'away',
  busy: 'busy',
  dnd: 'do-not-disturb',
  offline: 'offline',
};

export default function Avatar({ name, size = 'medium', status }: AvatarProps) {
  return (
    <FluentAvatar
      name={name}
      size={fluentSizeMap[size]}
      color="colorful"
      badge={status ? { status: statusMap[status] ?? 'offline' } : undefined}
    />
  );
}
