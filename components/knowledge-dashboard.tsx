import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  Filter,
  Plus,
  FileText,
  Download,
  Eye,
  Star,
  Clock,
  User,
  Building2,
  Tag,
  BookOpen,
  Video,
  FileSpreadsheet,
} from "lucide-react"

export function KnowledgeDashboard() {
  const resources = [
    {
      id: 1,
      title: "Guía de Transformación Digital 2024",
      description: "Metodología completa para la implementación de procesos digitales",
      type: "Whitepaper",
      category: "Transformación Digital",
      source: "Interno",
      author: "Digital Hub",
      company: "Digital Hub",
      version: "v2.1",
      publishDate: "15 Mar 2024",
      downloads: 156,
      views: 342,
      rating: 4.8,
      tags: ["Digital", "Transformación", "Metodología"],
      fileType: "PDF",
      fileSize: "2.4 MB",
      restricted: false,
    },
    {
      id: 2,
      title: "Casos de Éxito: IA en RRHH",
      description: "Compilación de casos reales de implementación de IA en recursos humanos",
      type: "Caso de Estudio",
      category: "Recursos Humanos",
      source: "Partner",
      author: "TechCorp Research",
      company: "TechCorp",
      version: "v1.3",
      publishDate: "10 Mar 2024",
      downloads: 89,
      views: 203,
      rating: 4.6,
      tags: ["IA", "RRHH", "Casos"],
      fileType: "PDF",
      fileSize: "1.8 MB",
      restricted: true,
    },
    {
      id: 3,
      title: "Plantilla: Plan de Innovación Corporativa",
      description: "Template estructurado para desarrollar planes de innovación",
      type: "Plantilla",
      category: "Innovación",
      source: "Interno",
      author: "Innovation Team",
      company: "Digital Hub",
      version: "v3.0",
      publishDate: "08 Mar 2024",
      downloads: 234,
      views: 445,
      rating: 4.9,
      tags: ["Innovación", "Plantilla", "Estrategia"],
      fileType: "DOCX",
      fileSize: "856 KB",
      restricted: false,
    },
    {
      id: 4,
      title: "Webinar: Futuro del Trabajo Remoto",
      description: "Sesión grabada sobre tendencias y mejores prácticas del trabajo remoto",
      type: "Video",
      category: "Futuro del Trabajo",
      source: "Externo",
      author: "Future Work Institute",
      company: "External",
      version: "v1.0",
      publishDate: "05 Mar 2024",
      downloads: 67,
      views: 189,
      rating: 4.4,
      tags: ["Trabajo Remoto", "Tendencias", "Webinar"],
      fileType: "MP4",
      fileSize: "245 MB",
      restricted: false,
    },
  ]

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Whitepaper":
        return FileText
      case "Video":
        return Video
      case "Plantilla":
        return FileSpreadsheet
      case "Caso de Estudio":
        return BookOpen
      default:
        return FileText
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Whitepaper":
        return "bg-blue-100 text-blue-800"
      case "Video":
        return "bg-purple-100 text-purple-800"
      case "Plantilla":
        return "bg-green-100 text-green-800"
      case "Caso de Estudio":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getSourceColor = (source: string) => {
    switch (source) {
      case "Interno":
        return "bg-green-100 text-green-800"
      case "Externo":
        return "bg-blue-100 text-blue-800"
      case "Partner":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Centro de Conocimiento</h2>
          <p className="text-gray-600">Accede a recursos, documentos y materiales de aprendizaje</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Subir Recurso
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-blue-100">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">1,247</p>
                <p className="text-sm text-gray-600">Recursos Totales</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-green-100">
                <Download className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">3,456</p>
                <p className="text-sm text-gray-600">Descargas Este Mes</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-purple-100">
                <Eye className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">8,923</p>
                <p className="text-sm text-gray-600">Visualizaciones</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-yellow-100">
                <Star className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">4.7</p>
                <p className="text-sm text-gray-600">Rating Promedio</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">Todos los Recursos</TabsTrigger>
          <TabsTrigger value="recent">Recientes</TabsTrigger>
          <TabsTrigger value="popular">Populares</TabsTrigger>
          <TabsTrigger value="my-downloads">Mis Descargas</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input placeholder="Buscar recursos..." className="pl-10" />
                </div>
                <Select>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Tipo de Recurso" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="whitepaper">Whitepapers</SelectItem>
                    <SelectItem value="case-study">Casos de Estudio</SelectItem>
                    <SelectItem value="template">Plantillas</SelectItem>
                    <SelectItem value="video">Videos</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Categoría" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas</SelectItem>
                    <SelectItem value="innovation">Innovación</SelectItem>
                    <SelectItem value="digital">Transformación Digital</SelectItem>
                    <SelectItem value="hr">Recursos Humanos</SelectItem>
                    <SelectItem value="data">Data & Analytics</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Fuente" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas</SelectItem>
                    <SelectItem value="internal">Interno</SelectItem>
                    <SelectItem value="external">Externo</SelectItem>
                    <SelectItem value="partner">Partner</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Filtros
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Resources Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {resources.map((resource) => {
              const TypeIcon = getTypeIcon(resource.type)
              return (
                <Card key={resource.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-full bg-gray-100">
                          <TypeIcon className="w-5 h-5 text-gray-600" />
                        </div>
                        <div className="space-y-1">
                          <CardTitle className="text-lg leading-tight">{resource.title}</CardTitle>
                          <CardDescription className="text-sm">{resource.description}</CardDescription>
                        </div>
                      </div>
                      {resource.restricted && (
                        <Badge variant="destructive" className="text-xs">
                          Restringido
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge className={getTypeColor(resource.type)}>{resource.type}</Badge>
                      <Badge className={getSourceColor(resource.source)}>{resource.source}</Badge>
                      <Badge variant="outline">{resource.category}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Resource Details */}
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          <span>{resource.author}</span>
                        </div>
                        <span className="text-xs">{resource.version}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{resource.publishDate}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4" />
                        <span>{resource.company}</span>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Download className="w-4 h-4" />
                          <span>{resource.downloads}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          <span>{resource.views}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span>{resource.rating}</span>
                        </div>
                      </div>
                      <span className="text-xs">{resource.fileSize}</span>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {resource.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          <Tag className="w-3 h-3 mr-1" />
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-2">
                      <Button size="sm" className="flex-1">
                        <Download className="w-4 h-4 mr-1" />
                        Descargar
                      </Button>
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4 mr-1" />
                        Vista Previa
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="recent" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recursos Recientes</CardTitle>
              <CardDescription>Los recursos más recientemente añadidos al centro de conocimiento</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {resources.slice(0, 3).map((resource) => (
                  <div
                    key={resource.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-full bg-blue-100">
                        <FileText className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{resource.title}</h4>
                        <p className="text-sm text-gray-500">{resource.description}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge className={getTypeColor(resource.type)}>{resource.type}</Badge>
                          <span className="text-xs text-gray-500">{resource.publishDate}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="popular" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recursos Populares</CardTitle>
              <CardDescription>Los recursos más descargados y mejor valorados</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {resources
                  .sort((a, b) => b.downloads - a.downloads)
                  .slice(0, 3)
                  .map((resource, index) => (
                    <div
                      key={resource.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:bg-gray-50"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-yellow-100 text-yellow-800 font-bold text-sm">
                          {index + 1}
                        </div>
                        <div className="p-2 rounded-full bg-blue-100">
                          <FileText className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{resource.title}</h4>
                          <p className="text-sm text-gray-500">{resource.description}</p>
                          <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                            <span>{resource.downloads} descargas</span>
                            <span>{resource.views} visualizaciones</span>
                            <div className="flex items-center gap-1">
                              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                              <span>{resource.rating}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="my-downloads" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Mis Descargas</CardTitle>
              <CardDescription>Recursos que has descargado recientemente</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {resources.slice(0, 2).map((resource) => (
                  <div
                    key={resource.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-green-200 bg-green-50"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-full bg-green-100">
                        <Download className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{resource.title}</h4>
                        <p className="text-sm text-gray-500">{resource.description}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge className={getTypeColor(resource.type)}>{resource.type}</Badge>
                          <span className="text-xs text-gray-500">Descargado el {resource.publishDate}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        Descargar de Nuevo
                      </Button>
                      <Button size="sm" variant="outline">
                        Ver Historial
                      </Button>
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
