import { Shield, Users, Gamepad2 } from "lucide-react"

export function AboutSection() {
  return (
    <section id="o-strezniku" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            O <span className="text-primary">Strežniku</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Red City Roleplay je vrhunski slovenski FiveM strežnik, zasnovan za resne roleplay igralce
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="group p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300">
            <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
              <Shield className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-display text-xl font-semibold mb-3">Stroga RP Pravila</h3>
            <p className="text-muted-foreground leading-relaxed">
              Na našem strežniku veljajo stroga roleplay pravila, ki zagotavljajo kakovostno in nepozabno izkušnjo za vse igralce. Vsak scenarij je premišljen in realističen.
            </p>
          </div>

          <div className="group p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300">
            <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
              <Gamepad2 className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-display text-xl font-semibold mb-3">Realistična Izkušnja</h3>
            <p className="text-muted-foreground leading-relaxed">
              Unikatni skripti, prilagojeni za slovensko okolje, realistična ekonomija in sistem služb. Doživi pravo roleplay izkušnjo, kakršne še nisi videl.
            </p>
          </div>

          <div className="group p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300">
            <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
              <Users className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-display text-xl font-semibold mb-3">Aktivna Skupnost</h3>
            <p className="text-muted-foreground leading-relaxed">
              Pridruži se najhitreje rastoči slovenski FiveM skupnosti. Spoznaj nove prijatelje, gradi zgodbe in postani del nečesa večjega.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
