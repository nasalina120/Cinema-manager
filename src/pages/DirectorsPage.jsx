import DirectorsList from '../components/Directors/DirectorsList';
import styles from './DirectorsPage.module.sass';

function DirectorsPage () {
  return (
    <>
      <h2 className={styles.header}>Directors</h2>
      <DirectorsList />
    </>
  );
}

export default DirectorsPage;
