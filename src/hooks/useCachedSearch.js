import { useState, useRef } from 'react';
import { mockSearchApi } from '../utils/mockApi';

export const useCachedSearch = () => {
  const cache = useRef({});
  const activeRequest = useRef(null);

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [cached, setCached] = useState(false);

  const search = async (query) => {
    if (!query) {
      setResults([]);
      setCached(false);
      return;
    }

    // Return cached result instantly
    if (cache.current[query]) {
      setResults(cache.current[query]);
      setCached(true);
      return;
    }

    setLoading(true);
    setCached(false);

    const reqId = Symbol('request');
    activeRequest.current = reqId;

    const data = await mockSearchApi(query);

    // Prevent race condition (ignore older requests)
    if (activeRequest.current !== reqId) return;

    cache.current[query] = data;
    setResults(data);
    setLoading(false);
  };

  return { results, loading, cached, search };
};
