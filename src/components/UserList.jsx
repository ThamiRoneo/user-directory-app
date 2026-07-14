import { UserCard } from "./UserCard";

export function UserList({ users, isLoading, error }) {
  if (isLoading) {
    return (
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <li
            key={i}
            className="h-20 rounded-xl border border-slate-200 bg-surface animate-pulse"
          />
        ))}
      </ul>
    );
  }

  if (error) {
    return (
      <p className="text-center text-danger-600 bg-white border border-slate-200 rounded-lg py-8">
        Couldn't load users: {error}
      </p>
    );
  }

  if (users.length === 0) {
    return (
      <p className="text-center italic text-slate-500 py-12">No users found.</p>
    );
  }

  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </ul>
  );
}
