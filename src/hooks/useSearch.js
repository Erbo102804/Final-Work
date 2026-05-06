import { useDispatch, useSelector } from 'react-redux';
import { setSearchQuery, setStatusFilter } from '../redux/slices/clientsSlice.js';

export const useSearch = () => {
  const dispatch = useDispatch();
  const { searchQuery, statusFilter } = useSelector((s) => s.clients);
  return {
    searchQuery,
    statusFilter,
    handleSearch: (q) => dispatch(setSearchQuery(q)),
    handleFilter: (s) => dispatch(setStatusFilter(s)),
  };
};
