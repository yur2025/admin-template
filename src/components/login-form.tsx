"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { EyeIcon, EyeOffIcon, GitBranchIcon, AlertCircleIcon, LoaderIcon, UserIcon, LockIcon } from "lucide-react"

export function LoginForm() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [usernameError, setUsernameError] = useState("")
  const [passwordError, setPasswordError] = useState("")

  const validateUsername = (value: string) => {
    if (!value) {
      setUsernameError("El nombre de usuario o email es requerido")
      return false
    }
    setUsernameError("")
    return true
  }

  const validatePassword = (value: string) => {
    if (!value) {
      setPasswordError("La contraseña es requerida")
      return false
    }
    if (value.length < 6) {
      setPasswordError("La contraseña debe tener al menos 6 caracteres")
      return false
    }
    setPasswordError("")
    return true
  }

  const handleUsernameBlur = () => {
    validateUsername(username)
  }

  const handlePasswordBlur = () => {
    validatePassword(password)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    const isUsernameValid = validateUsername(username)
    const isPasswordValid = validatePassword(password)

    if (!isUsernameValid || !isPasswordValid) {
      return
    }

    setIsLoading(true)

    // Simulación de autenticación
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Simular error para demostrar manejo de errores
      if (username === "error") {
        throw new Error("Credenciales incorrectas")
      }

      console.log("[v0] Login attempt:", { username })
      // Aquí iría la lógica real de autenticación
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al iniciar sesión. Por favor, intenta de nuevo.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card
      className="w-full max-w-md border-border/50 shadow-lg"
      style={{
        backgroundColor: "var(--gp-color-background)",
        borderRadius: "var(--gp-radius-default)",
        borderColor: "var(--gp-color-border)",
      }}
    >
      <CardHeader className="space-y-3 text-center">
        <div
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl"
          style={{
            backgroundColor: "color-mix(in oklch, var(--gp-color-primary) 10%, transparent)",
            borderRadius: "var(--gp-radius-default)",
          }}
          aria-hidden="true"
        >
          <GitBranchIcon className="h-8 w-8" style={{ color: "var(--gp-color-primary)" }} />
        </div>
        <CardTitle
          className="text-2xl font-semibold tracking-tight text-balance"
          style={{ color: "var(--gp-color-text-default)" }}
        >
          Iniciar Sesión en GitPoint
        </CardTitle>
        <CardDescription className="text-base text-muted-foreground">
          Ingresa tus credenciales para continuar
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {error && (
            <Alert variant="destructive" className="animate-in fade-in slide-in-from-top-2">
              <AlertCircleIcon className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="username" className="text-sm font-medium" style={{ color: "var(--gp-color-text-default)" }}>
              Nombre de Usuario o Email
            </Label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
                <UserIcon className="h-5 w-5" aria-hidden="true" />
              </div>
              <Input
                id="username"
                type="text"
                placeholder="usuario o email@ejemplo.com"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value)
                  if (usernameError) validateUsername(e.target.value)
                }}
                onBlur={handleUsernameBlur}
                disabled={isLoading}
                aria-invalid={!!usernameError}
                aria-describedby={usernameError ? "username-error" : undefined}
                className={`pl-10 ${usernameError ? "border-destructive focus-visible:ring-destructive" : ""}`}
                style={{
                  borderColor: usernameError ? undefined : "var(--gp-color-border)",
                }}
                autoComplete="username"
                required
              />
            </div>
            {usernameError && (
              <p
                id="username-error"
                className="text-sm text-destructive animate-in fade-in slide-in-from-top-1"
                role="alert"
              >
                {usernameError}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label
                htmlFor="password"
                className="text-sm font-medium"
                style={{ color: "var(--gp-color-text-default)" }}
              >
                Contraseña
              </Label>
              <a
                href="#"
                className="text-sm hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm transition-colors"
                style={{ color: "var(--gp-color-primary)" }}
                tabIndex={0}
              >
                Olvidé mi Contraseña
              </a>
            </div>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
                <LockIcon className="h-5 w-5" aria-hidden="true" />
              </div>
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  if (passwordError) validatePassword(e.target.value)
                }}
                onBlur={handlePasswordBlur}
                disabled={isLoading}
                aria-invalid={!!passwordError}
                aria-describedby={passwordError ? "password-error" : undefined}
                className={`pl-10 pr-10 ${passwordError ? "border-destructive focus-visible:ring-destructive" : ""}`}
                style={{
                  borderColor: passwordError ? undefined : "var(--gp-color-border)",
                }}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isLoading}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 rounded-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                {showPassword ? (
                  <EyeOffIcon className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <EyeIcon className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
            {passwordError && (
              <p
                id="password-error"
                className="text-sm text-destructive animate-in fade-in slide-in-from-top-1"
                role="alert"
              >
                {passwordError}
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full font-medium transition-all"
            size="lg"
            disabled={isLoading}
            style={{
              backgroundColor: "var(--gp-color-primary)",
              borderRadius: "var(--gp-radius-default)",
            }}
          >
            {isLoading ? (
              <>
                <LoaderIcon className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                Iniciando sesión...
              </>
            ) : (
              "Iniciar Sesión"
            )}
          </Button>
        </form>
      </CardContent>
      <CardFooter
        className="flex flex-col space-y-4 pt-6"
        style={{
          borderTopWidth: "1px",
          borderTopColor: "var(--gp-color-border)",
        }}
      >
        <p className="text-center text-sm text-muted-foreground">
          {"¿No tienes una cuenta? "}
          <a
            href="#"
            className="font-medium hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm transition-colors"
            style={{ color: "var(--gp-color-primary)" }}
          >
            Regístrate Aquí
          </a>
        </p>
      </CardFooter>
    </Card>
  )
}
