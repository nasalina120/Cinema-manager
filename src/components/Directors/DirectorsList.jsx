import { connect } from 'react-redux';
import { useEffect } from 'react';

import { getDirectorsThunk } from '../../store/slices/directorsSlice';
import styles from './DirectorsList.module.sass';

const DEFAULT_AVATAR = '/images/directors/NoAvatar.jpg';

function DirectorsList ({ directors, isFetching, error, getDirectors }) {
  useEffect(() => {
    getDirectors();
  }, []);

  if (error) {
    return <div className={styles.message}>Не вдалося завантажити режисерів</div>;
  }

  if (isFetching) {
    return <div className={styles.message}>Завантаження...</div>;
  }

  return (
    <ul className={styles.list}>
      {directors.map(d => (
        <li key={d.id} className={styles.card}>
          <div className={styles.imgWrapper}>
            <img
              className={styles.img}
              src={d.img || DEFAULT_AVATAR}
              alt={d.full_name}
              onError={e => { e.currentTarget.src = DEFAULT_AVATAR; }}
            />
          </div>
          <div className={styles.info}>
            <h3 className={styles.name}>{d.full_name}</h3>
            {d.birth_date && (
              <p className={styles.year}>
                {new Date(d.birth_date).getFullYear()}
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

const mapStateToProps = ({ directors }) => directors;
const mapDispatchToProps = dispatch => ({
  getDirectors: () => dispatch(getDirectorsThunk()),
});

export default connect(mapStateToProps, mapDispatchToProps)(DirectorsList);