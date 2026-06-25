import { TopNav } from "./TopNav";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <main className="pt-14 min-h-screen">
        {children}
      </main>
    </div>
  );
}
