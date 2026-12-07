import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createPortal } from 'react-dom';

import StudioForm from '../components/Studios/StudioForm';
import StudiosList from '../components/Studios/StudiosList';
import Pagination from '../components/UI/Pagination/Pagination';
import { ITEMS_PER_PAGE } from '../constants/index';

import {
  fetchStudios,
  selectFetchStudiosError,
  selectIsFetchingStudios,
  selectStudios,
} from '../store/slices/studiosSlice';

function StudiosPage () {
  const dispatch = useDispatch();

  const studios = useSelector(selectStudios);
  const isFetching = useSelector(selectIsFetchingStudios);
  const fetchError = useSelector(selectFetchStudiosError);

  const [portalContainer, setPortalContainer] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(studios.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const visibleStudios = studios.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  useEffect(() => {
    dispatch(fetchStudios());
    setPortalContainer(document.getElementById('service-panel-slot'));
  }, [dispatch]);

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);
  console.log({
    currentPage,
    ITEMS_PER_PAGE,
    total: studios.length,
    visible: visibleStudios.length,
  });

  return (
    <>
      <h2>Studios List</h2>
      {isFetching && <p>Loading events...</p>}
      {fetchError && <p>{fetchError}</p>}
      {!isFetching && !fetchError && (
        <>
          <StudiosList studios={visibleStudios} />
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
