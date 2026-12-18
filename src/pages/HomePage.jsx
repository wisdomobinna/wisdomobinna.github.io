import PageLayout from '../components/layout/PageLayout';
import PubEntry from '../components/shared/PubEntry';
import ItemRow from '../components/shared/ItemRow';
import { publications, publicationCategories } from '../data/publications';

export default function HomePage() {
  return (
    <PageLayout title="About me">
      <section id="biography" className="section">
        <h2 className="section-title">Bio</h2>
        <p>
          I am a third-year Computer Science PhD student at{' '}
          <a href="https://cs.georgetown.edu/" target="_blank" rel="noopener noreferrer">
            Georgetown University
          </a>
          , advised by Professor{' '}
          <a href="https://elissaredmiles.com/" target="_blank" rel="noopener noreferrer">
            Elissa Redmiles
          </a>
          . My research interests are broadly in the areas of safety and
          security. I use computational, economic, and social science methods
          to understand and model users&rsquo; decision-making processes. Before my
          doctoral studies, I received a Bachelor&rsquo;s degree
          from the University of Port Harcourt, and a Master&rsquo;s degree from the{' '}
          <a href="https://www.sheffield.ac.uk/" target="_blank" rel="noopener noreferrer">
            University of Sheffield
          </a>
          , in 2020 and 2023 respectively, advised by{' '}
          <a
            href="https://sheffield.ac.uk/ijc/people/academic-staff/ilya-yablokov"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ilya Yablokov
          </a>{' '}
          and{' '}
          <a
            href="https://sheffield.ac.uk/ijc/people/academic-staff/bina-ogbebor"
            target="_blank"
            rel="noopener noreferrer"
          >
            Bina Ogbebor
          </a>
          .
        </p>
        
        {/* <p>My research interests lie in:</p>
        <ul className="bio-interests">
          
          <li>
            <span className="highlight">Human-AI interaction</span>: studying
            how people use, interpret and interact with AI systems and their outputs.
          </li>

          <li>
            <span className="highlight">Data-driven safety</span>: measuring
            safety problems in the wild through empirical analysis.
          </li>

          <li>
            <span className="highlight">Security</span>: understanding
            decision-making processes in underground technological systems.
          </li>

          
        </ul> */}
      </section>

      <section id="publications" className="section">
        <h2 className="section-title">Publications</h2>

        {publicationCategories.map((cat) => {
          const items = publications.filter((p) => p.category === cat.key);
          if (items.length === 0) return null;
          return (
            <div key={cat.key}>
              {cat.showTitle && <h3 className="section-subtitle">{cat.title}</h3>}
              {items.map((pub) => (
                <PubEntry
                  key={pub.id}
                  id={pub.id}
                  tag={pub.tag}
                  title={pub.title}
                  authors={pub.authors}
                  authorSelf={pub.authorSelf}
                  venue={pub.venue}
                  status={pub.status}
                  links={pub.links}
                  aiArtLink={pub.aiArtLink}
                />
              ))}
            </div>
          );
        })}
      </section>

      <section id="research" className="section">
        <h2 className="section-title">Research Experience</h2>
        <ItemRow date="2024 - now">
          <strong>Research Lead</strong>,{' '}
          <a href="https://aiart.georgetown.domains" target="_blank" rel="noopener noreferrer">
            Generative AI in Art
          </a>
          , Washington, DC. Advised by Prof. Elissa Redmiles, Prof. Kristelia
          Garcia, and Prof. Toni-Lee Sangastiano.
        </ItemRow>
        <ItemRow date="2025">
          <strong>Research Group Member</strong>, Center for AI and Digital
          Policy, Washington, DC. Advised by Prof. Melodena Stephens.
        </ItemRow>
        <ItemRow date="2025">
          <strong>Student Researcher</strong>, Technology Impact Lab,
          Georgetown Law, Washington, DC.
        </ItemRow>
        <ItemRow date="2023">
          <strong>Graduate Research Assistant</strong>, University of
          Sheffield, UK. Advised by Bina Ogbebor and Ilya Yablokov.
        </ItemRow>
        <ItemRow date="2020">
          <strong>Research Fellow</strong>, HEDA/United Nations COVID-19 Social
          Research Initiative, Nigeria.
        </ItemRow>
      </section>

      <section id="education" className="section">
        <h2 className="section-title">Education</h2>
        <ItemRow date="2024 - 2029">
          <strong>Georgetown University</strong>, Washington, DC &mdash; PhD in
          Computer Science
        </ItemRow>
        <ItemRow date="2022 - 2023">
          <strong>University of Sheffield</strong>, United Kingdom &mdash; M.A. in
          Global Journalism, Distinction
        </ItemRow>
        <ItemRow date="2015 - 2020">
          <strong>University of Port Harcourt</strong>, Nigeria &mdash; B.S. in
          Computer Science, First Class Honours
        </ItemRow>
      </section>

      <section id="awards" className="section">
        <h2 className="section-title">Awards &amp; Fellowships</h2>
        <ItemRow date="2025">
          Fellow, United Nations 63rd Graduate Study Program, Geneva, Switzerland
          (top 5% of 1,250 graduate students across 203 countries)
        </ItemRow>
        <ItemRow date="2025">
          FASPE Design and Technology Fellow, Fellowships at Auschwitz for the
          Study of Professional Ethics &mdash; Germany, Poland
        </ItemRow>
        <ItemRow date="2024">Fritz Family Fellowship, USA</ItemRow>
        <ItemRow date="2023">Emerging Leaders Award, Black in AI, USA</ItemRow>
        <ItemRow date="2022">
          Allan and Nesta Ferguson Trust Scholarship, $48,000 funding for
          research study in AI and Journalism
        </ItemRow>
        <ItemRow date="2022">
          U.S. Department of State, EducationUSA Opportunity Funds Award (top 1%
          of 7,500+ applicants)
        </ItemRow>
        <ItemRow date="2020">
          Best Graduating Student, Department of Computer Science, University of
          Port Harcourt, Nigeria
        </ItemRow>
      </section>

      <section id="service" className="section">
        <h2 className="section-title">Academic Services</h2>
        <ItemRow date="2026">
          <strong>Reviewer</strong>, ACM Conference on Fairness, Accountability,
          and Transparency (FAccT)
        </ItemRow>
        <ItemRow date="2026">
          <strong>Reviewer</strong>, International Journal of Critical
          Infrastructure Protection (Elsevier)
        </ItemRow>
        <ItemRow date="2022.09 - 2023.05">
          <strong>President</strong>, All African Post Graduate Research Network
          Society, United Kingdom
        </ItemRow>
        <ItemRow date="2022.09 - 2023.05">
          <strong>Student Representative</strong>, National Union of Students
          Conference, United Kingdom
        </ItemRow>
        <ItemRow date="2022.09 - 2023.05">
          <strong>Departmental Representative</strong>, University of Sheffield
        </ItemRow>
      </section>

      <section id="presentations" className="section">
        <h2 className="section-title">Talks &amp; Workshops</h2>
        <ItemRow date="2026">
          Research Presentation and Spotlight, &ldquo;Generative Models in Art:
          Artistic and Economic Value,&rdquo; Fritz Family Fellows Research
          Showcase, Georgetown University, Washington, DC
        </ItemRow>
        <ItemRow date="2026">
          Invited Speaker and Facilitator, &ldquo;AI &amp; The Future of
          Authorship, Ownership, and Copyright,&rdquo; Georgetown Day School,
          Washington, DC
        </ItemRow>
        <ItemRow date="2026">
          Invited Speaker &amp; Workshop Leader, Diversity Day, National Cathedral
          School, Washington, DC
        </ItemRow>
        <ItemRow date="2025">
          Research Exhibitor, &ldquo;Generative Models in Art,&rdquo; Center for
          Democracy &amp; Technology (CDT) Tech Prom, The LINE DC, Washington, DC
        </ItemRow>
      </section>

      <section id="teaching" className="section">
        <h2 className="section-title">Teaching Experience</h2>
        <ItemRow date="Fall 2026">
          <strong>Human-Centered Computing</strong>, Georgetown University
          &mdash; Teaching Assistant. Supported instruction in user studies,
          interview and survey design, qualitative coding, and experimental
          design.
        </ItemRow>
      </section>

      <section id="misc" className="section">
        <h2 className="section-title">Misc</h2>
        <ItemRow date="2004 - now">
          <strong>Rhythmic Soccer Fan.</strong> Proud to have maintained my
          passion for this beautiful sport.
        </ItemRow>
      </section>

      <footer className="footer">
        <p>Last updated: {new Date().toISOString().slice(0, 10)}</p>
      </footer>
    </PageLayout>
  );
}
