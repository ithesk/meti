"use client"

import type React from "react"
import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { Upload, FileAudio, X, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useRouter } from "next/navigation"

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const router = useRouter()

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0])
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "audio/*": [".mp3", ".m4a", ".wav", ".ogg"],
    },
    maxFiles: 1,
  })

  const removeFile = (e: React.MouseEvent) => {
    e.stopPropagation()
    setFile(null)
  }

  const handleProcess = async () => {
    if (!file) return

    setIsProcessing(true)

    // Simulate upload and processing
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 5
      })
    }, 200)

    setTimeout(() => {
      clearInterval(interval)
      setIsProcessing(false)
      router.push("/dashboard/summaries/new-id") // Redirect to dummy summary
    }, 4500)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Procesar Reunión</h1>
        <p className="text-muted-foreground mt-1">Sube la grabación de tu reunión para generar un resumen profesional con IA.</p>
      </div>

      <Card>
        <CardContent className="p-0">
          {!file && !isProcessing ? (
            <div
              {...getRootProps()}
              className={`
                flex flex-col items-center justify-center p-12 text-center cursor-pointer transition-colors border-2 border-dashed rounded-lg
                ${isDragActive ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:bg-muted/20"}
              `}
            >
              <input {...getInputProps()} />
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
                <Upload className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-lg">Arrastra tu archivo de audio aquí</h3>
              <p className="text-sm text-muted-foreground mt-2 mb-6">o haz clic para seleccionar desde tu dispositivo</p>
              <Button variant="outline">Seleccionar archivo</Button>
              <p className="text-xs text-muted-foreground mt-4">Formatos: MP3, M4A, WAV, OGG (Máx. 200MB)</p>
            </div>
          ) : (
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <FileAudio className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg">{file?.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {(file?.size || 0) / 1024 / 1024 < 1
                        ? `${((file?.size || 0) / 1024).toFixed(0)} KB`
                        : `${((file?.size || 0) / 1024 / 1024).toFixed(2)} MB`}
                    </p>
                  </div>
                </div>
                {!isProcessing && (
                  <Button variant="ghost" size="icon" onClick={removeFile}>
                    <X className="h-5 w-5" />
                  </Button>
                )}
              </div>

              {isProcessing && (
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <Loader2 className="h-3 w-3 animate-spin" /> Transcribiendo y analizando con IA...
                    </span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <Progress value={uploadProgress} className="h-2" />
                  <p className="text-xs text-muted-foreground text-center pt-2">
                    Estamos transcribiendo el audio y generando tu resumen con IA. Esto puede tomar algunos minutos según la duración.
                  </p>
                </div>
              )}

              <Button className="w-full" size="lg" onClick={handleProcess} disabled={isProcessing}>
                {isProcessing ? "Procesando con IA..." : "Iniciar Procesamiento"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
