import { useState } from 'react';
import {
  BoldIcon, ItalicIcon, UnderlineIcon, ListIcon,
  LinkIcon, CodeIcon, EmojiIcon, AttachIcon, SendIcon
} from '../../shared/icons';
import styles from './ComposeBox.module.css';

export default function ComposeBox() {
  const [text, setText] = useState('');

  return (
    <div className={styles.compose}>
      <div className={styles.toolbar}>
        <button className={styles.toolBtn} title="Bold"><BoldIcon size={16} /></button>
        <button className={styles.toolBtn} title="Italic"><ItalicIcon size={16} /></button>
        <button className={styles.toolBtn} title="Underline"><UnderlineIcon size={16} /></button>
        <span className={styles.divider} />
        <button className={styles.toolBtn} title="Bullet list"><ListIcon size={16} /></button>
        <button className={styles.toolBtn} title="Link"><LinkIcon size={16} /></button>
        <button className={styles.toolBtn} title="Code snippet"><CodeIcon size={16} /></button>
      </div>
      <textarea
        className={styles.input}
        placeholder="Type a new message"
        value={text}
        onChange={e => setText(e.target.value)}
        rows={3}
      />
      <div className={styles.bottomBar}>
        <div className={styles.attachActions}>
          <button className={styles.toolBtn} title="Emoji"><EmojiIcon size={18} /></button>
          <button className={styles.toolBtn} title="GIF">
            <span className={styles.gifLabel}>GIF</span>
          </button>
          <button className={styles.toolBtn} title="Attach"><AttachIcon size={18} /></button>
        </div>
        <button
          className={`${styles.sendBtn} ${text.trim() ? styles.sendActive : ''}`}
          title="Send"
          disabled={!text.trim()}
        >
          <SendIcon size={18} />
        </button>
      </div>
    </div>
  );
}
