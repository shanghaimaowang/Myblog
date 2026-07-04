const projects = [
  {
    title: 'FarmTrack',
    desc: 'A smart planting tracker that helps you manage crops, schedules, and harvest predictions.',
    tags: ['React', 'Node.js', 'SQLite'],
    color: '#4CAF50',
  },
  {
    title: 'PixelChat',
    desc: 'A retro-styled real-time messaging app with end-to-end encryption and pixel emojis.',
    tags: ['Next.js', 'WebSocket', 'Prisma'],
    color: '#FFC107',
  },
  {
    title: 'PathFinder',
    desc: 'Interactive visualizer for pathfinding algorithms — BFS, Dijkstra, A* with animated grids.',
    tags: ['TypeScript', 'Canvas', 'React'],
    color: '#FF6B6B',
  },
]

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <span className="section-label">Portfolio</span>
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects__grid">
          {projects.map((p) => (
            <div key={p.title} className="project-card">
              <div
                className="project-card__banner"
                style={{ background: p.color }}
              >
                <div className="project-card__pattern" />
              </div>
              <div className="project-card__body">
                <h3 className="project-card__title">{p.title}</h3>
                <p className="project-card__desc">{p.desc}</p>
                <div className="project-card__tags">
                  {p.tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
