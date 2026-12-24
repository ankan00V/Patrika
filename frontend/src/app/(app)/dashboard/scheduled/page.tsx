// Copyright (c) 2026 Ankan Ghosh
// All rights reserved.

import type { Metadata } from "next";
import { EmailList } from "@/components/emails/EmailList";

export const metadata: Metadata = { title: "Scheduled" };

export default function ScheduledPage() {
  return <EmailList tab="scheduled" />;
}
