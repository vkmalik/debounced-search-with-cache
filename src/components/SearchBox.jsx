import { useState, useEffect } from 'react';
import { useDebounce } from '../hooks/useDebounce';
import { useCachedSearch } from '../hooks/useCachedSearch';

export const SearchBox = () => {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 400);

  const { results, loading, cached, search } = useCachedSearch();

  useEffect(() => {
    search(debouncedQuery);
  }, [debouncedQuery]);

  return (
    <div style={{ width: '300px', margin: '40px auto' }}>
      <input
        className='search-input'
        placeholder='Search fruits...'
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {loading && <p>Loading…</p>}
      {cached && <p style={{ color: 'green' }}>(from cache)</p>}

      <ul className='search-results'>
        {results.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
};
