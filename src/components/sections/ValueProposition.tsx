import { Card } from '@/components/ui/card'
import {
  Clock,
  DollarSign,
  TrendingUp,
  Users,
  Zap,
  Target,
  Award,
  Handshake,
} from 'lucide-react'

export function ValueProposition() {
  const benefits = [
    {
      icon: Clock,
      title: 'Ahorro de Tiempo',
      description:
        'Automatizamos procesos repetitivos para que tu equipo se enfoque en lo que realmente importa.',
      metric: 'Hasta 70% menos tiempo',
    },
    {
      icon: DollarSign,
      title: 'Reducción de Costos',
      description:
        'Infraestructura optimizada y automatización que disminuyen gastos operativos significativamente.',
      metric: 'Ahorro promedio del 50%',
    },
    {
      icon: TrendingUp,
      title: 'Escalabilidad',
      description:
        'Sistemas que crecen contigo. Desde startup hasta empresa, sin límites de capacidad.',
      metric: 'Crecimiento ilimitado',
    },
    {
      icon: Zap,
      title: 'Velocidad de Desarrollo',
      description:
        'Entregamos soluciones rápidas sin sacrificar calidad. Metodologías ágiles y tecnología moderna.',
      metric: '3x más rápido',
    },
  ]

  const paymentModels = [
    {
      icon: Users,
      title: 'Startups y Pequeñas Empresas',
      description: 'Modelo flexible con bajo costo inicial y pago por uso',
      features: ['Sin inversión grande inicial', 'Paga conforme creces', 'Soporte prioritario'],
    },
    {
      icon: Target,
      title: 'Empresas en Crecimiento',
      description: 'Planes escalables que se adaptan a tu ritmo de expansión',
      features: ['Recursos escalables', 'Optimización de costos', 'Alianzas estratégicas'],
    },
    {
      icon: Award,
      title: 'Empresas Establecidas',
      description: 'Soluciones enterprise con tecnología de punta',
      features: ['Sistemas robustos', 'Integración completa', 'Soporte 24/7'],
    },
  ]

  return (
    <section id="value" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-slate-900 to-cyan-600 bg-clip-text text-transparent">
                El Valor que Ofrecemos
              </span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Transformamos tu inversión en resultados medibles y crecimiento sostenible
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <Card
                  key={index}
                  className="p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/20"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-slate-900 to-cyan-600 flex items-center justify-center mb-4 mx-auto">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {benefit.description}
                  </p>
                  <div className="text-sm font-semibold text-blue-600">
                    {benefit.metric}
                  </div>
                </Card>
              )
            })}
          </div>

          {/* Value Proposition Statement */}
          <div className="bg-gradient-to-r from-slate-900 to-cyan-700 rounded-2xl p-8 lg:p-12 text-white mb-20">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold mb-4">
                  Nuestra Propuesta Única
                </h3>
                <p className="text-white/90 text-lg leading-relaxed">
                  No solo desarrollamos software. Creamos alianzas estratégicas
                  que impulsan el crecimiento mutuo. Nuestra visión es
                  convertirnos en la empresa de software #1 en Oaxaca, México y
                  el mundo, y queremos que crezcas con nosotros.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    ✓
                  </div>
                  <div>
                    <p className="font-semibold text-lg">Tecnología de Vanguardia</p>
                    <p className="text-white/80">
                      Herramientas modernas de la industria
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    ✓
                  </div>
                  <div>
                    <p className="font-semibold text-lg">IA en Todo</p>
                    <p className="text-white/80">
                      100% de nuestros sistemas incluyen inteligencia artificial
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    ✓
                  </div>
                  <div>
                    <p className="font-semibold text-lg">Modelos Flexibles</p>
                    <p className="text-white/80">
                      Pagos ajustables al tamaño de tu empresa
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Models */}
          <div>
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Modelos de Pago Flexibles
              </h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Nos adaptamos al tamaño y necesidades de tu empresa para crear
                alianzas estratégicas de largo plazo
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {paymentModels.map((model, index) => {
                const Icon = model.icon
                return (
                  <Card
                    key={index}
                    className="p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary/30"
                  >
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-slate-900 to-cyan-600 flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-bold text-xl mb-2">{model.title}</h3>
                    <p className="text-muted-foreground mb-6">
                      {model.description}
                    </p>
                    <ul className="space-y-3">
                      {model.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center flex-shrink-0">
                            <div className="w-2 h-2 rounded-full bg-green-500" />
                          </div>
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Partnership CTA */}
          <div className="mt-16 text-center">
            <div className="inline-flex flex-col sm:flex-row items-center gap-4 px-8 py-6 bg-muted rounded-2xl border-2 border-primary/20">
              <Handshake className="h-12 w-12 text-primary" />
              <div className="text-left">
                <p className="font-bold text-lg mb-1">
                  Construyamos una Alianza Estratégica
                </p>
                <p className="text-sm text-muted-foreground">
                  Tu crecimiento es nuestro crecimiento. Hablemos sobre cómo
                  podemos trabajar juntos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
