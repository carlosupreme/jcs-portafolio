import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Package,
  Brain,
  Sparkles,
  MessageSquare,
  ShoppingCart,
  MapPin,
  Globe,
} from 'lucide-react'

export function Experience() {
  const clients = [
    {
      name: 'JBG Cargo',
      industry: 'Logística y Paquetería',
      location: 'Los Ángeles, CA & México',
      icon: Package,
      description:
        'Sistema integral de gestión logística con seguimiento en tiempo real y optimización de rutas mediante IA.',
      services: ['Sistema Web', 'IA para Rutas', 'Dashboard Analytics'],
      highlight: 'Internacional',
      color: 'from-slate-800 to-blue-600',
    },
    {
      name: 'Psicología para la Vida y del Deporte',
      industry: 'Salud Mental y Deportiva',
      location: 'México',
      icon: Brain,
      description:
        'Plataforma de gestión de consultas, expedientes digitales y sistema de citas con recordatorios automatizados.',
      services: ['Gestión de Pacientes', 'Sistema de Citas', 'Portal Web'],
      highlight: 'Salud',
      color: 'from-slate-700 to-cyan-600',
    },
    {
      name: 'Tintorería Tacuba',
      industry: 'Servicios de Lavandería',
      location: 'Oaxaca, México',
      icon: Sparkles,
      description:
        'Sistema de punto de venta y gestión de órdenes con seguimiento de prendas y notificaciones automáticas.',
      services: ['POS System', 'Gestión de Órdenes', 'Notificaciones SMS'],
      highlight: 'Local',
      color: 'from-slate-800 to-teal-600',
    },
    {
      name: 'DYC',
      industry: 'Inteligencia Artificial',
      location: 'México',
      icon: MessageSquare,
      description:
        'Desarrollo de chatbot con IA avanzada para atención al cliente 24/7 con procesamiento de lenguaje natural.',
      services: ['Chatbot con IA', 'NLP', 'Integración Multicanal'],
      highlight: 'IA',
      color: 'from-slate-900 to-cyan-700',
    },
    {
      name: 'Ventas Móvil',
      industry: 'E-commerce y Ventas',
      location: 'México',
      icon: ShoppingCart,
      description:
        'Plataforma de ventas móviles con catálogo digital, carrito de compras y sistema de pagos integrado.',
      services: ['App Móvil', 'E-commerce', 'Pasarela de Pagos'],
      highlight: 'Móvil',
      color: 'from-slate-700 to-blue-700',
    },
  ]

  const stats = [
    {
      number: '5+',
      label: 'Clientes Satisfechos',
    },
    {
      number: '100%',
      label: 'Proyectos Entregados',
    },
    {
      number: '2',
      label: 'Países',
    },
  ]

  return (
    <section id="experience" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-slate-900 to-cyan-600 bg-clip-text text-transparent">
                Nuestra Experiencia
              </span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Empresas locales e internacionales confían en nosotros para su
              transformación digital
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mb-16 max-w-3xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-slate-900 to-cyan-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Clients Grid */}
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {clients.map((client, index) => {
              const Icon = client.icon
              return (
                <Card
                  key={index}
                  className="p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary/30 relative overflow-hidden group"
                >
                  {/* Background Gradient on Hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${client.color} opacity-0 group-hover:opacity-5 transition-opacity`}
                  />

                  <div className="relative">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={`w-14 h-14 rounded-xl bg-gradient-to-r ${client.color} flex items-center justify-center group-hover:scale-110 transition-transform`}
                      >
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                      <Badge
                        variant="outline"
                        className="bg-background/80 backdrop-blur-sm"
                      >
                        {client.highlight}
                      </Badge>
                    </div>

                    {/* Company Info */}
                    <h3 className="font-bold text-xl lg:text-2xl mb-2">
                      {client.name}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                      <span className="font-medium">{client.industry}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                      {client.location.includes('&') ? (
                        <Globe className="h-4 w-4" />
                      ) : (
                        <MapPin className="h-4 w-4" />
                      )}
                      <span>{client.location}</span>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {client.description}
                    </p>

                    {/* Services */}
                    <div className="flex flex-wrap gap-2">
                      {client.services.map((service, idx) => (
                        <Badge
                          key={idx}
                          variant="secondary"
                          className="text-xs"
                        >
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <div className="inline-block max-w-2xl">
              <p className="text-muted-foreground mb-4">
                Desde startups locales hasta operaciones internacionales,
                ayudamos a empresas de todos los tamaños a alcanzar sus
                objetivos tecnológicos.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <Badge variant="outline" className="text-sm">
                  Logística Internacional
                </Badge>
                <Badge variant="outline" className="text-sm">
                  Servicios de Salud
                </Badge>
                <Badge variant="outline" className="text-sm">
                  Comercio Local
                </Badge>
                <Badge variant="outline" className="text-sm">
                  E-commerce
                </Badge>
                <Badge variant="outline" className="text-sm">
                  IA & Chatbots
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
