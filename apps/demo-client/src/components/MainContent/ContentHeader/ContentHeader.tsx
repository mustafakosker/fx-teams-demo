import type { Chat } from '../../../types';
import { getChatDisplayName } from '../../../data/mockData';
import Avatar from '../../shared/Avatar/Avatar';
import { VideoIcon, AudioIcon, ScreenShareIcon, PeopleIcon, MoreIcon } from '../../shared/icons';
import { TabList, Tab, Toolbar, ToolbarButton, Text, makeStyles, tokens, mergeClasses } from '@fluentui/react-components';
import styles from './ContentHeader.module.css';

const useStyles = makeStyles({
  header: {
    backgroundColor: tokens.colorNeutralBackground1,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  name: {
    color: tokens.colorNeutralForeground1,
  },
  members: {
    color: tokens.colorNeutralForeground3,
  },
});

interface ContentHeaderProps {
  chat: Chat;
}

export default function ContentHeader({ chat }: ContentHeaderProps) {
  const name = getChatDisplayName(chat);
  const mainParticipant = chat.participants[0];
  const fluentStyles = useStyles();

  return (
    <header className={mergeClasses(styles.header, fluentStyles.header)}>
      <div className={styles.left}>
        <Avatar
          name={name}
          size="medium"
          status={chat.type === 'oneOnOne' ? mainParticipant.status : undefined}
        />
        <div className={styles.info}>
          <Text weight="semibold" size={300} className={fluentStyles.name}>{name}</Text>
          {chat.type === 'group' && (
            <Text size={200} className={fluentStyles.members}>{chat.participants.length + 1} members</Text>
          )}
          {chat.type === 'oneOnOne' && mainParticipant.title && (
            <Text size={200} className={fluentStyles.members}>{mainParticipant.title}</Text>
          )}
        </div>
      </div>

      <nav className={styles.tabs}>
        <TabList selectedValue="posts" size="small">
          <Tab value="posts">Posts</Tab>
          <Tab value="files">Files</Tab>
          <Tab value="organization">Organization</Tab>
        </TabList>
      </nav>

      <div className={styles.actions}>
        <Toolbar>
          <ToolbarButton icon={<VideoIcon size={18} />} />
          <ToolbarButton icon={<AudioIcon size={18} />} />
          <ToolbarButton icon={<ScreenShareIcon size={18} />} />
          <ToolbarButton icon={<PeopleIcon size={18} />} />
          <ToolbarButton icon={<MoreIcon size={18} />} />
        </Toolbar>
      </div>
    </header>
  );
}
