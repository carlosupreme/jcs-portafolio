import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  Calendar,
  Linkedin,
  Github,
} from 'lucide-react'

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí puedes integrar con tu backend o servicio de email
    console.log('Form submitted:', formData)
    alert(
      'Gracias por tu interés! Nos pondremos en contacto contigo pronto.'
    )
    setFormData({ name: '', email: '', company: '', message: '' })
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'contacto@tecnmsolutions.com',
      link: 'mailto:contacto@tecnmsolutions.com',
    },
    {
      icon: Phone,
      label: 'Teléfono',
      value: '+52 (951) 123-4567',
      link: 'tel:+529511234567',
    },
    {
      icon: MapPin,
      label: 'Ubicación',
      value: 'Oaxaca de Juárez, Oaxaca, México',
      link: null,
    },
  ]

  const quickActions = [
    {
      icon: Calendar,
      title: 'Agenda una Llamada',
      description: 'Consulta gratuita de 30 minutos',
      action: 'Agendar',
    },
    {
      icon: MessageSquare,
      title: 'Chat en Vivo',
      description: 'Respuestas inmediatas a tus dudas',
      action: 'Chatear',
    },
  ]

  return (
    <section id="contact" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-slate-900 to-cyan-600 bg-clip-text text-transparent">
                Hablemos de tu Proyecto
              </span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Estamos listos para convertir tu visión en realidad. Contáctanos
              hoy mismo.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="p-8 border-2">
              <h3 className="text-2xl font-bold mb-6">
                Envíanos un Mensaje
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name">Nombre Completo *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Juan Pérez"
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="email">Email Corporativo *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="juan@empresa.com"
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="company">Empresa</Label>
                  <Input
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Tu Empresa S.A. de C.V."
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="message">Cuéntanos sobre tu proyecto *</Label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe qué necesitas automatizar o mejorar en tu negocio..."
                    required
                    rows={5}
                    className="mt-2 w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-slate-900 to-cyan-600 hover:from-slate-800 hover:to-cyan-700 text-white"
                >
                  Enviar Mensaje
                  <Send className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </Card>

            {/* Contact Info & Quick Actions */}
            <div className="space-y-8">
              {/* Contact Information */}
              <Card className="p-8 border-2">
                <h3 className="text-2xl font-bold mb-6">
                  Información de Contacto
                </h3>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => {
                    const Icon = info.icon
                    return (
                      <div key={index} className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-slate-900 to-cyan-600 flex items-center justify-center flex-shrink-0">
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">
                            {info.label}
                          </p>
                          {info.link ? (
                            <a
                              href={info.link}
                              className="font-semibold hover:text-primary transition-colors"
                            >
                              {info.value}
                            </a>
                          ) : (
                            <p className="font-semibold">{info.value}</p>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Social Links */}
                <div className="mt-8 pt-8 border-t">
                  <p className="text-sm text-muted-foreground mb-4">
                    Síguenos en redes:
                  </p>
                  <div className="flex gap-3">
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-lg bg-muted hover:bg-primary/10 flex items-center justify-center transition-colors"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-lg bg-muted hover:bg-primary/10 flex items-center justify-center transition-colors"
                    >
                      <Github className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </Card>

              {/* Quick Actions */}
              <div className="space-y-4">
                {quickActions.map((action, index) => {
                  const Icon = action.icon
                  return (
                    <Card
                      key={index}
                      className="p-6 border-2 hover:border-primary/30 hover:shadow-lg transition-all cursor-pointer group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-slate-900 to-cyan-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold mb-1">{action.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {action.description}
                          </p>
                        </div>
                        <Button variant="outline" size="sm">
                          {action.action}
                        </Button>
                      </div>
                    </Card>
                  )
                })}
              </div>

              {/* CTA Box */}
              <Card className="p-8 bg-gradient-to-r from-slate-900 to-cyan-700 text-white border-0">
                <h3 className="text-2xl font-bold mb-3">
                  ¿Listo para Empezar?
                </h3>
                <p className="text-white/90 mb-6">
                  Primera consulta gratuita. Sin compromiso. Hablemos sobre
                  cómo podemos ayudarte a crecer.
                </p>
                <Button
                  size="lg"
                  variant="secondary"
                  className="w-full bg-white text-blue-600 hover:bg-white/90"
                >
                  Solicita tu Consulta Gratuita
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
