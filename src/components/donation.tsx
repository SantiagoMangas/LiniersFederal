"use client"

import { Heart, Copy, Check, Building2, Users } from "lucide-react"
import { useState } from "react"

export function Donation() {
  const [copied, setCopied] = useState(false)
  const alias = "liniersfederal2026"

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(alias)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Error al copiar:', err)
    }
  }

  return (
    <section id="donate" className="bg-white py-20 px-4 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance font-sans text-4xl font-black uppercase tracking-tight text-black md:text-5xl lg:text-6xl">
            Cómo Podés Ayudar
          </h2>
          <div className="mx-auto h-1 w-24 bg-black" />
          <p className="text-black mx-auto mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            Elegí la forma que más te convenga para ser parte de este sueño federal
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {/* DONACIÓN PERSONAL - MEJORADA */}
          <div className="rounded-xl bg-background border-2 border-border p-10 transition-all hover:border-black hover:shadow-lg">
            <div className="mb-6 flex justify-center">
              <div className="rounded-full bg-black p-4">
                <Heart className="h-8 w-8 text-white" />
              </div>
            </div>
            
            <h3 className="mb-4 text-center text-2xl font-bold text-black">
              Donación Personal
            </h3>
            
            <p className="text-center text-sm text-muted-foreground mb-6">
              Transferí directamente sin comisiones
            </p>

            {/* Alias Section */}
            <div className="mb-6 space-y-3">
              <div className="bg-secondary/50 rounded-lg p-4 border-2 border-dashed border-border">
                <p className="text-xs font-medium text-muted-foreground text-center mb-2">
                  ALIAS DE MERCADO PAGO
                </p>
                <div className="flex items-center justify-center gap-2">
                  <code className="text-lg font-bold text-black tracking-wide">
                    {alias}
                  </code>
                </div>
              </div>

              <button
                onClick={handleCopy}
                className="w-full flex items-center justify-center gap-2 bg-black text-white hover:bg-black/90 font-semibold py-3 px-4 rounded-lg transition-all duration-300 group"
              >
                {copied ? (
                  <>
                    <Check className="h-5 w-5" />
                    <span>¡Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-5 w-5 group-hover:scale-110 transition-transform" />
                    <span>Copiar Alias</span>
                  </>
                )}
              </button>
            </div>

            {/* Instructions */}
            <div className="bg-secondary/30 rounded-lg p-4 mb-6">
              <p className="text-xs font-semibold text-black mb-2 text-center">
                ¿Cómo transferir?
              </p>
              <ol className="text-xs text-muted-foreground space-y-1.5 list-decimal list-inside">
                <li>Abrí tu app de banco o Mercado Pago</li>
                <li>Elegí "Transferir" o "Enviar dinero"</li>
                <li>Pegá el alias copiado</li>
                <li>Ingresá el monto que quieras donar</li>
              </ol>
            </div>
          </div>

          <div className="bg-background rounded-xl border-2 border-border p-10 transition-all hover:shadow-lg hover:border-black">
            <div className="mb-6 flex justify-center">
              <div className="rounded-full bg-black p-4">
                <Building2 className="h-8 w-8 text-white" />
              </div>
            </div>
            <h3 className="mb-4 text-center text-2xl font-bold text-black">Sponsor</h3>
            <div className="mb-8 space-y-4">
              <a 
                href="https://wa.me/5492915093873?text=Hola,%20quiero%20ser%20sponsor%20Bronce%20($350.000)%20y%20aparecer%20en%20redes%20sociales" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block rounded-lg bg-secondary p-4 hover:bg-black hover:text-white transition-colors duration-300 cursor-pointer group"
              >
                <p className="mb-1 font-bold text-black group-hover:text-white">Bronce</p>
                <p className="text-2xl font-black text-black group-hover:text-white">$350.000</p>
                <p className="text-sm text-muted-foreground group-hover:text-white/70">Logo en redes sociales</p>
              </a>
              <a 
                href="https://wa.me/5492915093873?text=Hola,%20quiero%20ser%20sponsor%20Plata%20($500.000)%20y%20aparecer%20en%20la%20indumentaria" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block rounded-lg bg-secondary p-4 hover:bg-black hover:text-white transition-colors duration-300 cursor-pointer group"
              >
                <p className="mb-1 font-bold text-black group-hover:text-white">Plata</p>
                <p className="text-2xl font-black text-black group-hover:text-white">$500.000</p>
                <p className="text-sm text-muted-foreground group-hover:text-white/70">Logo en indumentaria</p>
              </a>
              <a 
                href="https://wa.me/5492915093873?text=Hola,%20quiero%20ser%20sponsor%20Oro%20($1.000.000)%20como%20sponsor%20principal" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block rounded-lg bg-black p-4 text-white hover:bg-black/90 transition-colors duration-300 cursor-pointer"
              >
                <p className="mb-1 font-bold">Oro</p>
                <p className="text-2xl font-black">$1.000.000</p>
                <p className="text-sm text-white/70">Sponsor principal (valido en cuotas)</p>
              </a>
            </div>
            <a 
              href="https://wa.me/5492915093873?text=Hola,%20quiero%20información%20sobre%20las%20opciones%20de%20sponsoreo" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block text-center rounded-sm p-1 w-full bg-black text-white hover:bg-black/90 font-semibold cursor-pointer transition-colors duration-300"
            >
              Más Información
            </a>
          </div>

          <div className="bg-background rounded-xl border-2 border-border p-10 transition-all hover:shadow-lg hover:border-black">
            <div className="mb-6 flex justify-center">
              <div className="rounded-full bg-black p-4">
                <Users className="h-8 w-8 text-white" />
              </div>
            </div>
            <h3 className="mb-4 text-center text-2xl font-bold text-black">Donación Grupal</h3>
            <p className="mb-8 text-pretty text-center leading-relaxed text-muted-foreground">
              Organizá una colecta con tu familia, amigos o compañeros de trabajo. Juntos podemos más.
            </p>
            <div className="mb-8 space-y-4">
              <div className="rounded-lg bg-secondary p-4 text-center">
                <p className="mb-2 text-sm font-medium text-muted-foreground">Sugerido por grupo</p>
                <p className="text-3xl font-black text-black">$30.000</p>
              </div>
            </div>
            <a 
              href="https://wa.me/5492915093873?text=Hola,%20quiero%20organizar%20una%20colecta%20grupal%20para%20apoyar%20al%20equipo" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block text-center rounded-sm p-1 w-full bg-black text-white hover:bg-black/90 font-semibold cursor-pointer transition-colors duration-300"
            >
              Organizar Colecta
            </a>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="rounded-xl border-2 border-black bg-black p-8 text-white">
            <h3 className="mb-3 text-2xl font-bold">¿Tenés dudas sobre cómo donar?</h3>
            <p className="mb-6 text-pretty text-white/80">Contáctanos por WhatsApp y te ayudamos con el proceso</p>
            <a 
              href="https://wa.me/5492915093873?text=Hola,%20tengo%20dudas%20sobre%20cómo%20donar" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-white text-black hover:bg-white/90 font-bold px-6 py-3 rounded-sm cursor-pointer transition-colors duration-300"
            >
              Hablar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}