import React from 'react';
import StudioItem from './StudioItem';
import styles from './StudiosList.module.sass';

export default function StudiosList ({ studios }) {
  if (!studios.length) {
    return <p>No studios found.</p>;
  }

  return (
    <ul className={styles.list}>
      {studios.map(studio => (
        <StudioItem key={studio.id} studio={studio} />
      ))}
    </ul>
  );
}
