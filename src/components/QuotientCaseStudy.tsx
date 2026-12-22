import type { CSSProperties, ReactNode } from 'react'
import '@fontsource/poppins/400.css'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/600.css'
import '@fontsource/poppins/700.css'
import '@fontsource/assistant/400.css'
import '@fontsource/assistant/600.css'
import './quotientCaseStudy.css'

import fiitjeeLogo from '../assets/quotient/fiitjee-logo.webp'
import heroTablets from '../assets/quotient/hero-tablets.webp'
import pattern from '../assets/quotient/pattern.svg'
import flower from '../assets/quotient/flower.webp'
import interview1 from '../assets/quotient/interview-1.webp'
import interview2 from '../assets/quotient/interview-2.webp'
import trialScreens from '../assets/quotient/trial-screens.webp'
import screenLanding from '../assets/quotient/screen-landing.webp'
import screenJourney from '../assets/quotient/screen-journey.webp'
import screenWeightage from '../assets/quotient/screen-weightage.webp'
import screenGrid from '../assets/quotient/screen-grid.webp'
import screenGridEdit from '../assets/quotient/screen-grid-edit.webp'
import screenFaculty from '../assets/quotient/screen-faculty.webp'
import facultyTable from '../assets/quotient/faculty-table.webp'

// All coordinates below are pixels in the 1400 x 13136 Figma frame.

const B = ({ children }: { children: ReactNode }) => <strong>{children}</strong>

function Section({ title, tone = 'white', className = '', children }: { title: string; tone?: 'white' | 'blue' | 'page'; className?: string; children: ReactNode }) {
  return (
    <section className={`gq-section gq-${tone} ${className}`}>
      <div className="gq-inner">
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  )
}

type Note = { y: number; body: ReactNode }

/** A screenshot with note boxes on its right. `top` is the frame y of the screenshot; `lines` are the connector paths and `dots` their end points. */
function Annotated({ src, alt, top, height, shadow, notes, lines, dots, children }: { src: string; alt: string; top: number; height: number; shadow: 'low' | 'soft'; notes: Note[]; lines: string[]; dots: [number, number][]; children?: ReactNode }) {
  return (
    <div className="gq-annotated">
      <img className={`gq-screen gq-shadow-${shadow}`} src={src} alt={alt} width={871} height={Math.round(height)} style={{ aspectRatio: `871 / ${height}` }} loading="lazy" />
      {children}
      <ul className="gq-notes">
        {notes.map((n) => (
          <li key={n.y} style={{ '--y': n.y - top } as CSSProperties}>
            {n.body}
          </li>
        ))}
      </ul>
      <svg className="gq-lines" viewBox={`70 ${top} 1260 ${height}`} aria-hidden="true">
        {lines.map((d) => (
          <path key={d} d={d} />
        ))}
        {dots.map(([x, y]) => (
          <g key={`${x} ${y}`}>
            <circle className="gq-halo" cx={x} cy={y} r={7} />
            <circle cx={x} cy={y} r={4} />
          </g>
        ))}
      </svg>
    </div>
  )
}

