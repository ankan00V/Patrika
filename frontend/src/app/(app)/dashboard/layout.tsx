// Copyright (c) 2026 Ankan Ghosh
// All rights reserved.

import { DashboardShell } from "@/components/layout/DashboardShell";

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return <DashboardShell>{children}</DashboardShell>;
}
