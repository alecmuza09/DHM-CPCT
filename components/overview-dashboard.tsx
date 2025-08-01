import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, Calendar, Target, TrendingUp, Clock, CheckCircle, AlertCircle, ArrowRight } from "lucide-react"

export function OverviewDashboard() {
  const stats = [
    {
      title: "Miembros Activos",
      value: "247",
      change: "+12%",
      icon: Users,
      color: "text-blue-600",
    },
    {
      title: "Eventos Este Mes",
      value: "8",
      change: "+3",
      icon: Calendar,
      color: "text-green-600",
    },
    {
      title: "Proyectos Activos",
      value: "15",
      change: "2 nuevos",
      icon: Target,
      color: "text-purple-600",
    },
    {
      title: "Tasa de Participación",
      value: "87%",
      change: "+5%",
      icon: TrendingUp,
      color: "text-orange-600",
    },
  ]

  const projects = [
    {
      name: "Pathfinder Q1 2024",
      company: "TechCorp",
      progress: 75,
      status: "En progreso",
      dueDate: "15 Mar 2024",
      priority: "Alta",
    },
    {
      name: "Ilab Innovation Sprint",
      company: "StartupXYZ",
      progress: 45,
      status: "En progreso",
      dueDate: "28 Mar 2024",
      priority: "Media",
    },
    {
      name: "Activ Digital Transformation",
      company: "CorpABC",
      progress: 90,
      status: "Casi completo",
      dueDate: "10 Mar 2024",
      priority: "Alta",
    },
  ]

  const upcomingEvents = [
    {
      title: "Workshop: AI en Recursos Humanos",
      date: "Mañana, 10:00 AM",
      attendees: 45,
      type: "CHRO",
    },
    {
      title: "Demo Day - Startups Q1",
      date: "15 Mar, 2:00 PM",
      attendees: 120,
      type: "CEO",
    },
    {
      title: "Data Analytics Masterclass",
      date: "18 Mar, 9:00 AM",
      attendees: 32,
      type: "Data",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-green-600">{stat.change}</p>
                </div>
                <div className={`p-3 rounded-full bg-gray-100 ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Projects */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Proyectos Activos
              <Button variant="ghost" size="sm">
                Ver todos <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </CardTitle>
            <CardDescription>Estado actual de los proyectos en tu corporativo</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {projects.map((project, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">{project.name}</h4>
                    <p className="text-sm text-gray-500">{project.company}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant={project.priority === "Alta" ? "destructive" : "secondary"} className="mb-1">
                      {project.priority}
                    </Badge>
                    <p className="text-xs text-gray-500">{project.dueDate}</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">{project.status}</span>
                    <span className="font-medium">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Próximos Eventos
              <Button variant="ghost" size="sm">
                Ver calendario <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </CardTitle>
            <CardDescription>Eventos relevantes para tu perfil</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50">
                <div className="p-2 rounded-full bg-blue-100">
                  <Calendar className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-gray-900">{event.title}</h4>
                  <p className="text-sm text-gray-500">{event.date}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">
                      {event.type}
                    </Badge>
                    <span className="text-xs text-gray-500">{event.attendees} asistentes</span>
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  RSVP
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Action Items */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-orange-500" />
            Acciones Pendientes
          </CardTitle>
          <CardDescription>Tareas que requieren tu atención</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg border border-orange-200 bg-orange-50">
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-orange-600" />
                <div>
                  <p className="font-medium text-gray-900">Revisar entregables Pathfinder</p>
                  <p className="text-sm text-gray-600">Vence en 2 días</p>
                </div>
              </div>
              <Button size="sm">Revisar</Button>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg border border-blue-200 bg-blue-50">
              <div className="flex items-center gap-3">
                <Users className="w-4 h-4 text-blue-600" />
                <div>
                  <p className="font-medium text-gray-900">Validar nuevos miembros</p>
                  <p className="text-sm text-gray-600">3 solicitudes pendientes</p>
                </div>
              </div>
              <Button size="sm" variant="outline">
                Validar
              </Button>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg border border-green-200 bg-green-50">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <div>
                  <p className="font-medium text-gray-900">Completar evaluación Q1</p>
                  <p className="text-sm text-gray-600">Disponible hasta el 31 de marzo</p>
                </div>
              </div>
              <Button size="sm" variant="outline">
                Completar
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
