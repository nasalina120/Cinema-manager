import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createPortal } from 'react-dom';

import StudioForm from '../components/Studios/StudioForm';
import StudiosList from '../components/Studios/StudiosList';
import { usePagination } from '../hooks/usePagination';

import {
  fetchStudios,
  selectFetchStudiosError,
  selectIsFetchingStudios,
  selectStudios,
} from '../store/slices/studiosSlice';
import Pagination from '../components/UI/Pagination/Pagination';

function StudiosPage () {
  const dispatch = useDispatch();

  const studios = useSelector(selectStudios);
  const isFetching = useSelector(selectIsFetchingStudios);
  const fetchError = useSelector(selectFetchStudiosError);

  const [portalContainer, setPortalContainer] = useState(null);
  const { currentPage, setCurrentPage, totalPages, visibleItems } =
    usePagination(studios);

  useEffect(() => {
    dispatch(fetchStudios());
    setPortalContainer(document.getElementById('service-panel-slot'));
  }, [dispatch]);

  return (
    <>
      <h2>Studios List</h2>
      {isFetching && <p>Loading events...</p>}
      {fetchError && <p>{fetchError}</p>}
      {!isFetching && !fetchError && (
        <>
          <StudiosList studios={visibleItems} />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
      {portalContainer && createPortal(<StudioForm />, portalContainer)}
    </>
  );
}

export default StudiosPage;
