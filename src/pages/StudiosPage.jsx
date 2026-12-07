import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createPortal } from 'react-dom';
import StudioForm from '../components/Studios/StudioForm';

import {
  fetchStudios,
  selectFetchStudiosError,
  selectIsFetchingStudios,
  selectStudios,
} from '../store/slices/studiosSlice';
import StudiosList from '../components/Studios/StudiosList';

function StudiosPage () {
  const dispatch = useDispatch();

  const studios = useSelector(selectStudios);
  const isFetching = useSelector(selectIsFetchingStudios);
  const fetchError = useSelector(selectFetchStudiosError);

  const [portalContainer, setPortalContainer] = useState(null);

  useEffect(() => {
    dispatch(fetchStudios());
    setPortalContainer(document.getElementById('service-panel-slot'));
  }, [dispatch]);

  return (
    <main>
      <h2>Studios List</h2>
      {isFetching && <p>Loading events...</p>}
      {fetchError && <p>{fetchError}</p>}
      {!isFetching && !fetchError && <StudiosList studios={studios} />}
      {portalContainer && createPortal(<StudioForm />, portalContainer)}
    </main>
  );
}

export default StudiosPage;
