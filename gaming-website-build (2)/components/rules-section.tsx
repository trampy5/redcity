import { CheckCircle2, XCircle, AlertTriangle } from "lucide-react"

export function RulesSection() {
  const rules = [
    {
      icon: CheckCircle2,
      iconColor: "text-green-500",
      title: "Fair Play",
      description: "Spoštuj sočlane, bodi pošten in igraj po pravilih. Goljufanje in izkoriščanje napak ni dovoljeno."
    },
    {
      icon: CheckCircle2,
      iconColor: "text-green-500",
      title: "Roleplay First",
      description: "Roleplay vedno pride na prvo mesto. Vsako dejanje mora imeti smiselno zgodbo in ozadje lika."
    },
    {
      icon: XCircle,
      iconColor: "text-primary",
      title: "Brez Fail RP",
      description: "Metagaming, powergaming in prekinjanje zgodbe niso dovoljeni. Ostani v liku in spoštuj druge igralce."
    },
    {
      icon: AlertTriangle,
      iconColor: "text-yellow-500",
      title: "Spoštuj Admine",
      description: "Adminove odločitve so končne. Za pritožbe uporabi ustrezne kanale na Discordu."
    }
  ]

  return (
    <section id="pravila" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Osnovna <span className="text-primary">Pravila</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Za prijetno izkušnjo vseh igralcev prosimo, da se držiš teh osnovnih pravil
          </p>
        </div>

        <div className="space-y-4">
          {rules.map((rule, index) => (
            <div 
              key={index}
              className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
            >
              <rule.icon className={`w-6 h-6 shrink-0 mt-0.5 ${rule.iconColor}`} />
              <div>
                <h3 className="font-display text-lg font-semibold mb-1">{rule.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{rule.description}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-muted-foreground mt-8 text-sm">
          Polna pravila so na voljo na našem Discord strežniku. Kršitev pravil ima za posledico opomin ali izključitev.
        </p>
      </div>
    </section>
  )
}
