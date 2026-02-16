import { useState } from 'react';
import { Text, makeStyles, mergeClasses, tokens } from '@fluentui/react-components';
import { teams } from '../../../data/mockData';
import { ChevronIcon, HashIcon } from '../../shared/icons';
import styles from './TeamsList.module.css';

const useStyles = makeStyles({
  teamHeaderHover: {
    ':hover': {
      backgroundColor: tokens.colorSubtleBackgroundHover,
    },
  },
  chevron: {
    color: tokens.colorNeutralForeground3,
  },
  teamName: {
    color: tokens.colorNeutralForeground1,
  },
  channel: {
    color: tokens.colorNeutralForeground2,
    ':hover': {
      backgroundColor: tokens.colorSubtleBackgroundHover,
      color: tokens.colorNeutralForeground1,
    },
  },
});

export default function TeamsList() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ t1: true });
  const fluentStyles = useStyles();

  const toggle = (id: string) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className={styles.list}>
      {teams.map(team => (
        <div key={team.id} className={styles.team}>
          <button
            className={mergeClasses(styles.teamHeader, fluentStyles.teamHeaderHover)}
            onClick={() => toggle(team.id)}
          >
            <span className={mergeClasses(styles.chevron, fluentStyles.chevron, expanded[team.id] ? styles.expanded : '')}>
              <ChevronIcon size={14} />
            </span>
            <span className={styles.teamIcon} style={{ backgroundColor: team.color }}>
              {team.name[0]}
            </span>
            <Text className={mergeClasses(styles.teamName, fluentStyles.teamName)} weight="semibold">
              {team.name}
            </Text>
          </button>
          {expanded[team.id] && (
            <div className={styles.channels}>
              {team.channels.map(ch => (
                <button
                  key={ch.id}
                  className={mergeClasses(styles.channel, fluentStyles.channel)}
                >
                  <HashIcon size={14} />
                  <span>{ch.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
