import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function Technologies() {
  const techCategories = [
    {
      category: 'Inteligencia Artificial',
      color: 'from-slate-800 to-cyan-600',
      technologies: [
        { name: 'OpenAI GPT-4', type: 'LLM' },
        { name: 'LangChain', type: 'Framework' },
        { name: 'RAG Systems', type: 'Architecture' },
        { name: 'Vector Databases', type: 'Storage' },
        { name: 'Hugging Face', type: 'Models' },
        { name: 'TensorFlow', type: 'ML' },
      ],
    },
    {
      category: 'Cloud & DevOps',
      color: 'from-slate-700 to-blue-600',
      technologies: [
        { name: 'AWS', type: 'Cloud' },
        { name: 'Google Cloud', type: 'Cloud' },
        { name: 'Docker', type: 'Container' },
        { name: 'Kubernetes', type: 'Orchestration' },
        { name: 'Terraform', type: 'IaC' },
        { name: 'GitHub Actions', type: 'CI/CD' },
      ],
    },
    {
      category: 'Backend & APIs',
      color: 'from-slate-800 to-teal-600',
      technologies: [
        { name: 'Node.js', type: 'Runtime' },
        { name: 'Python', type: 'Language' },
        { name: 'FastAPI', type: 'Framework' },
        { name: 'Express', type: 'Framework' },
        { name: 'PostgreSQL', type: 'Database' },
        { name: 'Redis', type: 'Cache' },
      ],
    },
    {
      category: 'Frontend & Mobile',
      color: 'from-slate-700 to-cyan-700',
      technologies: [
        { name: 'React', type: 'Framework' },
        { name: 'Next.js', type: 'Framework' },
        { name: 'TypeScript', type: 'Language' },
        { name: 'Tailwind CSS', type: 'Styling' },
        { name: 'React Native', type: 'Mobile' },
        { name: 'PWA', type: 'Web' },
      ],
    },
  ]

  const highlights = [
    {
      title: 'Stack Moderno',
      description: 'Tecnologías de última generación probadas en producción',
    },
    {
      title: 'Cloud Native',
      description: 'Arquitecturas diseñadas para la nube desde el inicio',
    },
    {
      title: 'IA First',
      description: 'Inteligencia artificial integrada en cada solución',
    },
    {
      title: 'Escalable',
      description: 'Sistemas que crecen sin límites con tu negocio',
    },
  ]

  return (
    <section id="technologies" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-slate-900 to-cyan-600 bg-clip-text text-transparent">
                Tecnologías que Usamos
              </span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Herramientas de vanguardia para construir soluciones de clase
              mundial
            </p>
          </div>

          {/* Highlights */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="p-6 bg-background border-2 border-primary/10 rounded-xl text-center"
              >
                <h3 className="font-bold text-lg mb-2">{highlight.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>

          {/* Technology Categories */}
          <div className="grid md:grid-cols-2 gap-8">
            {techCategories.map((category, index) => (
              <Card
                key={index}
                className="p-8 hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20"
              >
                {/* Category Header */}
                <div className="mb-6">
                  <div
                    className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${category.color} mb-4`}
                  >
                    <h3 className="font-bold text-white text-lg">
                      {category.category}
                    </h3>
                  </div>
                </div>

                {/* Technologies Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {category.technologies.map((tech, idx) => (
                    <div
                      key={idx}
                      className="group p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors cursor-default"
                    >
                      <div className="flex flex-col">
                        <span className="font-semibold text-sm group-hover:text-primary transition-colors">
                          {tech.name}
                        </span>
                        <Badge
                          variant="outline"
                          className="mt-1 w-fit text-xs"
                        >
                          {tech.type}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          {/* Bottom Statement */}
          <div className="mt-16 text-center">
            <div className="inline-block max-w-3xl">
              <div className="bg-gradient-to-r from-slate-900 to-cyan-700 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">
                  Siempre Aprendiendo, Siempre Innovando
                </h3>
                <p className="text-white/90 leading-relaxed">
                  Nos mantenemos actualizados con las últimas tendencias y
                  tecnologías de la industria. No solo usamos herramientas
                  modernas, las dominamos para entregar el mejor resultado
                  posible a nuestros clientes.
                </p>
              </div>
            </div>
          </div>

          {/* Tech Stack Summary */}
          <div className="mt-12 p-6 bg-background border-2 border-dashed border-primary/20 rounded-xl">
            <p className="text-center text-muted-foreground">
              <span className="font-semibold text-foreground">
                Stack Completo:
              </span>{' '}
              IA & ML • Cloud Native • Microservicios • APIs RESTful • Bases
              de Datos Escalables • CI/CD • Contenedores • Arquitecturas
              Serverless • Progressive Web Apps • y mucho más...
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
