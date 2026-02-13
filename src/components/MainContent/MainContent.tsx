import type { ViewType } from '../../types';
import { chats } from '../../data/mockData';
import ContentHeader from './ContentHeader/ContentHeader';
import MessageList from './MessageList/MessageList';
import ComposeBox from './ComposeBox/ComposeBox';
import EmptyState from './EmptyState/EmptyState';
import FxRollDetail from './FxRollDetail/FxRollDetail';
import styles from './MainContent.module.css';

interface MainContentProps {
  activeView: ViewType;
  selectedChatId: string | null;
}

export default function MainContent({ activeView, selectedChatId }: MainContentProps) {
  if (activeView === 'fxroll') {
    return <FxRollDetail />;
  }

  const chat = chats.find(c => c.id === selectedChatId);

  if (!chat) return <EmptyState />;

  return (
    <main className={styles.main}>
      <ContentHeader chat={chat} />
      <MessageList messages={chat.messages} />
      <ComposeBox />
    </main>
  );
}
