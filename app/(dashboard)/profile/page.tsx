import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function ProfilePage() {
  return (
    <div className="space-y-10 pb-10">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Perfil</h2>
        <p className="text-muted-foreground text-lg">Gestiona tu cuenta y preferencias de METI.</p>
      </div>

      <div className="grid gap-8">
        <Card className="border-none shadow-none bg-transparent p-0">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex flex-col items-center gap-4">
              <Avatar className="h-32 w-32 border-4 border-background shadow-xl">
                <AvatarImage src="/placeholder.svg" />
                <AvatarFallback className="text-4xl">JD</AvatarFallback>
              </Avatar>
              <Button variant="outline" size="sm">
                Cambiar Foto
              </Button>
            </div>

            <div className="flex-1 space-y-8 w-full">
              <div className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="fullName" className="text-base">
                    Nombre completo
                  </Label>
                  <Input id="fullName" defaultValue="John Doe" className="max-w-md bg-muted/30" />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="email" className="text-base">
                    Correo electrónico
                  </Label>
                  <Input
                    id="email"
                    defaultValue="john@example.com"
                    readOnly
                    className="max-w-md bg-muted text-muted-foreground"
                  />
                  <p className="text-xs text-muted-foreground">El correo no puede modificarse una vez registrado.</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <div className="border-t my-4" />

        <div className="space-y-6">
          <h3 className="text-xl font-semibold">Preferencias</h3>
          <div className="grid gap-4">
            <div className="flex items-center justify-between rounded-xl border p-4 hover:bg-muted/20 transition-colors">
              <div className="space-y-1">
                <Label className="text-base">Apariencia</Label>
                <p className="text-sm text-muted-foreground">Personaliza cómo se ve METI en tu dispositivo.</p>
              </div>
              <div className="flex items-center gap-2">
                <select className="h-9 rounded-md border bg-transparent px-3 text-sm">
                  <option>Sistema</option>
                  <option>Claro</option>
                  <option>Oscuro</option>
                </select>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-xl border p-4 hover:bg-muted/20 transition-colors">
              <div className="space-y-1">
                <Label className="text-base">Notificaciones</Label>
                <p className="text-sm text-muted-foreground">Configura cómo recibes resúmenes por correo.</p>
              </div>
              <Button variant="outline" size="sm">
                Configurar
              </Button>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <Button size="lg">Guardar Cambios</Button>
        </div>
      </div>
    </div>
  )
}
