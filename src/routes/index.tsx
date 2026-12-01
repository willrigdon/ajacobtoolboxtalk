import { createFileRoute } from "@tanstack/react-router";
import { MeetingForm } from "@/components/toolbox/meeting-form";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <MeetingForm />;
}
