import { useState } from 'react';
import type { TextareaOnChangeData } from '@fluentui/react-components';
import {
  BoldIcon, ItalicIcon, UnderlineIcon, ListIcon,
  LinkIcon, CodeIcon, EmojiIcon, AttachIcon, SendIcon
} from '../../shared/icons';
import { Toolbar, ToolbarButton, ToolbarDivider, Button, Textarea, makeStyles, tokens, mergeClasses } from '@fluentui/react-components';
import styles from './ComposeBox.module.css';

const useStyles = makeStyles({
  compose: {
    borderTopColor: tokens.colorNeutralStroke1,
    borderRightColor: tokens.colorNeutralStroke1,
    borderBottomColor: tokens.colorNeutralStroke1,
    borderLeftColor: tokens.colorNeutralStroke1,
    backgroundColor: tokens.colorNeutralBackground3,
    ':focus-within': {
      borderTopColor: tokens.colorBrandStroke1,
      borderRightColor: tokens.colorBrandStroke1,
      borderBottomColor: tokens.colorBrandStroke1,
      borderLeftColor: tokens.colorBrandStroke1,
    },
  },
  gifLabel: {
    fontSize: '11px',
    fontWeight: 700,
  },
});

export default function ComposeBox() {
  const [text, setText] = useState('');
  const fluentStyles = useStyles();

  const handleTextChange = (_ev: React.ChangeEvent<HTMLTextAreaElement>, data: TextareaOnChangeData) => {
    setText(data.value);
  };

  return (
    <div className={mergeClasses(styles.compose, fluentStyles.compose)}>
      <div className={styles.toolbar}>
        <Toolbar size="small">
          <ToolbarButton icon={<BoldIcon size={16} />} />
          <ToolbarButton icon={<ItalicIcon size={16} />} />
          <ToolbarButton icon={<UnderlineIcon size={16} />} />
          <ToolbarDivider />
          <ToolbarButton icon={<ListIcon size={16} />} />
          <ToolbarButton icon={<LinkIcon size={16} />} />
          <ToolbarButton icon={<CodeIcon size={16} />} />
        </Toolbar>
      </div>
      <Textarea
        appearance="filled-darker"
        resize="none"
        placeholder="Type a new message"
        value={text}
        onChange={handleTextChange}
        rows={3}
        className={styles.input}
      />
      <div className={styles.bottomBar}>
        <div className={styles.attachActions}>
          <Toolbar size="small">
            <ToolbarButton icon={<EmojiIcon size={18} />} />
            <ToolbarButton icon={<span className={fluentStyles.gifLabel}>GIF</span>} />
            <ToolbarButton icon={<AttachIcon size={18} />} />
          </Toolbar>
        </div>
        <Button
          appearance="primary"
          icon={<SendIcon size={16} />}
          disabled={!text.trim()}
        />
      </div>
    </div>
  );
}
