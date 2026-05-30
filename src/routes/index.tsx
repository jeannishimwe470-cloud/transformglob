import { createFileRoute, Link } from '@tanstack/react-router'
import { allBlogs, allProjects } from 'content-collections'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Calendar, ExternalLink, Github } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: BlogIndex,
})

function BlogIndex() {
  const posts = [...allBlogs].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )
  const featuredProjects = allProjects.slice(0, 3)

  return (
    <div className="min-h-screen">
      <div className="mx-auto w-full max-w-5xl px-4 py-12 space-y-14">
        <section className="rounded-3xl border border-slate-200 bg-white p-8 md:p-10">
          <p className="text-sm font-medium tracking-wide text-sky-700 mb-4">
            Portfolio Website
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold text-slate-900 leading-tight mb-4">
            A single place to explore recent work, case studies, and writing.
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mb-8">
            This site helps hiring teams, collaborators, and clients quickly understand strengths, experience, and project outcomes.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700 transition-colors"
            >
              View Projects
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors"
            >
              Start a Conversation
            </Link>
          </div>
        </section>

        <section>
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                Featured Work
              </h2>
              <p className="text-slate-600">
                Selected projects with links to source code and live demos.
              </p>
            </div>
            <Link to="/projects" className="text-sm text-sky-700 hover:text-sky-900">
              See all projects
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <Card key={project._meta.path} className="bg-white">
                <CardHeader>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-4 text-sm">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900"
                      >
                        <Github size={15} />
                        GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sky-700 hover:text-sky-900"
                      >
                        <ExternalLink size={15} />
                        Live Site
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                Latest Writing
              </h2>
              <p className="text-slate-600">
                Technical notes, lessons learned, and practical guides.
              </p>
            </div>
          </div>
          <div className="space-y-4">
            {posts.slice(0, 3).map((post) => (
              <Link
                key={post._meta.path}
                to="/blog/$slug"
                params={{ slug: post._meta.path }}
                className="block"
              >
                <Card className="cursor-pointer bg-white">
                  <CardHeader>
                    <CardTitle className="text-xl">{post.title}</CardTitle>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <Calendar size={14} />
                      <time>
                        {new Date(post.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </time>
                      <span>·</span>
                      <span>{post.author}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 mb-4">{post.summary}</p>
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="mt-5 text-sm text-slate-600">
            More posts are available in the blog feed.
          </div>
        </section>
      </div>
    </div>
  )
}
