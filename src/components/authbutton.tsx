"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { LogIn, LogOut } from "lucide-react";
import { Button } from "./ui/button";

export default function Authbutton() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <Button disabled>Loading...</Button>;
  }

  if (session) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={() => signOut({ callbackUrl: "/" })}
      >
        <LogOut className="mr-2" /> Logout
      </Button>
    );
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() =>
        signIn("google", {
          callbackUrl: "/",
          prompt: "select_account",
        })
      }
    >
      <LogIn className="mr-2" /> Sign In with Google
    </Button>
  );
}
