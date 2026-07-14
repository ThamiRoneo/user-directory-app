import { useEffect, useState } from "react";

const API_URL = "https://jsonplaceholder.typicode.com/users";

/**
 * Fetches the user list once on mount.
 * Exposes loading/error state.
 */
export function useUsers() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function fetchUsers() {
      try {
        setIsLoading(true);
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data = await response.json();
        if (!ignore) {
          setUsers(data);
          setError(null);
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    fetchUsers();

    return () => {
      ignore = true;
    };
  }, []);

  return { users, setUsers, isLoading, error };
}
