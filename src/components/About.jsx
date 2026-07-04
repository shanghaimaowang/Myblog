function About() {
  const stats = [
    { label: 'Projects', value: '12' },
    { label: 'Technologies', value: '8' },
    { label: 'Years Coding', value: '3' },
  ]

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about__inner">
          <div className="about__avatar">
            <div className="avatar-frame">
              <span className="avatar-frame__initials">CK</span>
              <span className="avatar-dot avatar-dot--tl" />
              <span className="avatar-dot avatar-dot--br" />
            </div>
          </div>
          <div className="about__content">
            <span className="section-label">About</span>
            <h2 className="section-title">Hi, I'm catking</h2>
            <p className="about__bio">
              A CS student who loves building things that live on the internet.
              I spend my days wrestling with React components, dreaming in
              algorithms, and trying to make pixels look pretty. When I'm not
              coding, you'll find me tending my virtual farm or hunting for
              the perfect cup of coffee.
            </p>
            <div className="about__contact">
              <span className="about__contact-item">
                <span className="pixel-icon">&#9993;</span>
                catking@dev.com
              </span>
              <span className="about__contact-item">
                <span className="pixel-icon">&#9733;</span>
                github.com/catking
              </span>
            </div>
            <div className="about__stats">
              {stats.map((s) => (
                <div key={s.label} className="stat-card">
                  <span className="stat-card__value">{s.value}</span>
                  <span className="stat-card__label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
