import { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

function Resume() {
    const [resume, setResume] = useState(null)

    useEffect(() => {
        fetch('http://localhost:8000/api/resume')
            .then(res => res.json())
            .then(data => setResume(data))
    }, [])

    if (!resume) return <p className="text-muted-foreground">Loading...</p>

    return (
        <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-2">
                <h1 className="font-heading text-3xl font-semibold tracking-tight">{resume.name}</h1>
                <p className="text-sm text-muted-foreground">
                    {resume.location} — {resume.email} — {resume.phone} —{' '}
                    <a
                        href={resume.linkedin_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                    >
                        LinkedIn
                    </a>
                </p>
                <p className="max-w-2xl text-muted-foreground">{resume.summary}</p>
            </div>

            <section className="flex flex-col gap-4">
                <h2 className="font-heading text-xl font-semibold">Experience</h2>
                <div className="flex flex-col gap-4">
                    {resume.experience.map(job => (
                        <Card key={job.company}>
                            <CardHeader>
                                <CardTitle className="text-base">
                                    {job.job_title} at {job.company}
                                </CardTitle>
                                <CardDescription>
                                    {job.start_date} – {job.end_date || "Present"}
                                    {job.location && ` — ${job.location}`}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="flex flex-col gap-2">
                                <ul className="list-disc space-y-1 pl-5 text-sm">
                                    {job.bullets.map(bullet => (
                                        <li key={bullet}>{bullet}</li>
                                    ))}
                                </ul>
                                {job.company_url && (
                                    <a
                                        href={job.company_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm text-primary hover:underline"
                                    >
                                        {job.company_url}
                                    </a>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="font-heading text-xl font-semibold">Skills</h2>
                <div className="flex flex-col gap-3">
                    {resume.skills.map(group => (
                        <div key={group.category} className="flex flex-col gap-1.5">
                            <h3 className="text-sm font-medium text-muted-foreground">{group.category}</h3>
                            <div className="flex flex-wrap gap-1.5">
                                {group.skills.map(skill => (
                                    <Badge key={skill} variant="secondary">{skill}</Badge>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="font-heading text-xl font-semibold">Education</h2>
                <div className="flex flex-col gap-2">
                    {resume.education.map(school => (
                        <div key={school.school}>
                            <p className="font-medium">{school.school}</p>
                            <p className="text-sm text-muted-foreground">
                                {school.degree} · {school.start_date} – {school.end_date || "Present"}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}

export default Resume
