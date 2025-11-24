"use client"

import { cn } from "@/lib/utils"

import Link from "next/link"
import { Plus, Upload, Clock, ArrowRight, FileText, TrendingUp, Zap, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function DashboardPage() {
  const recentSummaries = [
    { id: 1, title: "Reunión de Estrategia Q3", date: "Hace 2 horas", duration: "45 min", status: "Listo" },
    { id: 2, title: "Sync Semanal Diseño", date: "Ayer", duration: "30 min", status: "Listo" },
    { id: 3, title: "Entrevista Candidato Frontend", date: "Hace 2 días", duration: "60 min", status: "Procesando" },
    { id: 4, title: "Planning Sprint 24", date: "Hace 3 días", duration: "50 min", status: "Listo" },
    { id: 5, title: "Revisión de Métricas", date: "Hace 1 semana", duration: "25 min", status: "Listo" },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Panel de Control</h1>
          <p className="text-muted-foreground mt-1">Bienvenido de nuevo. Aquí está el resumen de tu actividad reciente.</p>
        </div>
        <Link href="/dashboard/upload">
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Procesar Nueva Reunión
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Link href="/dashboard/upload" className="block h-full">
          <Card className="h-full hover:shadow-lg hover:shadow-primary/20 hover:border-primary/50 transition-all duration-300 cursor-pointer border-dashed border-2 flex flex-col items-center justify-center p-6 text-center group">
            <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center mb-4 shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform duration-300">
              <Upload className="h-7 w-7 text-white" />
            </div>
            <h3 className="font-semibold text-lg">Subir Audio</h3>
            <p className="text-sm text-muted-foreground mt-1">Procesa una nueva grabación con IA</p>
          </Card>
        </Link>

        <Card className="relative overflow-hidden border-border/50 hover:shadow-lg transition-all duration-300">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-2xl" />
          <CardHeader className="pb-2 relative">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">Reuniones procesadas</CardTitle>
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500/10 to-cyan-500/10 flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-primary" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">12</div>
            <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-emerald-500" />
              <span className="text-emerald-500 font-medium">+4</span> respecto al mes pasado
            </p>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-border/50 hover:shadow-lg transition-all duration-300">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-accent/10 to-transparent rounded-full blur-2xl" />
          <CardHeader className="pb-2 relative">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">Tiempo ahorrado</CardTitle>
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-500/10 to-pink-500/10 flex items-center justify-center">
                <Zap className="h-4 w-4 text-accent" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-4xl font-bold bg-gradient-to-r from-accent to-accent/60 bg-clip-text text-transparent">8.5h</div>
            <p className="text-xs text-muted-foreground mt-2">Por automatización con IA</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Últimos resúmenes</h2>
          <Link href="/dashboard/summaries" className="text-sm text-primary hover:underline flex items-center gap-1">
            Ver todos <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="grid gap-4">
          {recentSummaries.map((summary) => (
            <Link key={summary.id} href={`/dashboard/summaries/${summary.id}`}>
              <Card className="hover:shadow-md hover:border-primary/30 transition-all duration-300 group">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center group-hover:from-primary/20 group-hover:to-primary/10 transition-colors">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium group-hover:text-primary transition-colors">{summary.title}</h3>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {summary.date}
                        </span>
                        <span>•</span>
                        <span>{summary.duration}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span
                      className={cn(
                        "px-2.5 py-0.5 rounded-full text-xs font-medium",
                        summary.status === "Listo"
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                          : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
                      )}
                    >
                      {summary.status}
                    </span>
                    <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
