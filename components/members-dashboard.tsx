import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Filter, Plus, Mail, Building2, UserCheck, Clock, MoreHorizontal } from "lucide-react"

export function MembersDashboard() {
  const members = [
    {
      id: 1,
      name: "Ana García",
      email: "ana.garcia@techcorp.com",
      company: "TechCorp",
      role: "Champion",
      department: "Innovation",
      joinDate: "15 Ene 2024",
      status: "Activo",
      avatar: "/placeholder.svg?height=40&width=40",
      projects: ["Pathfinder Q1", "Digital Strategy"],
      lastActivity: "Hace 2 horas",
    },
    {
      id: 2,
      name: "Carlos Mendoza",
      email: "carlos.mendoza@startupxyz.com",
      company: "StartupXYZ",
      role: "Miembro",
      department: "Product",
      joinDate: "22 Feb 2024",
      status: "Activo",
      avatar: "/placeholder.svg?height=40&width=40",
      projects: ["Ilab Sprint"],
      lastActivity: "Hace 1 día",
    },
    {
      id: 3,
      name: "María López",
      email: "maria.lopez@corpabc.com",
      company: "CorpABC",
      role: "Champion",
      department: "HR",
      joinDate: "08 Mar 2024",
      status: "Pendiente",
      avatar: "/placeholder.svg?height=40&width=40",
      projects: [],
      lastActivity: "Nunca",
    },
    {
      id: 4,
      name: "Roberto Silva",
      email: "roberto.silva@techcorp.com",
      company: "TechCorp",
      role: "Miembro",
      department: "Engineering",
      joinDate: "12 Mar 2024",
      status: "Activo",
      avatar: "/placeholder.svg?height=40&width=40",
      projects: ["Pathfinder Q1"],
      lastActivity: "Hace 3 horas",
    },
  ]

  const pendingRequests = [
    {
      id: 1,
      name: "Laura Fernández",
      email: "laura.fernandez@newcorp.com",
      company: "NewCorp",
      requestDate: "Hace 2 días",
      requestedBy: "Ana García",
    },
    {
      id: 2,
      name: "Diego Ruiz",
      email: "diego.ruiz@techcorp.com",
      company: "TechCorp",
      requestDate: "Hace 1 día",
      requestedBy: "Ana García",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Activo":
        return "bg-green-100 text-green-800"
      case "Inactivo":
        return "bg-gray-100 text-gray-800"
      case "Pendiente":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Administrador":
        return "bg-purple-100 text-purple-800"
      case "Champion":
        return "bg-blue-100 text-blue-800"
      case "Miembro":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Miembros</h2>
          <p className="text-gray-600">Gestiona los miembros de tu organización</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Invitar Miembro
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-blue-100">
                <UserCheck className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">247</p>
                <p className="text-sm text-gray-600">Miembros Activos</p>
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
                <p className="text-2xl font-bold text-gray-900">12</p>
                <p className="text-sm text-gray-600">Solicitudes Pendientes</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-green-100">
                <Building2 className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">15</p>
                <p className="text-sm text-gray-600">Corporativos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-purple-100">
                <UserCheck className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">28</p>
                <p className="text-sm text-gray-600">Champions</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="members" className="space-y-4">
        <TabsList>
          <TabsTrigger value="members">Miembros</TabsTrigger>
          <TabsTrigger value="pending">Solicitudes Pendientes</TabsTrigger>
        </TabsList>

        <TabsContent value="members" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input placeholder="Buscar miembros..." className="pl-10" />
                </div>
                <Select>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Corporativo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="techcorp">TechCorp</SelectItem>
                    <SelectItem value="startupxyz">StartupXYZ</SelectItem>
                    <SelectItem value="corpabc">CorpABC</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Rol" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="admin">Administrador</SelectItem>
                    <SelectItem value="champion">Champion</SelectItem>
                    <SelectItem value="member">Miembro</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Filtros
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Members List */}
          <Card>
            <CardHeader>
              <CardTitle>Lista de Miembros</CardTitle>
              <CardDescription>Gestiona los miembros de tu organización</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {members.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-4">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={member.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-medium text-gray-900">{member.name}</h4>
                        <p className="text-sm text-gray-500">{member.email}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge className={getRoleColor(member.role)}>{member.role}</Badge>
                          <Badge variant="outline">{member.company}</Badge>
                          <span className="text-xs text-gray-500">{member.department}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <Badge className={getStatusColor(member.status)}>{member.status}</Badge>
                      <p className="text-xs text-gray-500 mt-1">Último acceso: {member.lastActivity}</p>
                      <p className="text-xs text-gray-500">Miembro desde: {member.joinDate}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        <Mail className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Solicitudes Pendientes</CardTitle>
              <CardDescription>Revisa y aprueba las solicitudes de nuevos miembros</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingRequests.map((request) => (
                  <div
                    key={request.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-yellow-200 bg-yellow-50"
                  >
                    <div>
                      <h4 className="font-medium text-gray-900">{request.name}</h4>
                      <p className="text-sm text-gray-600">{request.email}</p>
                      <p className="text-xs text-gray-500">
                        Solicitado por {request.requestedBy} • {request.requestDate}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        Rechazar
                      </Button>
                      <Button size="sm">Aprobar</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
