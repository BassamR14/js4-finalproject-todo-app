// Header.jsx
import LogoutButton from "./LogoutButton";

export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-accent/40 bg-surface px-6 py-4">
      <h1 className="text-xl font-bold">Todo or not Todo!</h1>
      <LogoutButton />
    </header>
  );
}
