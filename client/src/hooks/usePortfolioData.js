import { useCallback, useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import { FALLBACK_PROFILE, FALLBACK_PROJECTS } from '../data/fallbackData.js';

export function usePortfolioData() {
  const [profile, setProfile] = useState(FALLBACK_PROFILE);
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [profileRes, projectsRes] = await Promise.all([
        api.getProfile(),
        api.getProjects(),
      ]);
      if (profileRes?.data) {
        setProfile(profileRes.data);
      }
      if (Array.isArray(projectsRes?.data) && projectsRes.data.length > 0) {
        setProjects(projectsRes.data);
      }
      setUsingFallback(false);
    } catch {
      // Backend or MongoDB not connected yet — gracefully display real local portfolio data
      setProfile(FALLBACK_PROFILE);
      setProjects(FALLBACK_PROJECTS);
      setUsingFallback(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { profile, projects, loading, usingFallback, retry: fetchData };
}
