import Link from "next/link";

export const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2">
      <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center">
        <span className="text-primary-foreground font-serif font-bold text-xl">
          G
        </span>
      </div>
      <span className="font-serif text-2xl font-bold tracking-tighter hidden sm:inline-block text-foreground">
        GiftPoints
      </span>
    </Link>
  );
};
