import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { BarChart3, TrendingUp, Users, Download, Eye, Target, Clock, Award, Activity } from "lucide-react"

export function ReportsDashboard() {
  const kpis = [
    {
      title: "Participación General",
      value: "87%",
      change: "+5%",
      trend: "up",
      description: "Tasa de participación en eventos y proyectos",
    },
    {
      title: "Satisfacción (NPS)",
      value: "72",
      change: "+8",
      trend: "up",
      description: "Net Promoter Score promedio",
    },
    {
      title: "Proyectos Completados",
      value: "23",
      change: "+3",
      trend: "up",
      description: "Proyectos finalizados este trimestre",
    },
    {
      title: "Tiempo Promedio",
      value: "45 días",
      change: "-5 días",
      trend: "up",
      description: "Tiempo promedio de finalización de proyectos",
    },
  ]

  const companyMetrics = [
    {
      company: "TechCorp",
      members: 45,
      activeProjects: 8,
      participation: 92,
      satisfaction: 4.8,
      completedProjects: 12,
    },
    {
      company: "StartupXYZ",
      members: 28,
      activeProjects: 5,
      participation: 85,
      satisfaction: 4.6,
      completedProjects: 7,
    },
    {
      company: "CorpABC",
      members: 38,
      activeProjects: 6,
      participation: 78,
      satisfaction: 4.4,
      completedProjects: 9,
    },
    {
      company: "InnovaCorp",
      members: 22,
      activeProjects: 3,
      participation: 88,
      satisfaction: 4.7,
      completedProjects: 5,
    },
  ]

  const projectMetrics = [
    {
      project: "Pathfinder Q1 2024",
      participants: 35,
      completion: 75,
      satisfaction: 4.9,
      impact: "Alto",
      budget: "$50,000",
      roi: "245%",
    },
    {
      project: "Ilab Innovation Sprint",
      participants: 28,
      completion: 45,
      satisfaction: 4.6,
      impact: "Medio",
      budget: "$75,000",
      roi: "180%",
    },
    {
      project: "Activ Digital Transformation",
      participants: 42,
      completion: 90,
      satisfaction: 4.8,
      impact: "Alto",
      budget: "$120,000",
      roi: "320%",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Reportes y Métricas</h2>
          <p className="text-gray-600">Analiza el rendimiento y impacto de las iniciativas</p>
        </div>
        <div className="flex gap-2">
          <Select>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Período" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="current-month">Mes Actual</SelectItem>
              <SelectItem value="current-quarter">Trimestre Actual</SelectItem>
              <SelectItem value="current-year">Año Actual</SelectItem>
              <SelectItem value="custom">Personalizado</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      {/* KPIs Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{kpi.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className={`w-4 h-4 ${kpi.trend === "up" ? "text-green-600" : "text-red-600"}`} />
                    <span className={`text-sm ${kpi.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                      {kpi.change}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{kpi.description}</p>
                </div>
                <div className="p-3 rounded-full bg-blue-100">
                  <BarChart3 className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Resumen General</TabsTrigger>
          <TabsTrigger value="companies">Por Corporativo</TabsTrigger>
          <TabsTrigger value="projects">Por Proyecto</TabsTrigger>
          <TabsTrigger value="engagement">Engagement</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Participation Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Participación por Mes</CardTitle>
                <CardDescription>Evolución de la participación en los últimos 6 meses</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
                  <div className="text-center">
                    <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">Gráfico de participación</p>
                    <p className="text-sm text-gray-400">Integración con Google Looker Studio</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Project Status */}
            <Card>
              <CardHeader>
                <CardTitle>Estado de Proyectos</CardTitle>
                <CardDescription>Distribución actual de proyectos por estado</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <span className="text-sm">Completados</span>
                    </div>
                    <span className="font-medium">8 (35%)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                      <span className="text-sm">En progreso</span>
                    </div>
                    <span className="font-medium">12 (52%)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <span className="text-sm">Planificación</span>
                    </div>
                    <span className="font-medium">3 (13%)</span>
                  </div>
                  <div className="mt-4">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-green-500 via-blue-500 to-yellow-500 h-2 rounded-full"
                        style={{ width: "100%" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Actividad Reciente</CardTitle>
              <CardDescription>Últimas actividades y logros destacados</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3 rounded-lg bg-green-50 border border-green-200">
                  <div className="p-2 rounded-full bg-green-100">
                    <Award className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Proyecto Activ completado exitosamente</p>
                    <p className="text-sm text-gray-600">
                      CorpABC finalizó su transformación digital con un ROI del 320%
                    </p>
                    <p className="text-xs text-gray-500">Hace 2 días</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3 rounded-lg bg-blue-50 border border-blue-200">
                  <div className="p-2 rounded-full bg-blue-100">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Nuevo récord de participación</p>
                    <p className="text-sm text-gray-600">87% de participación en eventos del mes de marzo</p>
                    <p className="text-xs text-gray-500">Hace 1 semana</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3 rounded-lg bg-purple-50 border border-purple-200">
                  <div className="p-2 rounded-full bg-purple-100">
                    <Target className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Meta trimestral alcanzada</p>
                    <p className="text-sm text-gray-600">23 proyectos completados superando la meta de 20</p>
                    <p className="text-xs text-gray-500">Hace 2 semanas</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="companies" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Métricas por Corporativo</CardTitle>
              <CardDescription>Rendimiento y participación de cada organización</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {companyMetrics.map((company, index) => (
                  <div key={index} className="p-4 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-lg font-semibold text-gray-900">{company.company}</h4>
                      <Badge variant="outline">{company.members} miembros</Badge>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                      <div className="text-center">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 mx-auto mb-2">
                          <Target className="w-6 h-6 text-blue-600" />
                        </div>
                        <p className="text-2xl font-bold text-gray-900">{company.activeProjects}</p>
                        <p className="text-xs text-gray-600">Proyectos Activos</p>
                      </div>

                      <div className="text-center">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-green-100 mx-auto mb-2">
                          <Activity className="w-6 h-6 text-green-600" />
                        </div>
                        <p className="text-2xl font-bold text-gray-900">{company.participation}%</p>
                        <p className="text-xs text-gray-600">Participación</p>
                      </div>

                      <div className="text-center">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-yellow-100 mx-auto mb-2">
                          <Award className="w-6 h-6 text-yellow-600" />
                        </div>
                        <p className="text-2xl font-bold text-gray-900">{company.satisfaction}</p>
                        <p className="text-xs text-gray-600">Satisfacción</p>
                      </div>

                      <div className="text-center">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-purple-100 mx-auto mb-2">
                          <Clock className="w-6 h-6 text-purple-600" />
                        </div>
                        <p className="text-2xl font-bold text-gray-900">{company.completedProjects}</p>
                        <p className="text-xs text-gray-600">Completados</p>
                      </div>

                      <div className="text-center">
                        <Progress value={company.participation} className="w-full mb-2" />
                        <p className="text-xs text-gray-600">Progreso General</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="projects" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Métricas por Proyecto</CardTitle>
              <CardDescription>Rendimiento detallado de cada iniciativa</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {projectMetrics.map((project, index) => (
                  <div key={index} className="p-4 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-lg font-semibold text-gray-900">{project.project}</h4>
                      <div className="flex items-center gap-2">
                        <Badge variant={project.impact === "Alto" ? "default" : "secondary"}>
                          Impacto {project.impact}
                        </Badge>
                        <Badge variant="outline">{project.participants} participantes</Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-gray-900">{project.completion}%</p>
                        <p className="text-xs text-gray-600">Completado</p>
                        <Progress value={project.completion} className="w-full mt-1" />
                      </div>

                      <div className="text-center">
                        <p className="text-2xl font-bold text-gray-900">{project.satisfaction}</p>
                        <p className="text-xs text-gray-600">Satisfacción</p>
                        <div className="flex justify-center mt-1">
                          {[...Array(5)].map((_, i) => (
                            <div
                              key={i}
                              className={`w-2 h-2 rounded-full mx-0.5 ${
                                i < Math.floor(project.satisfaction) ? "bg-yellow-400" : "bg-gray-200"
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="text-center">
                        <p className="text-2xl font-bold text-gray-900">{project.budget}</p>
                        <p className="text-xs text-gray-600">Presupuesto</p>
                      </div>

                      <div className="text-center">
                        <p className="text-2xl font-bold text-green-600">{project.roi}</p>
                        <p className="text-xs text-gray-600">ROI</p>
                      </div>

                      <div className="text-center">
                        <p className="text-2xl font-bold text-gray-900">{project.participants}</p>
                        <p className="text-xs text-gray-600">Participantes</p>
                      </div>

                      <div className="text-center">
                        <Button size="sm" variant="outline" className="w-full">
                          Ver Detalles
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="engagement" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Engagement por Tipo de Evento</CardTitle>
                <CardDescription>Participación según el tipo de actividad</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Workshops</span>
                    <div className="flex items-center gap-2">
                      <Progress value={92} className="w-24" />
                      <span className="text-sm font-medium">92%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Demo Days</span>
                    <div className="flex items-center gap-2">
                      <Progress value={87} className="w-24" />
                      <span className="text-sm font-medium">87%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Masterclasses</span>
                    <div className="flex items-center gap-2">
                      <Progress value={78} className="w-24" />
                      <span className="text-sm font-medium">78%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Networking</span>
                    <div className="flex items-center gap-2">
                      <Progress value={95} className="w-24" />
                      <span className="text-sm font-medium">95%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Uso del Centro de Conocimiento</CardTitle>
                <CardDescription>Actividad en recursos y documentos</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4 text-blue-600" />
                      <span className="text-sm">Visualizaciones</span>
                    </div>
                    <span className="text-lg font-bold">8,923</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Download className="w-4 h-4 text-green-600" />
                      <span className="text-sm">Descargas</span>
                    </div>
                    <span className="text-lg font-bold">3,456</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-purple-600" />
                      <span className="text-sm">Usuarios Activos</span>
                    </div>
                    <span className="text-lg font-bold">247</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-orange-600" />
                      <span className="text-sm">Tiempo Promedio</span>
                    </div>
                    <span className="text-lg font-bold">12 min</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
