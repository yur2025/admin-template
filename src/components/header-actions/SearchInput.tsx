"use client";
import { Search } from "lucide-react";
import { Input } from "../ui/input";
import { useRef } from "react";
import { usePathname, useSearchParams, useRouter } from "next/navigation";

export const SearchInput = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const query = searchParams.get("query") || "";
  const handleSearch = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter") return;
    const query = inputRef.current?.value;
    const newSearchParams = new URLSearchParams();
    if (!query) {
      newSearchParams.delete("query");
    } else {
      newSearchParams.set("query", inputRef.current!.value);
    }
    const search = newSearchParams.toString();
    const newQuery = search ? `?${search}` : "";
    router.push(`${pathname}${newQuery}`);
  };
  return (
    <div className="hidden md:flex items-center space-x-2">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          ref={inputRef}
          placeholder="Buscar productos..."
          className="pl-9 w-64 h-9 bg-white"
          onKeyDown={(e) => handleSearch(e)}
          defaultValue={query}
        />
      </div>
    </div>
  );
};
