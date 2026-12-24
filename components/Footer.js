import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { Internal, External } from './Site'
import aboutContent from '@/lib/content/about.json'

const { grantUrl } = aboutContent

export default function Footer() {
  return (
    <footer id="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Internal className="signature" href="/">
              <img width="52" height="52" src="/images/identity/mark.webp" alt="" />
              Empower Health
            </Internal>
            <p>
              Department of Sociology, Anthropology &amp; Criminal Justice
              <br />
              Clemson University
            </p>
            <a className="mail" href="mailto:liaow@clemson.edu">
              liaow@clemson.edu <ArrowUpRight size={17} />
            </a>
          </div>
          <div>
            <strong>Project</strong>
            <Internal href="/about">About</Internal>
            <Internal href="/research/thrusts">Research areas</Internal>
            <Internal href="/research/study-areas">Study areas</Internal>
            <Internal href="/our-team">Our Team</Internal>
            <Internal href="/resources/news">News</Internal>
          </div>
          <div>
            <strong>Resources</strong>
            <Internal href="/research/publications">Publications</Internal>
            <Internal href="/research/data">Data &amp; tools</Internal>
            <Internal href="/resources/indoor-air-guide">Indoor air guide</Internal>
            <Internal href="/resources">Resource library</Internal>
          </div>
          <div className="funder">
            <strong>Clemson University</strong>
            <External href="https://www.clemson.edu/cbshs/" className="foot-ext">
              College website
            </External>
            <External href={grantUrl} className="foot-ext">
              Wellcome Trust
            </External>
            <Internal href="/about/message">Principal investigator</Internal>
          </div>
        </div>
        <div className="copyright">
          <span>© {new Date().getFullYear()} Empower Health Research Initiative</span>
          <a href="#top">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  )
}
