// Generates a stable initials + color pair for a user's name.

const PALETTE = [
  { bg: "#1B2A4A", text: "#FFFFFF" }, // navy
  { bg: "#24806F", text: "#FFFFFF" }, // teal
  { bg: "#C0392B", text: "#FFFFFF" }, // brick
  { bg: "#8B5E34", text: "#FFFFFF" }, // clay
  { bg: "#3A4F7A", text: "#FFFFFF" }, // slate blue
  { bg: "#2F9E8F", text: "#FFFFFF" }, // light teal
];

export function getInitials(name = "") {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

export function getAvatarColor(name = "") {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % PALETTE.length;
  return PALETTE[index];
}
