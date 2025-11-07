export default function TestColors() {
  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold text-center mb-8">Color Palette Test</h1>
        
        {/* Background Colors */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Background Colors</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-background p-4 rounded-lg border border-border">
              <p className="text-foreground">bg-background</p>
            </div>
            <div className="bg-card p-4 rounded-lg border border-border">
              <p className="text-card-foreground">bg-card</p>
            </div>
            <div className="bg-primary p-4 rounded-lg">
              <p className="text-primary-foreground">bg-primary</p>
            </div>
            <div className="bg-secondary p-4 rounded-lg">
              <p className="text-secondary-foreground">bg-secondary</p>
            </div>
            <div className="bg-accent p-4 rounded-lg">
              <p className="text-accent-foreground">bg-accent</p>
            </div>
            <div className="bg-destructive p-4 rounded-lg">
              <p className="text-destructive-foreground">bg-destructive</p>
            </div>
          </div>
        </section>

        {/* Text Colors */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Text Colors</h2>
          <div className="bg-card p-6 rounded-lg border border-border space-y-2">
            <p className="text-foreground">text-foreground</p>
            <p className="text-card-foreground">text-card-foreground</p>
            <p className="text-primary">text-primary</p>
            <p className="text-primary-foreground bg-primary p-2 rounded">text-primary-foreground</p>
            <p className="text-secondary">text-secondary</p>
            <p className="text-secondary-foreground bg-secondary p-2 rounded">text-secondary-foreground</p>
            <p className="text-accent">text-accent</p>
            <p className="text-accent-foreground bg-accent p-2 rounded">text-accent-foreground</p>
            <p className="text-destructive">text-destructive</p>
            <p className="text-destructive-foreground bg-destructive p-2 rounded">text-destructive-foreground</p>
            <p className="text-muted-foreground">text-muted-foreground</p>
          </div>
        </section>

        {/* Border and Ring */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Border & Ring</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-card p-6 rounded-lg border-2 border-border">
              <p className="text-card-foreground">border-border</p>
            </div>
            <div className="bg-card p-6 rounded-lg ring-2 ring-ring">
              <p className="text-card-foreground">ring-ring</p>
            </div>
          </div>
        </section>

        {/* Buttons */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Buttons</h2>
          <div className="flex flex-wrap gap-4">
            <button className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors">
              Primary Button
            </button>
            <button className="bg-secondary text-secondary-foreground px-6 py-3 rounded-lg hover:bg-secondary/80 transition-colors">
              Secondary Button
            </button>
            <button className="bg-accent text-accent-foreground px-6 py-3 rounded-lg hover:bg-accent/80 transition-colors">
              Accent Button
            </button>
            <button className="bg-destructive text-destructive-foreground px-6 py-3 rounded-lg hover:bg-destructive/90 transition-colors">
              Destructive Button
            </button>
            <button className="bg-card text-card-foreground border border-border px-6 py-3 rounded-lg hover:bg-card/80 transition-colors">
              Card Button
            </button>
          </div>
        </section>

        {/* Cards */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-card text-card-foreground p-6 rounded-lg border border-border shadow-sm">
              <h3 className="text-lg font-semibold mb-2">Card Title</h3>
              <p className="text-muted-foreground">This is a card with card background and card foreground text.</p>
            </div>
            <div className="bg-primary text-primary-foreground p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold mb-2">Primary Card</h3>
              <p className="opacity-90">This is a card with primary background and primary foreground text.</p>
            </div>
            <div className="bg-secondary text-secondary-foreground p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold mb-2">Secondary Card</h3>
              <p className="opacity-90">This is a card with secondary background and secondary foreground text.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

