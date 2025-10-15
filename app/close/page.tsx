"use client";

import { SignOutButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

export default function ClosePage() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Закрыть сессию</h1>
        <SignOutButton>
          <Button variant="destructive" size="lg">
            Выйти
          </Button>
        </SignOutButton>
      </div>
    </div>
  );
}