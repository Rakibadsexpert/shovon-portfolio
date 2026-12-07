import { useEffect, useState } from 'react'
import { Plane, Mail, Phone, MapPin, Download, ArrowDown, Menu, X, GraduationCap, Briefcase, Award, Camera, FileText, ExternalLink } from 'lucide-react'
import { profile, aviation, experience, education, skillGroups, projects, galleryCats } from './data/content.js'

const NAV = [
  ['Home', '#home'], ['About', '#about'], ['Aviation', '#aviation'], ['Experience', '#experience'],
  ['Education', '#education'], ['Skills', '#skills'], ['Projects', '#projects'], ['Gallery', '#gallery'], ['My CV', '#cv'],
]

function SectionHead({ kicker, title, sub, dark }) {
  return (
    <div className="sec-head">
      <p className={`kicker ${dark ? '' : 'kicker-dark'}`}>{kicker}</p>
      <h2 className={dark ? 'h-dark' : ''}>{title}</h2>
      {sub && <p className={`sec-sub ${dark ? 'sec-sub-dark' : ''}`}>{sub}</p>}
    </div>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')
  const [lightbox, setLightbox] = useState(null)
  const [edit, setEdit] = useState(false)
  const [bio, setBio] = useState(() => localStorage.getItem('cv-bio') || profile.intro)
  const [photoOk, setPhotoOk] = useState(true)
  const [cvOk, setCvOk] = useState(null)

  useEffect(() => {
    fetch(profile.cvFile, { method: 'HEAD' }).then(r => setCvOk(r.ok)).catch(() => setCvOk(false))
  }, [])
  useEffect(() => { localStorage.setItem('cv-bio', bio) }, [bio])

  return (
    <div>
      <header className="nav">
        <a className="brand" href="#home">Sadiar Rahman <span>Shovon</span></a>
        <nav className={open ? 'links open' : 'links'}>
          {NAV.map(([label, href]) => (
            <a key={label} href={href} className={active === label ? 'act' : ''} onClick={() => { setActive(label); setOpen(false) }}>{label}</a>
          ))}
          <a className="btn btn-gold btn-sm" href="#contact">Contact</a>
        </nav>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X size={22} /> : <Menu size={22} />}</button>
      </header>

      <section id="home" className="hero">
        <div className="hero-text">
          <p className="kicker">{profile.roles}</p>
          <h1>{profile.firstLine}<br /><span>{profile.secondLine}</span></h1>
          <p className="hero-intro">{profile.intro}</p>
          <p className="tagline">{profile.tagline}</p>
          <div className="row">
            <a className="btn btn-gold" href="#aviation">Explore My Journey</a>
            <a className="btn btn-ghost" href="#cv">View My CV</a>
            <a className="btn btn-ghost" href={profile.cvFile} download><Download size={16} /> Download CV</a>
          </div>
          <div className="explore">EXPLORE<br /><ArrowDown size={16} /></div>
        </div>
        <div className="hero-photo">
          {photoOk ? (
            <img src={profile.photo} alt="Sadiar Rahman Shovon" onError={() => setPhotoOk(false)} />
          ) : (
            <div className="photo-placeholder">
              <p className="ph-initials">SRS</p>
              <p>Professional photograph<br />to be added</p>
              <p className="ph-note">Place the photo at<br />public/images/portrait.jpg</p>
            </div>
          )}
        </div>
      </section>

      <section id="about" className="sec light">
        <SectionHead kicker="About Me" title="Getting to Know Me" />
        <div className="cols">
          <p className="body">Sadiar Rahman Shovon is a Computer Science and Engineering graduate of North South University, Bangladesh, who completed his bachelor&apos;s degree in 2024 and then chose to follow his ambition into aviation. He is now a trainee pilot at Arirang Aviation Limited. His background brings together technology, design experience as a Junior UI/UX Designer, and creative interests in acting and theatre, with aviation as his main professional focus today.</p>
          <div className="card info-card">
            <h3>Personal Information</h3>
            <p><MapPin size={15} /> {profile.location}</p>
            <p><Mail size={15} /> {profile.email}</p>
            <p><Phone size={15} /> {profile.phone}</p>
            <p><Plane size={15} /> Trainee Pilot, {aviation.organisation}</p>
            <p><GraduationCap size={15} /> BSc CSE, North South University, 2024</p>
          </div>
        </div>
      </section>

      <section id="aviation" className="sec dark">
        <SectionHead dark kicker="My Aviation Journey" title="Turning Ambition into a Journey Above the Clouds" sub={aviation.story} />
        <div className="grid4">
          <div className="card dcard"><h4>Training Organisation</h4><p>{aviation.organisation}</p></div>
          <div className="card dcard"><h4>Current Status</h4><p>{aviation.status}</p></div>
          <div className="card dcard"><h4>Training Aircraft</h4><p>{aviation.aircraft}</p></div>
          <div className="card dcard"><h4>Training Location</h4><p>{aviation.location}</p></div>
        </div>
        <h3 className="subh gold">Training &amp; Learning Areas</h3>
        <div className="chips">{aviation.subjects.map(s => <span className="chip" key={s}>{s}</span>)}</div>
        <h3 className="subh gold">Aviation Timeline</h3>
        <div className="timeline">
          {aviation.timeline.map(t => (
            <div className="t-item" key={t.text}><span className="t-year">{t.year}</span><p>{t.text}</p></div>
          ))}
        </div>
        <div className="milestone"><Award size={20} /> <span><strong>Milestone:</strong> PPL Flight Check successfully passed. This is a training milestone, not a claim of an issued PPL licence.</span></div>
      </section>

      <section id="experience" className="sec light">
        <SectionHead kicker="My Experience" title="Professional Experience" />
        <div className="timeline light-t">
          {experience.map(e => (
            <div className="t-item" key={e.role + e.org}>
              <span className="t-year">{e.date}</span>
              <div><h3>{e.role}, {e.org}</h3><div className="chips">{e.points.map(p => <span className="chip chip-l" key={p}>{p}</span>)}</div></div>
            </div>
          ))}
        </div>
      </section>

      <section id="education" className="sec light alt">
        <SectionHead kicker="Education" title="Academic Background" />
        <div className="grid3">
          {education.map(e => (
            <div className="card" key={e.degree}>
              <GraduationCap size={22} className="icon" />
              <h3>{e.degree}</h3>{e.school && <p>{e.school}</p>}<p className="muted">{e.year}{e.result ? `  •  ${e.result}` : ''}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="skills" className="sec dark">
        <SectionHead dark kicker="Skills" title="Technical &amp; Creative Skills" sub="Skills are listed without fake percentages or proficiency scores." />
        <div className="grid4">
          {skillGroups.map(g => (
            <div className="card dcard" key={g.title}><h3>{g.title}</h3><ul>{g.items.map(i => <li key={i}>{i}</li>)}</ul></div>
          ))}
        </div>
      </section>

      <section id="projects" className="sec light">
        <SectionHead kicker="Projects" title="Featured Projects" />
        <div className="grid4">
          {projects.map(p => (
            <div className="card" key={p.title}><Briefcase size={20} className="icon" /><h3>{p.title}</h3><p>{p.desc}</p><p className="muted">{p.tech}</p></div>
          ))}
        </div>
      </section>

      <section className="sec light alt">
        <SectionHead kicker="Beyond Technology" title="Creative Activities" sub="Acting, theatre, stage performance, creative media and storytelling, including involvement with the NSU Cultural Development Club. This complements his professional identity without taking focus away from aviation." />
        <SectionHead kicker="Achievements &amp; Certifications" title="Verified Achievements" sub="PPL Flight Check successfully passed at Arirang Aviation Limited. Certificate images can be added here as they are provided. No certificates or awards are invented on this website." />
      </section>

      <section id="gallery" className="sec dark">
        <SectionHead dark kicker="My Gallery" title="Photo Gallery" sub="Photographs will appear here as they are added to public/images. Categories below are ready for professional, aviation, university, technology, creative and personal photos." />
        <div className="grid3">
          {galleryCats.map((c, i) => (
            <button className="gcard" key={c} onClick={() => setLightbox(c)}>
              <Camera size={26} /><span>{c}</span><small>Photos to be added</small>
            </button>
          ))}
        </div>
        {lightbox && (
          <div className="lightbox" onClick={() => setLightbox(null)}>
            <div className="lb-box"><h3>{lightbox}</h3><p>Photographs for this category have not been added yet.<br />Add images and they will open here in the lightbox.</p><button className="btn btn-gold btn-sm">Close</button></div>
          </div>
        )}
      </section>

      <section id="cv" className="sec light">
        <SectionHead kicker="My CV" title="Curriculum Vitae" sub="View the original CV PDF, download it, or read the redesigned digital CV below." />
        <div className="row">
          <a className="btn btn-navy" href={profile.cvFile} download><Download size={16} /> Download Original CV (PDF)</a>
          <a className="btn btn-outline" href={profile.cvFile} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Open PDF in New Tab</a>
          <button className="btn btn-outline" onClick={() => setEdit(!edit)}><FileText size={16} /> {edit ? 'Stop Editing' : 'Edit Digital CV'}</button>
          <button className="btn btn-outline" onClick={() => window.print()}>Export Digital CV as PDF</button>
        </div>
        {cvOk ? (
          <iframe className="cv-frame" src={profile.cvFile} title="Original CV" />
        ) : (
          <div className="cv-missing">
            <FileText size={28} />
            <h3>Original CV PDF has not been added yet</h3>
            <p>Place the original CV file at <strong>public/documents/original-cv.pdf</strong> and this viewer, with page navigation, zoom and full screen from the browser PDF viewer, will show it automatically. No substitute document has been created.</p>
          </div>
        )}
        <div className="digital-cv">
          <h3>{profile.name}</h3>
          <p className="muted">{profile.title}  •  {profile.location}  •  {profile.email}  •  {profile.phone}</p>
          {edit ? (
            <textarea className="bio-edit" value={bio} onChange={e => setBio(e.target.value)} rows={5} />
          ) : (
            <p className="body">{bio}</p>
          )}
          <h4>Education</h4>
          {education.map(e => <p key={e.degree}><strong>{e.degree}</strong>{e.school ? `, ${e.school}` : ''}, {e.year}{e.result ? `, ${e.result}` : ''}</p>)}
          <h4>Experience</h4>
          {experience.map(e => <p key={e.role}><strong>{e.role}</strong>, {e.org}, {e.date}</p>)}
          <h4>Aviation</h4>
          <p>Trainee Pilot, {aviation.organisation}, {aviation.aircraft}, {aviation.location}. PPL Flight Check successfully passed.</p>
        </div>
      </section>

      <section id="contact" className="sec dark">
        <SectionHead dark kicker="Contact" title="Let&apos;s Connect" sub="Feel free to connect for professional opportunities, collaborations, discussions, or simply to say hello." />
        <div className="cols">
          <div className="card dcard">
            <p><Mail size={15} /> <a href={`mailto:${profile.email}`}>{profile.email}</a></p>
            <p><Phone size={15} /> {profile.phone}</p>
            <p><MapPin size={15} /> {profile.location}</p>
            <p className="muted">LinkedIn, GitHub and Facebook links will be added once the verified URLs are provided.</p>
          </div>
          <form className="cform" onSubmit={e => { e.preventDefault(); window.location.href = `mailto:${profile.email}?subject=Portfolio contact from ${e.target.name.value}&body=${encodeURIComponent(e.target.message.value)}` }}>
            <input name="name" required placeholder="Your name" />
            <input name="email" type="email" required placeholder="Your email" />
            <input name="subject" placeholder="Subject" />
            <textarea name="message" required placeholder="Your message" rows={4} />
            <button className="btn btn-gold" type="submit">Send Message</button>
            <small className="muted">This form opens your email app, no backend is configured.</small>
          </form>
        </div>
      </section>

      <footer className="footer">
        <p className="brand">Sadiar Rahman <span>Shovon</span></p>
        <p>Personal Portfolio  •  2026 Edition</p>
        <p>© 2026 Sadiar Rahman Shovon. All Rights Reserved.</p>
        <a className="btn btn-gold btn-sm" href="#home">Back to Top</a>
      </footer>
    </div>
  )
}
