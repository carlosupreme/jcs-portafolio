import { Card } from '@/components/ui/card'
import { Users, Target, TrendingUp, Award } from 'lucide-react'

export function About() {
  const values = [
    {
      icon: Users,
      title: 'Equipo Joven y Talentoso',
      description:
        'Somos 3 estudiantes del TecNM con pasión por la tecnología y la innovación, comprometidos con la excelencia.',
    },
    {
      icon: Target,
      title: 'Enfoque en Resultados',
      description:
        'Nos especializamos en sistemas de calidad, rápidos y confiables que generan valor real para tu negocio.',
    },
    {
      icon: TrendingUp,
      title: 'Crecimiento Mutuo',
      description:
        'Creemos en alianzas estratégicas que benefician a ambas partes. Tu éxito es nuestro éxito.',
    },
    {
      icon: Award,
      title: 'Visión Ambiciosa',
      description:
        'Nuestra meta: ser la empresa de software #1 en Oaxaca, México y expandirnos al mundo entero.',
    },
  ]

  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-slate-900 to-cyan-600 bg-clip-text text-transparent">
                Sobre Nosotros
              </span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Transformamos ideas en soluciones tecnológicas que impulsan el
              crecimiento de tu empresa
            </p>
          </div>

          {/* Main Content */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold">
                Innovación desde Oaxaca para el Mundo
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Somos una startup tecnológica fundada por estudiantes del
                Tecnológico Nacional de México, comprometidos con llevar
                innovación y tecnología de primer nivel a empresas de todos los
                tamaños.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Con experiencia trabajando con empresas locales e
                internacionales, hemos demostrado nuestra capacidad para
                entregar soluciones que realmente marcan la diferencia.
              </p>
              <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-lg p-6">
                <p className="font-semibold text-lg mb-2">
                  Nuestra Filosofía
                </p>
                <p className="text-muted-foreground">
                  Creemos que la tecnología debe ser accesible para todos.
                  Por eso, ofrecemos modelos de pago flexibles que se ajustan
                  al tamaño y necesidades de tu empresa.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-slate-900 to-cyan-700 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">
                  Por qué Elegirnos
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      ✓
                    </div>
                    <div>
                      <p className="font-semibold">Últimas Tecnologías</p>
                      <p className="text-white/80 text-sm">
                        Trabajamos con herramientas de vanguardia en la industria
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      ✓
                    </div>
                    <div>
                      <p className="font-semibold">IA en Todo</p>
                      <p className="text-white/80 text-sm">
                        Todos nuestros sistemas incluyen inteligencia artificial
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      ✓
                    </div>
                    <div>
                      <p className="font-semibold">Infraestructura Moderna</p>
                      <p className="text-white/80 text-sm">
                        Nubes eficientes en costos y altamente escalables
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      ✓
                    </div>
                    <div>
                      <p className="font-semibold">Soporte Dedicado</p>
                      <p className="text-white/80 text-sm">
                        Acompañamiento continuo en el crecimiento de tu negocio
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Values Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card
                  key={index}
                  className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/20"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-slate-900 to-cyan-600 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
