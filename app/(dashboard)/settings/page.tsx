import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"

// Mock Switch component since we don't have the full file yet,
// or I could assume it exists. I'll use a simple button toggle for now if switch isn't available,
// but for "Settings" page, just placeholders.
// Actually, I should just make a simple page.

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Configuración</h2>
        <p className="text-muted-foreground">Ajusta las preferencias de tu cuenta METI.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Cuenta</CardTitle>
          <CardDescription>Gestiona las preferencias de tu cuenta</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base">Perfil público</Label>
              <p className="text-sm text-muted-foreground">Permite que otros usuarios vean tu perfil</p>
            </div>
            <div className="h-6 w-11 rounded-full bg-muted border-2 border-transparent" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