function IaColumn({ root, x, width, headX, headWidth, nodes }: { root: string; x: number; width: number; headX: number; headWidth: number; nodes: [string, string][] }) {
  return (
    <div className="gq-ia-col" style={{ '--x': x, '--w': width, '--hx': headX, '--hw': headWidth } as CSSProperties}>
      <h3>{root}</h3>
      <ul>
        {nodes.map(([a, b]) => (
          <li key={a}>
            {a}
            <br />
            {b}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function QuotientCaseStudy() {
  return (
    <main className="gq">
      <header className="gq-hero">
        <div className="gq-hero-inner">
          <svg className="gq-glow" viewBox="0 0 1400 680" aria-hidden="true">
            <defs>
              <filter id="gq-blur" x="597" y="-66" width="715" height="852" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feGaussianBlur stdDeviation="71.2881" />
              </filter>
            </defs>
            <g filter="url(#gq-blur)">
              <ellipse cx="954.735" cy="360.361" rx="170.351" ry="312.001" transform="rotate(30 954.735 360.361)" fill="#7691EE" />
            </g>
          </svg>
          <img className="gq-logo" src={fiitjeeLogo} width={150} height={35} alt="FIITJEE" />
          <div className="gq-hero-copy">
            <h1>Glorifire Quotient (GQ)</h1>
            <div className="gq-meta">
              <div>
                <h3>My Role</h3>
                <p>
                  Research &amp;
                  <br />
                  Product Design
                </p>
              </div>
              <div>
                <h3>Timeline</h3>
                <p>3 Months</p>
              </div>
            </div>
            <h3>Outcome</h3>
            <ul className="gq-bullets">
              <li>
                68% increase in platform usage &amp; timely <br className="gq-br" />
                update of syllabus.
              </li>
              <li>20% reduction in complaints.</li>
              <li>23% improved student results.</li>
              <li>35% enhanced efficiency.</li>
            </ul>
          </div>
          <img className="gq-tablets" src={heroTablets} width={567} height={474} alt="Glorifire Quotient screens for teachers, shown on three stacked tablets" />
        </div>
      </header>

      <Section title="What is Glorifire Quotient?" className="gq-what">
        <img className="gq-pattern" src={pattern} alt="" />
        <p>
          GQ, short for Glorifire Quotient, is a tool designed to review how well a teacher is doing by monitoring and studying their daily work. It
          looks at things like whether lessons are completed on time, the types of assignments given to students, and other measurable activities. By
          bringing all this information together, the GQ module <B>gives a complete picture of a teacher’s performance.</B>
        </p>
      </Section>

      <Section title="From where did the problem arise?" tone="blue" className="gq-problem">
        <ul className="gq-bullets">
          <li>
            Teachers were <B>not updating the current status of syllabus</B> on the application{'\u00a0 '}and rolling out the tests or giving offline{' '}
            <br className="gq-br" />
            tests which was in turn effecting the student outcome (Giving offline tests were effecting the outcome as a student will not able to see
            his question-wise performance, the past mistakes or if he just want to reattempt the question).
          </li>
          <li>
            There were many <b>complaints from students</b> regarding some teachers but were <b>unable to exactly track the problem</b>.
          </li>
          <li>
            Hence the system was <b>not able to correctly predict</b> the potential &amp; progress of a student.
          </li>
        </ul>
      </Section>

      <Section title="Expected Goals" className="gq-goals">
        <img className="gq-flower" src={flower} alt="" />
        <p>
          The primary goal of this module is to provide clear insights into a teacher's performance,{' '}
          <B>offering both teachers and administrators transparency about the evaluation process.</B> It ensures that both parties have a clear
          understanding of the performance metrics and the factors used for analysis, promoting accountability.
        </p>
        <h3>My Role</h3>
        <p className="gq-role">
          My role was to <B>collaborate with the stakeholders and product manager to understand the requirements</B>. Further in the process I
          designed wireframes, prototype, High Fidelity design. I also took up the designs for the <B>impact areas of GQ.</B>
        </p>
        <div className="gq-platforms">
          <p>This module is designed for two platforms:</p>
          <ol className="gq-bold-nums">
            <li>
              <B>Teachers Platform</B> (Glorifire Stakeholder): One where teachers can access and review their performance details.
            </li>
            <li>
              <B>Operations Platform</B> (Institute Management): For administrators to view &amp; manage metrics, data, and make necessary updates.
            </li>
          </ol>
        </div>
        <div className="gq-nudge">
          <h3>Designed for?</h3>
          <p>
            This module is specifically designed to help teachers assess and improve their performance.{' '}
            <B>It also serves as a tool for higher authorities to gain insights into teachers' strengths and areas for improvement.</B> By using this
            system, administrators can identify where teachers excel and where additional support or development may be needed.
          </p>
        </div>
      </Section>

      <Section title="Research" tone="blue" className="gq-research">
        <h3>User Interview</h3>
        <p>The Product Manager and I sat with the stakeholders to understand the requirements. The questions were really open-ended.</p>
        <ol className="gq-questions">
          <li>In your own words, what is the system going to be?</li>
          <li>What should this system accomplish for the organization?</li>
          <li>Personally, for your role, how do define success for the module?</li>
          <li>What information should the user get?</li>
          <li>Within the organisation, who all are going to be users?</li>
        </ol>
        <div className="gq-photos">
          <img src={interview1} width={615} height={313} alt="Stakeholders discussing requirements at a whiteboard" loading="lazy" />
          <img src={interview2} width={615} height={313} alt="The team working together around a table with laptops" loading="lazy" />
        </div>
        <h3>User POV</h3>
        <ol className="gq-pov">
          <li>
            The upper management wanted holistic performance view of every teacher and how much active and involved a teacher is in day-to-day process
          </li>
          <li>They wanted transparency so that a teacher may have access to his own growth chart and may also improve accordingly.</li>
          <li>
            The Management want to see clear <B>trajectory of teacher, alignment with organisational goals.</B>
          </li>
        </ol>
      </Section>

      <Section title="The Method Used" tone="page" className="gq-method">
        <p>
          There are many metrics already running in the teachers platform which shows many different type of growth trends like Progress index of
          students, Success index, Authoring contribution, Allotted assignments etc.
          <br />
          <B>All these metrics are further used to calculate the GQ of any teacher.</B>
        </p>
        <h3>Metrics used -</h3>
        <ol className="gq-bold-nums">
          <li>
            <B>Progress Index</B> - This tells you about the progress of the batches. For a teacher is calculated as average of progress index for all
            the students assigned to that batch.
          </li>
          <li>
            <B>Success Index</B> - This value determines the chances of success of the students in their goals. The higher percentage indicates
            students are more likely to achieve their goals.
          </li>
          <li>
            <B>Authoring Contributions</B> - Here the teachers create new questions &amp; Content, they also verify new content added by students.
            This tracks the how much a teacher is active in the overall process.
          </li>
          <li>
            <B>Goal setting</B> - Whether the students successfully setting their goals.
          </li>
          <li>
            <B>Test History</B> - Here the teacher may access the students performance in all attempted tests.
          </li>
        </ol>
      </Section>

      <Section title="Challenges" tone="blue" className="gq-challenges">
        <p>
          The major challenge was to club the already running indexes in a manner that a user will be able to understand easily. The user should also
          have knowledge from what part is it derived from.
        </p>
        <ol>
          <li>
            Initial idea was to <B>put all metrics upfront</B> but that would make it difficult for the end user to understand.
          </li>
          <li>
            This was also rejected as the <B>user is already seeing those metrics in its individual form</B>.
          </li>
          <li>
            Next we started <B>clubbing different index together</B>. We tried different combinations.
          </li>
          <li>
            We also tried giving <B>new rating scale and percentage grid for easy understanding</B> of the upper management &amp; teachers (Rating
            Scale translates complex data{'\u00a0 '}into more understandable categories).
          </li>
          <li>
            The other challenge was to put the type of graph that would not indicate that as the course progress the user’s GQ will increase.{' '}
            <B>This GQ is calculated based on the potential achieved to align with the target.</B>
          </li>
        </ol>
      </Section>

      <Section title="Some trial methods" tone="page" className="gq-trials">
        <p>Here are the screens that were rejected because of the following reasons:</p>
        <ol>
          <li>
            Initially the flow showed all the calculations upfront. This was rejected as it would be difficult for the user to understand each and
            every calculation. We wanted such solutions that the user will understand in a single glance.
          </li>
          <li>
            The screen was <B>overwhelming with information</B>, it was <B>difficult to find the key information</B> that we want to convey.
          </li>
          <li>
            So many calculation on the frontend UI would result in <B>slow loading time</B> and lagging.
          </li>
          <li>
            In all the rejected screens there is no information about how the <B>full GQ percentage is calculated</B> which was the key ingredient of
            all the mentioned parameters.
          </li>
          <li>
            The progress bars may also{' '}
            <B>miscommunicate that upon completion of certain topics or as when the course will progress their GQ score will also grow</B>. We didn’t
            want any leading miscommunications hence this was not taken forward.
          </li>
        </ol>
        <img className="gq-trial-screens" src={trialScreens} width={1260} height={764} alt="Six rejected versions of the Glorifire Quotient mobile screen" loading="lazy" />
      </Section>

      <Section title="Information Architecture" tone="blue" className="gq-architecture">
        <div className="gq-ia">
          <h3 className="gq-ia-home">Home</h3>
          <IaColumn
            root="GQ Landing"
            x={262.5}
            width={283}
            headX={66.5}
            headWidth={150}
            nodes={[
              ['Qualitative score\u00a0', '(Rating scale)'],
              ['GQ Contribution', 'Factors'],
              ['My GQ Calculation with', 'Tips & Suggestions'],
              ['Detailed Report of', 'Factors Contributing'],
            ]}
          />
          <IaColumn
            root="myGQ Journey"
            x={679.5}
            width={318}
            headX={65}
            headWidth={188}
            nodes={[
              ['Factor Wise GQ Graph', '(Week, Month, Year wise)'],
              ['Factor Wise Weighted/', 'Absolute Performance'],
            ]}
          />
          <svg className="gq-ia-lines" viewBox="70 5546 1260 541" aria-hidden="true">
            <path d="M456.5 5608.66V5640M474 5714V5746M908.5 5714V5746M557.5 5683H791" />
            <path className="gq-head" d="M456.5 5644.57l2.9-5h-5.8zM795.5 5683l-5-2.9v5.8z" />
            <path d="M470.5 5742.8l3.5 3.2 3.5-3.2M905 5742.8l3.5 3.2 3.5-3.2" />
          </svg>
        </div>
      </Section>

      <Section title="Business Benefit" className="gq-benefit">
        <ol className="gq-bold-nums">
          <li>
            <B>Improved Teacher Performance:</B> By providing teachers with clear feedback and actionable insights, the module encourages continuous
            improvement, leading to better outcomes &amp; 20% reduction in complaints.
          </li>
          <li>
            <B>68% increase in platform usage &amp; timely update of syllabus.</B>
          </li>
          <li>
            <B>Accountability and Transparency:</B> With clear metrics, both teachers and administrators have transparency in performance evaluations,
            reducing conflicts and building accountability, trust.
          </li>
          <li>
            <B>35% Enhanced Efficiency:</B> This modules streamlines the evaluation process, saving efforts of HR teams by automated performance
            tracking and reporting.
          </li>
          <li>
            <B>23% improved student results.:</B> Standard educators helps in driving student success and satisfaction, which further transforms into
            better institutional performance.
          </li>
          <li>
            <B>Talent Retention and Development:</B> Recognizing top-performing educators helps with retention, while identifying areas for
            improvement allows for targeted training.
          </li>
        </ol>
      </Section>

      <h2 className="gq-band">THE FINAL SCREENS</h2>

      <Section title="Landing screen" tone="blue" className="gq-screens">
        <Annotated
          src={screenLanding}
          alt="Glorifire Quotient landing screen: rating message, contribution chart, GQ calculation table and a detailed report of each factor"
          top={6990}
          height={1525}
          shadow="low"
          notes={[
            {
              y: 6973,
              body: 'The GQ Score is mentioned at the top, with rating scale grid below it. A message is also given to show them whether they have been demoted or promoted from the previous score.',
            },
            { y: 7219, body: 'All the factors and their target and achieved percentage is shown.' },
            { y: 7323, body: 'Some tips on how to improve the overall GQ score is shown.' },
            {
              y: 7427,
              body: (
                <>
                  GQ Calculation which was necessary for the user is shown for transparency. <br className="gq-br" />
                  Here the weighted and the absolute values (Out of 100) with overall GQ percentage at the bottom.
                </>
              ),
            },
            { y: 7640, body: 'In here the all the detailed reports of the factors are given and how they impact the GQ score.' },
            {
              y: 7775,
              body: (
                <>
                  3 (i). <B>Progress &amp; Success Index</B> are clubbed under the heading “<B>Unraveling 100% Potential of Every Student</B>” because
                  both the index deals with the progress of batch and students. This has the <B>most weightage</B> as we wanted the teacher to focus on
                  the <br className="gq-br" />
                  development and growth of students
                </>
              ),
            },
            { y: 8040, body: '3 (ii). Transformational Index as the name suggests is about much a student has transformed since the beginning.' },
            {
              y: 8176,
              body: '3 (iii). Goal setting, Authoring Index, & assignments & study packages are clubbed under “Other Activities” as these are most scoring criteria for a teacher has been less weightage.',
            },
          ]}
          lines={[
            'M903.7 7120H968.96',
            'M831.24 7292H974.77',
            'M893.727 7516.5V7390.5H974',
            'M964.79 7536H731',
            'M627 7944L939 7939V7736H977.5',
            'M908.59 8003H977.89',
            'M893.81 8140H975.76',
            'M892.81 8189H976.76',
          ]}
          dots={[
            [972.777, 7120],
            [973.594, 7292],
            [974.652, 7391],
            [970.609, 7536],
            [972.652, 7735],
            [976.711, 8002],
            [976.582, 8139],
            [975.582, 8189],
          ]}
        />

        <h2>myJourney Screen</h2>
        <Annotated
          src={screenJourney}
          alt="myGQ Journey screen: a week by week graph above a table of factor wise weighted performance"
          top={8638}
          height={934.021}
          shadow="low"
          notes={[
            { y: 8692, body: 'Here is a global timeline filter to switch between years, months & Week data' },
            {
              y: 8796,
              body: "Summary of Factor wise journey to illustrate the trajectory of a teacher's performance over time, allowing for easy identification of trends and patterns",
            },
            { y: 9106, body: 'Factorwise tabular data to easily compare performance over time.' },
          ]}
          lines={['M895 8707H977', 'M895 8810H972', 'M891 9119H972']}
          dots={[
            [976, 8707],
            [976, 8810],
            [976, 9119],
          ]}
        />

        <div className="gq-explain">
          <h3>What are Weighted &amp; Absolute Performance ?</h3>
          <p>
            <B>Weighted Performance:</B> The Weighted Performance indicates the performance of each factor relative to the total Target weight assigned
            to them in the overall GQ calculation. Target weights for factors are outlined below:
          </p>
          <p>
            <B>Absolute performance:</B> Absolute performance indicates the achievement within each GQ factor, evaluated against a benchmark total of
            100.
          </p>
        </div>
      </Section>

      <h2 className="gq-band gq-band-deep">THE MANAGEMENT AND THE COLLECTION OF ALL DATA IS HERE</h2>

      <Section title="GQ Parameters’ Weightage" tone="blue" className="gq-screens gq-management">
        <p>
          All the management of the parameters or factors is done here. The user may add or subtract any parameters or change its composition.
        </p>
        <Annotated
          src={screenWeightage}
          alt="Operations screen listing each GQ parameter with its weightage"
          top={10182}
          height={535.741}
          shadow="soft"
          notes={[
            { y: 10260, body: 'Edit CTA leads to detail edit screen.' },
            { y: 10394, body: 'All the parameter wise segregation with its weightage.' },
            { y: 10532, body: 'Daily, weekly or monthly targets mentioned for content creation & Validation' },
          ]}
          lines={['M903 10273H968', 'M897 10406H975', 'M712 10630H978']}
          dots={[
            [975, 10273],
            [976, 10406],
            [977, 10629],
          ]}
        />

        <h2>GQ Score vs Percentage Grid</h2>
        <p>This module manages the rating scale and the message shown. The user may add or subtract number of GQ Levels.</p>
        <Annotated
          src={screenGrid}
          alt="Operations screen listing the GQ levels with their percentage range, badge and messages"
          top={10902.7}
          height={464.533}
          shadow="soft"
          notes={[
            {
              y: 10995.7,
              body: (
                <>
                  3 Categories of messages are displayed- Natural, Promoted, Demoted Messages.
                  <br />
                  All having its own significance.
                </>
              ),
            },
            { y: 11183.7, body: 'While editing upper bound is disabled as it will automatically take the lower bound of next row. Its done so reduce error.' },
          ]}
          lines={['M855 11095.7H976', 'M532.5 11650.7V11391.7H976.5V11307.7']}
          dots={[
            [979, 11095.7],
            [976, 11306.7],
          ]}
        />
        <img className="gq-grid-edit" src={screenGridEdit} width={1259} height={433} alt="Edit mode of the GQ score grid, with editable levels, ranges and messages" loading="lazy" />

        <h2>Faculty GQ Performance</h2>
        <p>
          All the performance related data is stored here and visible through this module.{'\u00a0 '}The user may also go-through year-wise performance of
          a teacher
        </p>
        <Annotated
          src={screenFaculty}
          alt="Operations screen comparing the GQ performance of each faculty member"
          top={12093.9}
          height={464.533}
          shadow="soft"
          notes={[
            { y: 12156.9, body: <>Data can be displayed for{'\u00a0 '}past academic years as well.</> },
            { y: 12283.9, body: 'All parameters-wise data is displayed, with all details of respective teachers.' },
          ]}
          lines={['M977 12229H773.5V12303', 'M909 12296.9H977']}
          dots={[
            [977, 12229],
            [977, 12296.9],
          ]}
        />
        <img className="gq-faculty-table" src={facultyTable} width={1261} height={300} alt="Full faculty table with three academic years of data for every GQ factor" loading="lazy" />
      </Section>

      <Section title="Future Scope" className="gq-future">
        <p>This module will further be linked with teacher’s appraisal &amp; promotion process.</p>
      </Section>
    </main>
  )
}
