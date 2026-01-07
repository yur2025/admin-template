import "../../styles/globals_.css";
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center p-4  from-background via-background to-primary/5">
      <div className="w-full max-w-md">{children}</div>
    </main>
  );
}
