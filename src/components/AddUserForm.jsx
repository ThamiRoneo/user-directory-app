import { useState } from "react";

export function AddUserForm({ onAddUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    onAddUser({
      id: `local-${Date.now()}`, // temp id, since we're not persisting to the API
      name: name.trim(),
      email: email.trim(),
      company: { name: "Added locally" },
    });

    setName("");
    setEmail("");
  }

  const inputClasses =
    "w-full rounded-lg border border-slate-300 bg-surface px-3 py-2.5 text-sm font-body " +
    "text-navy-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 " +
    "focus:ring-teal-500 focus:border-teal-500 transition-shadow";

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-3 rounded-xl border border-slate-200 bg-surface p-4"
    >
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Full name"
        aria-label="New user's name"
        required
        className={inputClasses}
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email address"
        aria-label="New user's email"
        required
        className={inputClasses}
      />
      <button
        type="submit"
        className="shrink-0 rounded-lg bg-navy-700 px-5 py-2.5 text-sm font-display font-semibold
                   text-white hover:bg-navy-900 focus:outline-none focus:ring-2 focus:ring-teal-500
                   transition-colors"
      >
        Add user
      </button>
    </form>
  );
}
