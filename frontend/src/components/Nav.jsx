import { Link } from 'react-router-dom'

function Nav() {
    return (
        <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur">
            <nav className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
                <Link to="/" className="font-heading font-semibold">
                    Ricardo Munoz
                </Link>
                <div className="flex gap-6 text-sm text-muted-foreground">
                    <Link to="/" className="hover:text-foreground">Home</Link>
                    <Link to="/resume" className="hover:text-foreground">Resume</Link>
                    <Link to="/case-studies" className="hover:text-foreground">Case Studies</Link>
                </div>
            </nav>
        </header>
    )
}

export default Nav
