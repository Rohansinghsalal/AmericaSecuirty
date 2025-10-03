export default function CompanyPage() {
  return (
    <main className="min-h-dvh container mx-auto px-4 py-10 md:py-16">
      <h1 className="text-3xl md:text-5xl font-bold text-balance">About American Guard Security</h1>
      <p className="mt-3 text-muted-foreground max-w-2xl">
        Licensed, insured, and bonded. Years of experience with former U.S. military and law enforcement personnel.
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="rounded-lg border p-6">
          <h3 className="font-semibold">Our Mission</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            To enhance client safety, credibility, and operational effectiveness.
          </p>
        </div>
        <div className="rounded-lg border p-6">
          <h3 className="font-semibold">Our Values</h3>
          <p className="mt-2 text-sm text-muted-foreground">Professionalism, responsiveness, and integrity.</p>
        </div>
      </div>
    </main>
  )
}
