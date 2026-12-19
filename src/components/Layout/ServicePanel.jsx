import DirectorForm from '../Forms/DirectorForm';
import styles from './ServicePanel.module.sass';

function ServicePanel () {
  return (
    <aside className={styles.servicePanel}>
      <h3>Service</h3>
      <div id='service-panel-slot' />
    </aside>
  );
}

export default ServicePanel;
