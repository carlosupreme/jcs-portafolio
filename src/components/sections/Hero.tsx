import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles, Zap, Shield } from 'lucide-react'

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-cyan-50/30 to-blue-50/20 dark:from-slate-950 dark:via-slate-900 dark:to-cyan-950/20" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080801a_1px,transparent_1px),linear-gradient(to_bottom,#8080801a_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-slate-500/15 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-background/80 backdrop-blur-sm border rounded-full mb-6 shadow-lg animate-in fade-in slide-in-from-top duration-500">
            <Sparkles className="h-4 w-4 text-yellow-500" />
            <span className="text-sm font-medium">
              Transformando Negocios con IA y Tecnología
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-in fade-in slide-in-from-top duration-700 delay-100">
            <span className="bg-gradient-to-r from-slate-900 via-cyan-700 to-slate-800 bg-clip-text text-transparent">
              Soluciones Tecnológicas
            </span>
            <br />
            <span className="text-foreground">
              para el Futuro de tu Empresa
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-in fade-in slide-in-from-top duration-700 delay-200">
            Desarrollamos sistemas de calidad con IA integrada,
            infraestructura en la nube y automatización inteligente.
            <span className="block mt-2 font-semibold text-foreground">
              Ahorra tiempo, reduce costos y escala tu negocio.
            </span>
          </p>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-4 mb-10 animate-in fade-in slide-in-from-top duration-700 delay-300">
            <div className="flex items-center gap-2 px-4 py-2 bg-background/80 backdrop-blur-sm border rounded-full">
              <Zap className="h-5 w-5 text-yellow-500" />
              <span className="text-sm font-medium">Rápido y Confiable</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-background/80 backdrop-blur-sm border rounded-full">
              <Shield className="h-5 w-5 text-green-500" />
              <span className="text-sm font-medium">Seguro y Escalable</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-background/80 backdrop-blur-sm border rounded-full">
              <Sparkles className="h-5 w-5 text-purple-500" />
              <span className="text-sm font-medium">IA Integrada</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in fade-in slide-in-from-top duration-700 delay-400">
            <Button
              size="lg"
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-slate-900 to-cyan-600 hover:from-slate-800 hover:to-cyan-700 text-white px-8 py-6 text-lg shadow-xl hover:shadow-2xl transition-all group"
            >
              Solicita una Consulta Gratuita
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('services')}
              className="px-8 py-6 text-lg border-2 hover:bg-accent"
            >
              Ver Servicios
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom duration-700 delay-500">
            <div>
              <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-slate-900 to-cyan-600 bg-clip-text text-transparent">
                100%
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                Con IA Integrada
              </div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-slate-900 to-cyan-600 bg-clip-text text-transparent">
                50%
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                Ahorro Promedio
              </div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-slate-900 to-cyan-600 bg-clip-text text-transparent">
                24/7
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                Soporte Activo
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-foreground/20 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-foreground/40 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
