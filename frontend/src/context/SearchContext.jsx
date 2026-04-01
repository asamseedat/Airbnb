import { createContext, useContext, useState } from 'react';
import api from '../services/api';

const SearchContext = createContext(null);

export function SearchProvider({ children }) {
  const [searchParams, setSearchParams] = useState({
    location: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
  });
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchAccommodations = async (params) => {
    setLoading(true);
    try {
      const queryParams = {};
      if (params?.location || searchParams.location) {
        queryParams.location = params?.location || searchParams.location;
      }
      if (params?.checkIn || searchParams.checkIn) {
        queryParams.checkIn = params?.checkIn || searchParams.checkIn;
      }
      if (params?.checkOut || searchParams.checkOut) {
        queryParams.checkOut = params?.checkOut || searchParams.checkOut;
      }
      if (params?.guests || searchParams.guests) {
        queryParams.guests = params?.guests || searchParams.guests;
      }

      const response = await api.get('/accommodations/filter', { params: queryParams });
      const data = Array.isArray(response.data) ? response.data : response.data.accommodations || [];
      setResults(data);
      return data;
    } catch (error) {
      console.error('Search failed:', error);
      setResults([]);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return (
    <SearchContext.Provider
      value={{
        searchParams,
        setSearchParams,
        results,
        searchAccommodations,
        loading,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
}

export default SearchContext;
