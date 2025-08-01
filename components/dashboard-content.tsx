import { OverviewDashboard } from "@/components/overview-dashboard"
import { ProjectsDashboard } from "@/components/projects-dashboard"
import { MembersDashboard } from "@/components/members-dashboard"
import { CalendarDashboard } from "@/components/calendar-dashboard"
import { KnowledgeDashboard } from "@/components/knowledge-dashboard"
import { ReportsDashboard } from "@/components/reports-dashboard"

interface DashboardContentProps {
  activeView: string
}

export function DashboardContent({ activeView }: DashboardContentProps) {
  switch (activeView) {
    case "overview":
      return <OverviewDashboard />
    case "projects":
      return <ProjectsDashboard />
    case "members":
      return <MembersDashboard />
    case "calendar":
      return <CalendarDashboard />
    case "knowledge":
      return <KnowledgeDashboard />
    case "reports":
      return <ReportsDashboard />
    default:
      return <OverviewDashboard />
  }
}
