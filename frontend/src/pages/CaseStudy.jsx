import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import { Badge } from '@/components/ui/badge'

function CaseStudy() {
    const { slug } = useParams()
    const [caseStudy, setCaseStudy] = useState(null)

    useEffect(() => {
        fetch(`http://localhost:8000/api/case-studies/${slug}`)
            .then(res => res.json())
            .then(data => setCaseStudy(data))
    }, [slug])

    if (!caseStudy) return <p className="text-muted-foreground">Loading...</p>

    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
                <h1 className="font-heading text-3xl font-semibold tracking-tight">{caseStudy.title}</h1>
                <p className="text-sm text-muted-foreground">
                    {caseStudy.company} — {caseStudy.date_range}
                </p>
                <p className="max-w-2xl text-muted-foreground">{caseStudy.summary}</p>
                <div className="flex flex-wrap gap-1.5">
                    {caseStudy.tags.map(tag => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                </div>
            </div>
            <div className="prose prose-neutral dark:prose-invert max-w-none">
                <ReactMarkdown>{caseStudy.body}</ReactMarkdown>
            </div>
        </div>
    )
}

export default CaseStudy
