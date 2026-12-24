// Copyright (c) 2026 Ankan Ghosh
// All rights reserved.

import { redirect } from "next/navigation";

export default function DashboardIndex() {
  redirect("/dashboard/scheduled");
}
