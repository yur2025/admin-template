"use client";
import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useShell } from "@/context/ShellContext";
import { LoadingScreen } from "@/components/common/loading-screen";

export default function HandshakePage() {
  const { state } = useShell();
  const router = useRouter();
  const searchParams = useSearchParams();
  console.log("Shell State:", state);
  useEffect(() => {
    console.log(
      "Evaluando redirección desde HandshakePage, isReady:",
      state.isReady
    );
    if (state.isReady) {
      const redirectTo = searchParams.get("redirect") || "/admin/templates";
      router.replace(redirectTo);
    }
  }, [state.isReady, router, searchParams]);

  return (
    <div className="flex items-center justify-center h-screen">
      <LoadingScreen />
    </div>
  );
}
