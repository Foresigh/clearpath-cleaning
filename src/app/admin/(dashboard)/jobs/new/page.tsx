import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin-session";
import { JobForm } from "../../../_components/JobForm";
import { btn, PageHeader, Panel } from "../../../_components/ui";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "New job" };

export default async function NewJobPage() {
  await requireAdmin();
  return (
    <>
      <PageHeader
        title="New job"
        eyebrow="Jobs — New posting"
        image="/photography/process-01.jpg"
        description="The URL is generated from the title and stays fixed after creation."
        actions={
          <Link href="/admin/jobs" className={btn.secondary}>
            Back to jobs
          </Link>
        }
      />
      <Panel>
        <JobForm />
      </Panel>
    </>
  );
}
