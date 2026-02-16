import { Button, Tooltip, makeStyles, tokens, mergeClasses } from '@fluentui/react-components';
import {
  ArrowLeftRegular,
  ArrowRightRegular,
  SettingsRegular,
  MoreHorizontalRegular,
} from '@fluentui/react-icons';
import SearchBox from '../shared/SearchBox/SearchBox';
import Avatar from '../shared/Avatar/Avatar';
import { currentUser } from '../../data/mockData';
import styles from './TitleBar.module.css';

const useStyles = makeStyles({
  titleBar: {
    backgroundColor: tokens.colorNeutralBackground4,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
  },
});

export default function TitleBar() {
  const fluentStyles = useStyles();

  return (
    <header className={mergeClasses(styles.titleBar, fluentStyles.titleBar)}>
      <div className={styles.left}>
        <Tooltip content="Back" relationship="label">
          <Button appearance="subtle" size="small" icon={<ArrowLeftRegular />} />
        </Tooltip>
        <Tooltip content="Forward" relationship="label">
          <Button appearance="subtle" size="small" icon={<ArrowRightRegular />} />
        </Tooltip>
      </div>

      <div className={styles.center}>
        <SearchBox placeholder="Search" />
      </div>

      <div className={styles.right}>
        <Tooltip content="Settings" relationship="label">
          <Button appearance="subtle" size="small" icon={<SettingsRegular />} />
        </Tooltip>
        <Tooltip content="More options" relationship="label">
          <Button appearance="subtle" size="small" icon={<MoreHorizontalRegular />} />
        </Tooltip>
        <div className={styles.userAvatar}>
          <Avatar name={currentUser.name} size="small" status={currentUser.status} />
        </div>
        <div className={styles.windowControls}>
          <div className={`${styles.winBtn} ${styles.minimize}`} title="Minimize" />
          <div className={`${styles.winBtn} ${styles.maximize}`} title="Maximize" />
          <div className={`${styles.winBtn} ${styles.close}`} title="Close" />
        </div>
      </div>
    </header>
  );
}
