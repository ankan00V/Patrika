// Copyright (c) 2026 Ankan Ghosh
// All rights reserved.

import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-4 py-10">
      <Suspense>
        <LoginForm />
      </Suspense>
    </main>
  );
}
