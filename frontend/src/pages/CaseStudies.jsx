import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

function CaseStudies() {
    const [caseStudies, setCaseStudies] = useState(null)

    useEffect(() => {
        fetch('http://localhost:8000/api/case-studies')
            .then(res => res.json())
            .then(data => setCaseStudies(data))
    }, [])

    if (!caseStudies) return <p className="text-muted-foreground">Loading...</p>

    return (
        <div className="flex flex-col gap-6">
            <h1 className="font-heading text-3xl font-semibold tracking-tight">Case Studies</h1>
            <div className="flex flex-col gap-4">
                {caseStudies.map(cs => (
                    <Link key={cs.slug} to={`/case-studies/${cs.slug}`}>
                        <Card className="transition-colors hover:bg-muted/50">
                            <CardHeader>
                                <CardTitle>{cs.title}</CardTitle>
                                <CardDescription>{cs.summary}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex flex-wrap gap-1.5">
                                {cs.tags.map(tag => (
                                    <Badge key={tag} variant="secondary">{tag}</Badge>
                                ))}
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default CaseStudies
