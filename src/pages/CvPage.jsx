import PageLayout from '../components/layout/PageLayout';

export default function CvPage() {
  return (
    <PageLayout title="CV">
      <section className="section cv">
        <h2 className="section-title">CV</h2>
        <p>
          3700 O St NW, Washington, DC 20057 &bull; wko7@georgetown.edu &bull;{' '}
          <a href="https://www.linkedin.com/in/wisdom-obinna/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>{' '}
          &bull;{' '}
          <a href="https://github.com/wisdomobinna" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>{' '}
          &bull;{' '}
          <a href="https://wisdomobinna.github.io" target="_blank" rel="noopener noreferrer">
            Webpage
          </a>
        </p>

        <h3>Education</h3>
        <ul>
          <li>
            <strong>Georgetown University</strong>, Washington, DC, USA (2024 -
            2029)
            <br />
            PhD Computer Science
            <br />
            <em>Supervisor:</em> Prof. Elissa Redmiles
          </li>
          <li>
            <strong>University of Sheffield</strong>, United Kingdom (2022 -
            2023)
            <br />
            Master of Arts, Global Journalism: Distinction | 4.00/4.00 WES iGPA
            <br />
            <em>Supervisor:</em> Dr. Ilya Yablokov
          </li>
          <li>
            <strong>University of Port Harcourt</strong>, Nigeria (UNIPORT)
            (2015 - 2020)
            <br />
            Bachelor of Science, Computer Science: First Class Honours | CGPA
            4.63/5.00 (3.80/4.00 WES iGPA)
            <br />
            <em>Supervisor:</em> Prof. P.O. Asagba
          </li>
        </ul>

        <hr />

        <h3>Publications</h3>
        <h4>Peer reviewed</h4>
        <ul>
          <li>
            <strong>Obinna, W.</strong>, Wang, J., Lima, G., Duncan, C., Redmiles,
            E., Garcia, K., &amp; Sangastiano, T.-L. What Is the Value of AI Art?
            Evidence from a Juried Exhibition.{' '}
            <em>ACM Conference on Creativity &amp; Cognition (C&amp;C), 2026.</em>{' '}
            <a href="https://arxiv.org/abs/2611.10150" target="_blank" rel="noopener noreferrer">
              arXiv
            </a>
          </li>
          <li>
            Cre&#539;u, A.-M., Kireev, K., Abdalla, A., <strong>Obinna, W.</strong>,
            Meier, R., Bargal, S.A., Redmiles, E.M., &amp; Troncoso, C. Evaluating
            Concept Filtering Defenses against Child Sexual Abuse Material
            Generation by Text-to-Image Models.{' '}
            <em>IEEE Symposium on Security and Privacy (S&amp;P), 2026</em>, pp.
            290&ndash;309.{' '}
            <a href="https://ieeexplore.ieee.org/abstract/document/11573560" target="_blank" rel="noopener noreferrer">
              Paper
            </a>
          </li>
          <li>
            <strong>Obinna, W.</strong>, Barlage, K., Alt, F., &amp; Berger, H.I.
            I See DNS People: DNS Resolver Security, Through Operator
            Perspectives and Practices.{' '}
            <em>Twenty-Second Symposium on Usable Privacy and Security (SOUPS
            2026)</em>, pp. 275&ndash;292.
          </li>
          <li>
            <strong>Obinna, W.</strong>, Mayahi, S., Kaplun, D. I., Mokryn, O.,
            Malkin, N., &amp; Berger, H.I. User Experiences, Mental Models and Governance Expectations for AI Chatbot Refusals.{' '}
            <em>ACM Conference on Human Factors in Computing Systems (CHI 2027),
            to appear.</em>
          </li>
        </ul>
        {/* Under review: hidden while FAccT review is anonymous.
        <h4>Under review</h4>
        <ul>
          <li>
            <strong>Obinna, W.</strong>, Lima, G., Wang, H., Garcia, K.,
            Sangastiano, T.-L., &amp; Redmiles, E. What an AI Label Leaves Out:
            How Disclosure of Human Contribution Shapes Perceived Value of AI
            Art.{' '}
            <em>ACM Conference on Fairness, Accountability, and Transparency
            (FAccT 2027), under review.</em>
          </li>
          <li>
            Cintaqia, P., <strong>Obinna, W.</strong>, Kumar, D., Qin, L., &amp;
            McDonald, A. &ldquo;We Tried Our Best to Hide Any Privacy
            Problems&rdquo;: Navigating the Challenges of Using Nude Data in
            Research.{' '}
            <em>ACM Conference on Fairness, Accountability, and Transparency
            (FAccT 2027), under review.</em>
          </li>
        </ul>
        */}
        <h4>Technical &amp; policy reports</h4>
        <ul>
          <li>
            Smith, H., <strong>Obinna, W.</strong>, Reineking, B., Mian, K., &amp;
            Jamous, J. From Chalkboards to Algorithms: EdTech Readiness for the
            Colorado AI Act.{' '}
            <em>Technology Impact Lab, Institute for Technology Law &amp; Policy,
            Georgetown Law</em>, May 2025.{' '}
            <a
              href="https://www.law.georgetown.edu/tech-institute/wp-content/uploads/sites/42/2025/08/AI-in-Colorado-EdTech-Full-Report.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              PDF
            </a>
          </li>
          <li>
            <strong>Obinna, W.</strong> Code, Power, and Responsibility.{' '}
            <em>FASPE 2025 Journal, Fellowships at Auschwitz for the Study of
            Professional Ethics</em>, 2025.{' '}
            <a
              href="https://www.faspe-ethics.org/2025-journal-wisdom-obinna/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Online
            </a>
          </li>
        </ul>

        <hr />

        <h3>Research Experience</h3>
        <ul>
          <li>
            <strong>Research Lead</strong>,{' '}
            <a href="https://aiart.georgetown.domains" target="_blank" rel="noopener noreferrer">
              Generative AI in Art
            </a>
            , Washington, DC (Sept 2024 - Sept 2025)
            <br />
            <em>Advisors:</em> Elissa Redmiles, Kristelia Garcia, Toni-Lee
            Sangastiano
            <br />
            Designed and deployed an interactive generative AI system for
            creative image generation, instrumented to capture prompt revisions,
            iterative creation behavior, decision timestamps, and human-AI
            authorship signals. Designed a multi-stage experimental study
            combining behavioral interaction data, surveys, and evaluations from
            110 peer and expert jurors, and modeled how levels of human
            intervention relate to perceived creative contribution, authorship,
            and ownership. Presented at Lauinger Library (April 2025) and
            CDT&rsquo;s Tech Prom (October 2025).
          </li>
          <li>
            <strong>Researcher</strong>, AI Safety Evaluation of Text-to-Image
            Models, Washington, DC (2025)
            <br />
            <em>Collaborators:</em> Elissa Redmiles, Carmela Troncoso, Ana-Maria
            Cre&#539;u, Klim Kireev
            <br />
            Designed image evaluation pipelines and model experiments to assess
            concept-filtering defenses in Stable Diffusion models; contributed to
            benchmarking 20+ automated detection methods across CC3M and
            LAION-Face; characterized safety&ndash;utility trade-offs of filtered
            and unfiltered models.
          </li>
          <li>
            <strong>Research Lead</strong>, User Experiences with LLM Refusals,
            Washington, DC (2026)
            <br />
            <em>Collaborators:</em> Osnat Mokryn, Nathan Malkin, Harel Berger
            <br />
            Conducted semi-structured interviews with 32 users across 3
            countries on how they experience refusals from large vision-language
            models; found that political and geographical context shaped both
            what users expected models to refuse and how they experienced
            refusals.
          </li>
          <li>
            <strong>Research Lead</strong>, DNS Resolver Security Practices,
            Washington, DC (2026)
            <br />
            <em>Collaborators:</em> Harel Berger, Florian Alt, Katharina Barlage
            <br />
            Interviewed 24 DNS security practitioners across 23 organizations in
            14 countries; identified a perception-to-reality gap in DNSSEC
            adoption and translated findings into recommendations for tool
            developers.
          </li>
          <li>
            <strong>Student Researcher</strong>, Technology Impact Lab,
            Georgetown Law, Washington, DC (Jan - May 2025)
            <br />
            Audited AI-generated special-education plans (IEPs) for demographic
            bias: generated 200 IEPs from 20 prompts varying gender,
            race/ethnicity, grade level, and religion while holding disability
            descriptions constant; applied adversarial prompt testing and
            thematic and sentiment content analysis (87% inter-rater
            reliability).
          </li>
          <li>
            <strong>Graduate Research Assistant</strong>, University of Sheffield, UK (Jan - July 2023)
            <br />
            <em>Advisors:</em> Dr. Bina Ogbebor, Dr. Ilya Yablokov
            <br />
            Conducted and analyzed 45 interviews in a mixed-methods study,
            developing a framework of behavioral responses to misinformation
            environments.
          </li>
          <li>
            <strong>Research Fellow</strong>, HEDA/United Nations COVID-19 Social
            Research Initiative, Nigeria (May - Sept 2020)
            <br />
            Processed research data covering 400 communities in Python and
            applied NLP/ML methods (BERT, SVM, Na&iuml;ve Bayes) to analyze
            stakeholder communications and sentiment.
          </li>
        </ul>

        <hr />

        <h3>Research Methods &amp; Skills</h3>
        <ul>
          <li>
            <strong>Computational Research &amp; Prototyping:</strong>{' '}
            Instrumented web-based research platforms, behavioral data
            collection, generative-model evaluation, ablation studies, NLP
            classification (BERT, SVM, Na&iuml;ve Bayes), LLM-assisted data
            annotation; PyTorch, Hugging Face, LLM APIs, React.
          </li>
          <li>
            <strong>Quantitative Research &amp; Statistical Analysis:</strong>{' '}
            Experimental design, controlled and multi-stage experiments,
            hypothesis testing, statistical inference, large-scale behavioral
            data analysis, comparative evaluation, and benchmarking.
          </li>
          <li>
            <strong>User Studies &amp; Measurement:</strong> End-to-end
            mixed-methods research, survey design, user studies, usability
            testing, behavioral log analysis, expert and peer evaluations, and
            user experience measurement.
          </li>
          <li>
            <strong>Programming &amp; Data Analytics:</strong> Python (Pandas,
            NumPy, scikit-learn), R (dplyr), SQL; data cleaning, statistical
            analysis, data visualization, and reproducible research (Git).
          </li>
          <li>
            <strong>Qualitative &amp; Mixed-Methods Research:</strong>{' '}
            Semi-structured interviews, qualitative coding, thematic analysis
            (MAXQDA), and integration of quantitative and qualitative findings.
          </li>
          <li>
            <strong>Research Expertise:</strong> Human&ndash;computer interaction,
            human&ndash;AI interaction, generative AI, responsible AI and safety
            evaluation, AI-supported creative work, usable security and privacy.
          </li>
        </ul>

        <hr />

        <h3>Awards &amp; Fellowships</h3>
        <ul>
          <li>
            Fellow, United Nations 63rd Graduate Study Program, Geneva,
            Switzerland (top 5% of 1,250 graduate students across 203
            countries), 2025
          </li>
          <li>FASPE Design and Technology Fellow &mdash; Germany, Poland, 2025</li>
          <li>Fritz Family Fellowship, USA, 2024</li>
          <li>Emerging Leaders Award, Black in AI, USA, 2023</li>
          <li>
            Allan and Nesta Ferguson Trust Scholarship, $48,000 funding for
            research study in AI and Journalism, 2022
          </li>
          <li>
            U.S. Department of State, EducationUSA Opportunity Funds Award (top
            1% of 7,500+ applicants), 2022
          </li>
          <li>
            Best Graduating Student, Department of Computer Science, University
            of Port Harcourt, Nigeria, 2020
          </li>
        </ul>

        <hr />

        <h3>Selected Talks</h3>
        <ul>
          <li>
            Research Presentation and Spotlight, &ldquo;Generative Models in Art:
            Artistic and Economic Value,&rdquo; Fritz Family Fellows Research
            Showcase, Georgetown University, Washington, DC, 2026.
          </li>
          <li>
            Invited Speaker and Facilitator, &ldquo;AI &amp; The Future of
            Authorship, Ownership, and Copyright,&rdquo; Georgetown Day School
            (Washington, DC), 2026.
          </li>
          <li>
            Invited Speaker &amp; Workshop Leader, Diversity Day, National
            Cathedral School (Washington, DC), 2026.
          </li>
          <li>
            Research Exhibitor, &ldquo;Generative Models in Art,&rdquo; Center
            for Democracy &amp; Technology (CDT) Tech Prom, The LINE DC,
            Washington, DC, 2025.
          </li>
        </ul>

        <hr />

        <h3>Teaching &amp; Service</h3>
        <ul>
          <li>
            <strong>Teaching Assistant</strong>, Human-Centered Computing,
            Georgetown University (Fall 2026)
            <br />
            Supported instruction in human-centered research methods (user
            studies, interview and survey design, qualitative coding,
            experimental design) and guided students in using AI tools
            critically in their research.
          </li>
          <li>
            <strong>Academic Reviewer</strong>, ACM Conference on Fairness,
            Accountability, and Transparency (FAccT), 2026
          </li>
          <li>
            <strong>Academic Reviewer</strong>, International Journal of
            Critical Infrastructure Protection (Elsevier), 2026
          </li>
        </ul>

        <hr />

        <details className="cv-secondary">
          <summary>Industry &amp; Other Experience</summary>
          <ul>
            <li>
              <strong>DCA, Department of Communications</strong>, National
              Health Service, United Kingdom (Mar - Aug 2024)
            </li>
            <li>
              <strong>Visual &amp; Data Journalist</strong>, TodayFM 95.1 (Jan
              2019 - Oct 2021)
            </li>
            <li>
              <strong>Head of Design and Development</strong>, Nolela Inc. (Jun
              2018 - Dec 2020)
            </li>
            <li>
              <strong>Software Engineer</strong>, MediaCorp Inc. (Jun - Dec
              2018)
            </li>
          </ul>
        </details>

        <hr />

        <h3>Community Service</h3>
        <ul>
          <li>
            <strong>President</strong>, All African Post Graduate Research
            Network Society, United Kingdom (2022.09 - 2023.05)
          </li>
          <li>
            <strong>Student Representative</strong>, National Union of Students
            Conference, United Kingdom (2022.09 - 2023.05)
          </li>
          <li>
            <strong>Departmental Representative</strong>, University of
            Sheffield (2022.09 - 2023.05)
          </li>
          <li>
            <strong>ICT Editorial Lead</strong>, National Youth Service (NYSC)
            (2021.02 - 2022.02)
          </li>
          <li>
            <strong>Convener</strong>, OpenIQ code learning project, Nigeria
            (2017.06 - 2019.12)
          </li>
        </ul>

      </section>
    </PageLayout>
  );
}
