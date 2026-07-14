import { getInitials, getAvatarColor } from "../utils/avatar";

export function UserCard({ user }) {
  const initials = getInitials(user.name);
  const { bg, text } = getAvatarColor(user.name);

  return (
    <li
      className="flex items-start gap-4 rounded-xl border border-slate-200 bg-surface p-4
                 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
    >
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold"
        style={{ backgroundColor: bg, color: text }}
        aria-hidden="true"
      >
        {initials}
      </div>

      <div className="min-w-0">
        <p className="font-display font-semibold text-navy-900 truncate">{user.name}</p>
        <p className="font-mono text-xs text-teal-600 truncate">{user.email}</p>
        <p className="text-sm text-slate-500 truncate">{user.company?.name}</p>
      </div>
    </li>
  );
}
