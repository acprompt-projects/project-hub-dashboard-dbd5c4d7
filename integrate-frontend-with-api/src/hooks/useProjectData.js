import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchProjects, fetchProjectTasks, fetchProjectMembers, fetchProjectProgress } from '../services/api';

const POLL_INTERVAL = 15000; // 15s

function mergeProjectDetails(project, tasks, members, progress) {
  return {
    ...project,
    tasks: tasks || [],
    members: members || [],
    progress: progress ?? project.progress ?? 0,
  };
}

export function useProjectData(projectId) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const intervalRef = useRef(null);
  const mountedRef = useRef(true);

  const load = useCallback(async () => {
    try {
      setError(null);
      const [project, tasks, members, progress] = await Promise.all([
        fetchProject(projectId),
        fetchProjectTasks(projectId),
        fetchProjectMembers(projectId),
        fetchProjectProgress(projectId),
      ]);
      if (mountedRef.current) {
        setData(mergeProjectDetails(project, tasks, members, progress));
        setLoading(false);
      }
    } catch (err) {
      if (mountedRef.current) {
        setError(err.message || 'Failed to load project data');
        setLoading(false);
      }
    }
  }, [projectId]);

  useEffect(() => {
    mountedRef.current = true;
    setLoading(true);
    load();
    intervalRef.current = setInterval(load, POLL_INTERVAL);
    return () => {
      mountedRef.current = false;
      clearInterval(intervalRef.current);
    };
  }, [load]);

  return { data, loading, error, reload: load };
}

export function useProjectsList() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const intervalRef = useRef(null);
  const mountedRef = useRef(true);

  const load = useCallback(async () => {
    try {
      setError(null);
      const list = await fetchProjects();
      if (mountedRef.current) {
        setProjects(list);
        setLoading(false);
      }
    } catch (err) {
      if (mountedRef.current) {
        setError(err.message || 'Failed to load projects');
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    setLoading(true);
    load();
    intervalRef.current = setInterval(load, POLL_INTERVAL);
    return () => {
      mountedRef.current = false;
      clearInterval(intervalRef.current);
    };
  }, [load]);

  return { projects, loading, error, reload: load };
}