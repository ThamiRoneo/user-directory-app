import { useMemo, useState } from "react";
import { useUsers } from "./hooks/useUsers";
import { SearchBar } from "./components/SearchBar";
import { UserList } from "./components/UserList";
import { AddUserForm } from "./components/AddUserForm";

function App() {
  const { users, setUsers, isLoading, error } = useUsers();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredUsers = useMemo(() => {
    if (!searchTerm) return users;
    return users.filter(user =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [users, searchTerm]);

  const handleAddUser = (newUser) => {
    setUsers([newUser, ...users]);
  };

  return (
    <div className="min-h-screen bg-bg">
      <header className="border-b border-slate-200 bg-surface">
        <div className="mx-auto max-w-5xl px-4 py-6">
          <h1 className="font-display text-2xl font-bold text-navy-900">
            User Directory
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Fetched live from JSONPlaceholder — search updates as you type.
          </p>
        </div>
      </header>

          <main className="mx-auto max-w-5xl px-4 py-8 space-y-6">
              <AddUserForm onAddUser={handleAddUser} />
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        <UserList users={filteredUsers} isLoading={isLoading} error={error} />
      </main>
    </div>
  );

}

export default App;
