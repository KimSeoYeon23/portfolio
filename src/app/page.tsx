import { CareerArchive } from "@/components/workbench/CareerArchive";
import { ProjectStage } from "@/components/workbench/ProjectStage";
import { TelemetryStrip } from "@/components/workbench/TelemetryStrip";
import { WorkbenchFooter } from "@/components/workbench/WorkbenchFooter";
import { WorkbenchHero } from "@/components/workbench/WorkbenchHero";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <TelemetryStrip />
      <main className="flex flex-1 flex-col">
        <WorkbenchHero />
        <ProjectStage />
        <CareerArchive />
      </main>
      <WorkbenchFooter />
    </div>
  );
}
