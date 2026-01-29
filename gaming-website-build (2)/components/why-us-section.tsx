import { Star, Headphones, MapPin, Zap } from "lucide-react"

export function WhyUsSection() {
  const features = [
    {
      icon: Star,
      title: "Unikaten Roleplay",
      description: "Edinstvene zgodbe, inovativni scenariji in nenehno razvijajoč se svet, ki ga ustvarjamo skupaj z igralci."
    },
    {
      icon: Headphones,
      title: "Aktivni Admini",
      description: "Naša admin ekipa je vedno na voljo za pomoč, reševanje težav in zagotavljanje prijetne izkušnje za vse."
    },
    {
      icon: MapPin,
      title: "Slovenska Skupnost",
      description: "Komuniciraj v svojem jeziku, spoznaj slovenske igralce in gradi prijateljstva, ki presegajo igro."
    },
    {
      icon: Zap,
      title: "Zmogljiv Strežnik",
      description: "Naš strežnik je optimiziran za najboljšo možno izkušnjo brez zatikanja, z minimalnim pingom za slovenske igralce."
    }
  ]

  return (
    <section id="zakaj-mi" className="py-24 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Zakaj <span className="text-primary">Red City</span>?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Razlogi, zakaj je Red City Roleplay najboljša izbira za slovenske FiveM igralce
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="flex gap-5 p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
            >
              <div className="shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
