"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  ArrowRight,
  Mic,
  FileText,
  Mail,
  Sparkles,
  Play,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { LandingNavbar } from "@/components/landing/navbar"
import { LandingFooter } from "@/components/landing/footer"

export default function LandingPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/30">
      <LandingNavbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        {/* Gradient orbs background */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: "4s" }} />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl animate-pulse" style={{ animationDuration: "6s", animationDelay: "1s" }} />
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium animate-in fade-in slide-in-from-bottom-3 duration-500">
              <Sparkles className="h-4 w-4" />
              Asistente de Reuniones con IA
            </div>

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground animate-in fade-in slide-in-from-bottom-4 duration-700">
              Transforma tus <br />
              <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                reuniones en notas
              </span>
              <br />
              profesionales
            </h1>

            {/* Description */}
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-5 duration-1000">
              Graba desde tu iPhone. METI lo transforma en resúmenes estructurados profesionales
              y lo envía a tu correo. Sin apps externas, sin suscripciones.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-in fade-in slide-in-from-bottom-6 duration-1000">
              <Button
                size="lg"
                className="h-14 px-8 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => router.push("/register")}
              >
                Empezar gratis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8 text-lg font-semibold border-2"
                onClick={() => router.push("/login")}
              >
                <Play className="mr-2 h-5 w-5" />
                Iniciar sesión
              </Button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground pt-8 animate-in fade-in duration-1000 delay-300">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/80 to-primary/40 border-2 border-background"
                  />
                ))}
              </div>
              <span className="ml-2">
                Más de <strong className="text-foreground">500+ usuarios</strong> automatizan sus reuniones
              </span>
            </div>
          </div>

          {/* Hero Image / Video Preview */}
          <div className="mt-20 relative max-w-5xl mx-auto animate-in fade-in zoom-in-95 duration-1000 delay-500">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/50 bg-card">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-primary/10" />
              {/* Mockup image/video placeholder */}
              <div className="aspect-video bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto">
                    <Play className="h-10 w-10 text-primary" />
                  </div>
                  <p className="text-muted-foreground">Demo de METI en acción</p>
                </div>
              </div>
            </div>

            {/* Floating cards decoration */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/10 rounded-2xl rotate-6 shadow-lg hidden lg:block" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/5 rounded-2xl -rotate-6 shadow-lg hidden lg:block" />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Cómo funciona
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Cuatro pasos simples para automatizar completamente tus reuniones
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connection line */}
            <div className="hidden lg:block absolute top-1/4 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/20 via-primary/60 to-primary/20" />

            {[
              {
                step: "01",
                icon: Mic,
                title: "Graba",
                description: "Usa la grabadora de tu iPhone para capturar tu reunión",
                color: "from-blue-500 to-cyan-500",
              },
              {
                step: "02",
                icon: FileText,
                title: "Transcribe",
                description: "Convierte el audio a texto con precisión profesional",
                color: "from-purple-500 to-pink-500",
              },
              {
                step: "03",
                icon: Sparkles,
                title: "Analiza",
                description: "Identifica puntos clave, decisiones y próximos pasos con IA",
                color: "from-orange-500 to-red-500",
              },
              {
                step: "04",
                icon: Mail,
                title: "Recibe",
                description: "Obtén un resumen estructurado en tu correo automáticamente",
                color: "from-green-500 to-emerald-500",
              },
            ].map((item, index) => (
              <Card
                key={index}
                className="relative p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card/50 backdrop-blur-sm"
              >
                {/* Step number */}
                <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-lg border-4 border-background">
                  {item.step}
                </div>

                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} p-0.5 mb-6`}>
                  <div className="w-full h-full rounded-2xl bg-background flex items-center justify-center">
                    <item.icon className="h-8 w-8 text-foreground" />
                  </div>
                </div>

                <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="p-12 md:p-16 bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-white border-0 shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Empieza a automatizar tus reuniones hoy
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Únete a cientos de profesionales que ya están ahorrando tiempo y mejorando su productividad
              con METI.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="h-14 px-8 text-lg font-semibold bg-white text-primary hover:bg-white/90 shadow-xl hover:shadow-2xl transition-all duration-300"
                onClick={() => router.push("/register")}
              >
                Crear cuenta gratis
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                className="h-14 px-8 text-lg font-semibold bg-white/10 backdrop-blur-sm text-white border-2 border-white hover:bg-white hover:text-primary transition-all duration-300 shadow-lg"
                onClick={() => router.push("/login")}
              >
                Ya tengo cuenta
              </Button>
            </div>
          </Card>
        </div>
      </section>

      <LandingFooter />
    </div>
  )
}
