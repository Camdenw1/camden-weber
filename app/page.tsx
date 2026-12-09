import Image from 'next/image'
import Link from 'next/link'
import Biography from '@/components/Biography'
import { introCards } from '@/lib/home'
import { Contours } from '@/components/Contours'

export default function Home() {
  return <div className="site" data-page="home">
    <section className="home-hero shell">
      <div className="home-intro">
        <div className="home-place"><span aria-hidden="true" />San Diego, CA</div>
        <h1>Camden Weber</h1>
        <p>I work in analytics at Vail Resorts and study computer science at Georgia Tech. I build AI tools to handle the tedious stuff so people don’t have to.</p>
        <p>Most of my free time goes to basketball, running, and figuring out where I’m backpacking next.</p>
        <div className="home-actions">
          <Link href="/resume">View Resume</Link>
          <Link href="/resume#projects">See What I’ve Built →</Link>
        </div>
      </div>
      <div className="home-portrait">
        <Contours />
        <div className="photo"><Image src="/images/hero.jpg" alt="Camden on a rock summit high above a mountain valley" fill priority sizes="(max-width:767px) 90vw, 520px" /></div>
      </div>
    </section>
    <section className="home-trio shell" aria-label="Explore">
      {introCards.map((card) => {
        const target = card.links[0].href
        return <div key={card.title}>
          <Link href={target} className="photo" aria-label={card.title}>
            <Image src={card.image} alt={card.alt} fill sizes="(max-width:767px) 90vw, 340px" className={card.imagePosition}/>
          </Link>
          <h2><Link href={target}>{card.title}</Link></h2>
          <p>{card.text}</p>
          {card.links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </div>
      })}
    </section>
    <section className="home-story shell" id="about">
      <div className="home-copy">
        <h2>A little about me</h2>
        <Biography />
        <Link href="/recreation">See where I’ve been →</Link>
      </div>
    </section>
  </div>
}
