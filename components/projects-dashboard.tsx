import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, Plus, Calendar, Users, Target, Clock, CheckCircle2, AlertTriangle } from "lucide-react"

export function ProjectsDashboard() {
  const projects = [
    {
      id: 1,
      name: "Pathfinder Q1 2024",
      description: "Programa de aceleración para identificar oportunidades de innovación",
      company: "TechCorp",
      initiative: "Pathfinder",
      progress: 75,
      status: "En progreso",
      startDate: "01 Ene 2024",
      endDate: "31 Mar 2024",
      team: 8,
      budget: "$50,000",
      priority: "Alta",
      milestones: [
        { name: "Kick-off", completed: true },
        { name: "Research Phase", completed: true },
        { name: "Prototype", completed: false },
        { name: "Testing", completed: false },
      ],
    },
    {
      id: 2,
      name: "Ilab Innovation Sprint",
      description: "Laboratorio de innovación para desarrollo de nuevos productos",
      company: "StartupXYZ",
      initiative: "Ilab",
      progress: 45,
      status: "En progreso",
      startDate: "15 Feb 2024",
      endDate: "15 May 2024",
      team: 12,
      budget: "$75,000",
      priority: "Media",
      milestones: [
        { name: "Ideation", completed: true },
        { name: "Validation", completed: false },
        { name: "Development", completed: false },
        { name: "Launch", completed: false },
      ],
    },
    {
      id: 3,
      name: "Activ Digital Transformation",
      description: "Transformación digital integral de procesos corporativos",
      company: "CorpABC",
      initiative: "Activ",
      progress: 90,
      status: "Casi completo",
      startDate: "01 Nov 2023",
      endDate: "31 Mar 2024",
      team: 15,
      budget: "$120,000",
      priority: "Alta",
      milestones: [
        { name: "Assessment", completed: true },
        { name: "Strategy", completed: true },
        { name: "Implementation", completed: true },
        { name: "Optimization", completed: false },
      ],
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completado":
        return "bg-green-100 text-green-800"
      case "En progreso":
        return "bg-blue-100 text-blue-800"
      case "Casi completo":
        return "bg-yellow-100 text-yellow-800"
      case "Pausado":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Alta":
        return "bg-red-100 text-red-800"
      case "Media":
        return "bg-yellow-100 text-yellow-800"
      case "Baja":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Proyectos</h2>
          <p className="text-gray-600">Gestiona y da seguimiento a todos los proyectos activos</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Nuevo Proyecto
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input placeholder="Buscar proyectos..." className="pl-10" />
            </div>
            <Select>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Iniciativa" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="pathfinder">Pathfinder</SelectItem>
                <SelectItem value="ilab">Ilab</SelectItem>
                <SelectItem value="activ">Activ</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="progress">En progreso</SelectItem>
                <SelectItem value="completed">Completado</SelectItem>
                <SelectItem value="paused">Pausado</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filtros
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Card key={project.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg">{project.name}</CardTitle>
                  <CardDescription className="text-sm">{project.description}</CardDescription>
                </div>
                <Badge className={getPriorityColor(project.priority)}>{project.priority}</Badge>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline">{project.initiative}</Badge>
                <Badge className={getStatusColor(project.status)}>{project.status}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Progress */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Progreso</span>
                  <span className="font-medium">{project.progress}%</span>
                </div>
                <Progress value={project.progress} className="h-2" />
              </div>

              {/* Milestones */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-gray-900">Hitos</h4>
                <div className="space-y-1">
                  {project.milestones.map((milestone, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      {milestone.completed ? (
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
                      )}
                      <span className={milestone.completed ? "text-gray-900" : "text-gray-500"}>{milestone.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Project Details */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{project.endDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{project.team} miembros</span>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button size="sm" className="flex-1">
                  Ver Detalles
                </Button>
                <Button size="sm" variant="outline">
                  Editar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-blue-100">
                <Target className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">15</p>
                <p className="text-sm text-gray-600">Proyectos Activos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-green-100">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">8</p>
                <p className="text-sm text-gray-600">Completados</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-yellow-100">
                <Clock className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">3</p>
                <p className="text-sm text-gray-600">Próximos a Vencer</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-red-100">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">2</p>
                <p className="text-sm text-gray-600">Requieren Atención</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
