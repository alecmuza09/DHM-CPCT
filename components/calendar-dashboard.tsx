import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Clock, MapPin, Users, Plus, Search, Filter, ExternalLink } from "lucide-react"

export function CalendarDashboard() {
  const events = [
    {
      id: 1,
      title: "Workshop: AI en Recursos Humanos",
      description: "Explorando el futuro de RRHH con inteligencia artificial",
      date: "2024-03-15",
      time: "10:00 AM - 12:00 PM",
      location: "Sala de Conferencias A",
      type: "CHRO",
      attendees: 45,
      maxAttendees: 50,
      status: "Confirmado",
      rsvpStatus: "Asistirá",
      organizer: "Digital Hub",
      tags: ["AI", "RRHH", "Workshop"],
    },
    {
      id: 2,
      title: "Demo Day - Startups Q1",
      description: "Presentación de proyectos desarrollados en el primer trimestre",
      date: "2024-03-18",
      time: "2:00 PM - 5:00 PM",
      location: "Auditorio Principal",
      type: "CEO",
      attendees: 120,
      maxAttendees: 150,
      status: "Confirmado",
      rsvpStatus: "Pendiente",
      organizer: "Digital Hub",
      tags: ["Demo", "Startups", "Presentación"],
    },
    {
      id: 3,
      title: "Data Analytics Masterclass",
      description: "Técnicas avanzadas de análisis de datos para la toma de decisiones",
      date: "2024-03-20",
      time: "9:00 AM - 1:00 PM",
      location: "Lab de Innovación",
      type: "Data",
      attendees: 32,
      maxAttendees: 40,
      status: "Confirmado",
      rsvpStatus: "No asistirá",
      organizer: "TechCorp",
      tags: ["Data", "Analytics", "Masterclass"],
    },
    {
      id: 4,
      title: "Networking Session - Innovation Leaders",
      description: "Sesión de networking para líderes de innovación",
      date: "2024-03-22",
      time: "6:00 PM - 8:00 PM",
      location: "Terraza Digital Hub",
      type: "General",
      attendees: 85,
      maxAttendees: 100,
      status: "Confirmado",
      rsvpStatus: "Asistirá",
      organizer: "Digital Hub",
      tags: ["Networking", "Innovation", "Leaders"],
    },
  ]

  const getTypeColor = (type: string) => {
    switch (type) {
      case "CHRO":
        return "bg-purple-100 text-purple-800"
      case "CEO":
        return "bg-blue-100 text-blue-800"
      case "Data":
        return "bg-green-100 text-green-800"
      case "General":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getRSVPColor = (status: string) => {
    switch (status) {
      case "Asistirá":
        return "bg-green-100 text-green-800"
      case "No asistirá":
        return "bg-red-100 text-red-800"
      case "Pendiente":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Calendario de Eventos</h2>
          <p className="text-gray-600">Gestiona tu participación en eventos y actividades</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Crear Evento
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-blue-100">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">8</p>
                <p className="text-sm text-gray-600">Eventos Este Mes</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-green-100">
                <Users className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">5</p>
                <p className="text-sm text-gray-600">Confirmados</p>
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
                <p className="text-2xl font-bold text-gray-900">2</p>
                <p className="text-sm text-gray-600">Pendientes RSVP</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-purple-100">
                <MapPin className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">87%</p>
                <p className="text-sm text-gray-600">Tasa de Asistencia</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="upcoming" className="space-y-4">
        <TabsList>
          <TabsTrigger value="upcoming">Próximos Eventos</TabsTrigger>
          <TabsTrigger value="my-events">Mis Eventos</TabsTrigger>
          <TabsTrigger value="calendar">Vista Calendario</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input placeholder="Buscar eventos..." className="pl-10" />
                </div>
                <Select>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Tipo de Evento" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="chro">CHRO</SelectItem>
                    <SelectItem value="ceo">CEO</SelectItem>
                    <SelectItem value="data">Data</SelectItem>
                    <SelectItem value="general">General</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Organizador" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="digital-hub">Digital Hub</SelectItem>
                    <SelectItem value="techcorp">TechCorp</SelectItem>
                    <SelectItem value="startupxyz">StartupXYZ</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Filtros
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Events List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {events.map((event) => (
              <Card key={event.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-lg">{event.title}</CardTitle>
                      <CardDescription className="text-sm">{event.description}</CardDescription>
                    </div>
                    <Badge className={getTypeColor(event.type)}>{event.type}</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getRSVPColor(event.rsvpStatus)}>{event.rsvpStatus}</Badge>
                    <span className="text-xs text-gray-500">por {event.organizer}</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Event Details */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {new Date(event.date).toLocaleDateString("es-ES", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Users className="w-4 h-4" />
                      <span>
                        {event.attendees}/{event.maxAttendees} asistentes
                      </span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1">
                    {event.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    {event.rsvpStatus === "Pendiente" ? (
                      <>
                        <Button size="sm" className="flex-1">
                          Confirmar Asistencia
                        </Button>
                        <Button size="sm" variant="outline">
                          No Asistiré
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button size="sm" variant="outline" className="flex-1">
                          Ver en Luma
                          <ExternalLink className="w-4 h-4 ml-1" />
                        </Button>
                        <Button size="sm" variant="outline">
                          Cambiar RSVP
                        </Button>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="my-events" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Mis Eventos</CardTitle>
              <CardDescription>Eventos a los que has confirmado asistencia</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {events
                  .filter((event) => event.rsvpStatus === "Asistirá")
                  .map((event) => (
                    <div
                      key={event.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-green-200 bg-green-50"
                    >
                      <div>
                        <h4 className="font-medium text-gray-900">{event.title}</h4>
                        <p className="text-sm text-gray-600">{event.description}</p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                          <span>{new Date(event.date).toLocaleDateString("es-ES")}</span>
                          <span>{event.time}</span>
                          <span>{event.location}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline">
                          Ver Detalles
                        </Button>
                        <Button size="sm" variant="outline">
                          Cancelar
                        </Button>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calendar" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Vista Calendario</CardTitle>
              <CardDescription>Vista mensual de todos los eventos</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-96 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
                <div className="text-center">
                  <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Vista de calendario interactiva</p>
                  <p className="text-sm text-gray-400">Integración con calendario pendiente</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
