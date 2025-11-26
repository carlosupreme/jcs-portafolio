import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Brain,
  Cloud,
  Workflow,
  Database,
  MessageSquare,
  Sparkles,
} from 'lucide-react'

export function Services() {
  const services = [
    {
      icon: Brain,
      title: 'Inteligencia Artificial',
      description:
        'Integramos modelos de IA avanzados en tu sistema. Consultas inteligentes tipo RAG, automatización de procesos y análisis predictivo.',
      features: [
        'Consultas inteligentes (RAG)',
        'Procesamiento de lenguaje natural',
        'Automatización con IA',
        'Modelos personalizados',
      ],
      highlight: 'Nuestro Diferenciador',
    },
    {
      icon: Cloud,
      title: 'Infraestructura en la Nube',
      description:
        'Implementamos arquitecturas cloud modernas, escalables y optimizadas en costos. Tu negocio siempre disponible.',
      features: [
        'Despliegue automatizado',
        'Escalabilidad automática',
        'Optimización de costos',
        'Alta disponibilidad 99.9%',
      ],
    },
    {
      icon: Workflow,
      title: 'Automatización de Procesos',
      description:
        'Automatizamos tareas repetitivas y procesos de negocio. Ahorra tiempo y reduce errores humanos significativamente.',
      features: [
        'Workflows inteligentes',
        'Integración de sistemas',
        'Reportes automáticos',
        'Notificaciones en tiempo real',
      ],
    },
    {
      icon: Database,
      title: 'Sistemas Empresariales',
      description:
        'Desarrollamos sistemas robustos, rápidos y confiables adaptados a tu negocio. Tecnología de última generación.',
      features: [
        'Desarrollo a medida',
        'APIs RESTful',
        'Bases de datos optimizadas',
        'Seguridad de nivel empresarial',
      ],
    },
    {
      icon: MessageSquare,
      title: 'Chatbots Inteligentes',
      description:
        'Asistentes virtuales con IA para atención al cliente 24/7. Resuelven dudas y automatizan conversaciones.',
      features: [
        'IA conversacional',
        'Múltiples canales',
        'Aprendizaje continuo',
        'Integración con sistemas',
      ],
    },
    {
      icon: Sparkles,
      title: 'Consultoría Tecnológica',
      description:
        'Asesoramos en la transformación digital de tu empresa. Identificamos oportunidades de mejora y automatización.',
      features: [
        'Análisis de procesos',
        'Roadmap tecnológico',
        'Optimización de recursos',
        'Estrategia digital',
      ],
    },
  ]

  return (
    <section id="services" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-slate-900 to-cyan-600 bg-clip-text text-transparent">
                Nuestros Servicios
              </span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Soluciones integrales con IA para transformar tu negocio
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Card
                  key={index}
                  className="p-6 lg:p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary/30 relative overflow-hidden group"
                >
                  {/* Gradient Background on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="relative">
                    {/* Highlight Badge */}
                    {service.highlight && (
                      <Badge className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0">
                        {service.highlight}
                      </Badge>
                    )}

                    {/* Icon */}
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-slate-900 to-cyan-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="h-7 w-7 text-white" />
                    </div>

                    {/* Title */}
                    <h3 className="font-bold text-xl lg:text-2xl mb-3">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features List */}
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-center gap-2 text-sm"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-slate-900 to-cyan-600" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              )
            })}
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-slate-900 to-cyan-600 text-white rounded-full shadow-lg">
              <Sparkles className="h-5 w-5" />
              <span className="font-semibold">
                Todos nuestros servicios incluyen IA integrada
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
