import type { Chat } from '../../../types';
import { getChatDisplayName } from '../../../data/mockData';
import Avatar from '../../shared/Avatar/Avatar';
import { VideoIcon, AudioIcon, ScreenShareIcon, PeopleIcon, MoreIcon } from '../../shared/icons';
import styles from './ContentHeader.module.css';

interface ContentHeaderProps {
  chat: Chat;
}

export default function ContentHeader({ chat }: ContentHeaderProps) {
  const name = getChatDisplayName(chat);
  const mainParticipant = chat.participants[0];

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <Avatar
          name={name}
          size="medium"
          status={chat.type === 'oneOnOne' ? mainParticipant.status : undefined}
        />
        <div className={styles.info}>
          <span className={styles.name}>{name}</span>
          {chat.type === 'group' && (
            <span className={styles.members}>{chat.participants.length + 1} members</span>
          )}
          {chat.type === 'oneOnOne' && mainParticipant.title && (
            <span className={styles.members}>{mainParticipant.title}</span>
          )}
        </div>
      </div>

      <nav className={styles.tabs}>
        <button className={`${styles.tab} ${styles.activeTab}`}>Posts</button>
        <button className={styles.tab}>Files</button>
        <button className={styles.tab}>Organization</button>
      </nav>

      <div className={styles.actions}>
        <button className={styles.actionBtn} title="Video call">
          <VideoIcon size={18} />
        </button>
        <button className={styles.actionBtn} title="Audio call">
          <AudioIcon size={18} />
        </button>
        <button className={styles.actionBtn} title="Share screen">
          <ScreenShareIcon size={18} />
        </button>
        <button className={styles.actionBtn} title="People">
          <PeopleIcon size={18} />
        </button>
        <button className={styles.actionBtn} title="More options">
          <MoreIcon size={18} />
        </button>
      </div>
    </header>
  );
}
