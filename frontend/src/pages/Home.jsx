import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

function Home() {
  const name = "Ricardo Munoz"
  const intro = "Software engineer turned automation/RevOps builder — I design and ship systems that connect the tools businesses already run on, so nothing falls through the cracks."

  return (
    <div className="flex flex-col gap-6 py-12">
      <h1 className="font-heading text-4xl font-semibold tracking-tight">{name}</h1>
      <p className="max-w-xl text-lg text-muted-foreground">{intro}</p>
      <div className="flex gap-3">
        <Button render={<Link to="/resume" />}>
          View Resume
        </Button>
        <Button variant="outline" render={<Link to="/case-studies" />}>
          Case Studies
        </Button>
      </div>
    </div>
  )
}

export default Home
