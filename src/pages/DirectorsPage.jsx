import DirectorsList from '../components/Directors/DirectorsList';
import styles from './DirectorsPage.module.sass';
import { createPortal } from 'react-dom';
import DirectorForm from '../components/Forms/DirectorForm';
import { useEffect, useState } from 'react';


function DirectorsPage () {

const [portalContainer, setPortalContainer] = useState(null);

useEffect(()=>{
setPortalContainer(document.getElementById('service-panel-slot'))
}, [])

  return (
    <>
      <h2 className={styles.header}>Directors</h2>
      <DirectorsList />
      {portalContainer && createPortal(<DirectorForm />, portalContainer)}
    </>
  );
}

export default DirectorsPage;
