import { useState } from 'react';
import { teams } from '../../../data/mockData';
import { ChevronIcon, HashIcon } from '../../shared/icons';
import styles from './TeamsList.module.css';

export default function TeamsList() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ t1: true });

  const toggle = (id: string) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className={styles.list}>
      {teams.map(team => (
        <div key={team.id} className={styles.team}>
          <button className={styles.teamHeader} onClick={() => toggle(team.id)}>
            <span className={`${styles.chevron} ${expanded[team.id] ? styles.expanded : ''}`}>
              <ChevronIcon size={14} />
            </span>
            <span className={styles.teamIcon} style={{ backgroundColor: team.color }}>
              {team.name[0]}
            </span>
            <span className={styles.teamName}>{team.name}</span>
          </button>
          {expanded[team.id] && (
            <div className={styles.channels}>
              {team.channels.map(ch => (
                <button key={ch.id} className={styles.channel}>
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
