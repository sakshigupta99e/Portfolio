import type { ReactNode } from 'react'
import '@fontsource/nunito-sans/400.css'
import '@fontsource/nunito-sans/600.css'
import '@fontsource/nunito-sans/700.css'
import '@fontsource/poppins/400.css'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/600.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
// Stand-in for Recoleta Alt (a paid font). If a licensed Recoleta Alt is installed or added via @font-face, it is used first.
import '@fontsource-variable/fraunces/full.css'
import './inventoryCaseStudy.css'

import heroBg from '../assets/inventory/hero-bg.svg'
import heroLaptop from '../assets/inventory/hero-laptop.png'
import fiitjeeLogo from '../assets/inventory/fiitjee-logo.png'
import logoZoho from '../assets/inventory/logo-zoho.png'
import logoOdoo from '../assets/inventory/logo-odoo.png'
import logoCelonis from '../assets/inventory/logo-celonis.png'
import interview1 from '../assets/inventory/interview-1.webp'
import interview2 from '../assets/inventory/interview-2.webp'
import interview3 from '../assets/inventory/interview-3.webp'
import interview4 from '../assets/inventory/interview-4.webp'
import affinity from '../assets/inventory/affinity-mapping.webp'
import ideationNotes from '../assets/inventory/ideation-notes.webp'
import designedScreens from '../assets/inventory/designed-screens.webp'
import screenDashboard from '../assets/inventory/screen-dashboard-national.webp'
import screenOrders from '../assets/inventory/screen-orders-list.webp'
import screenDetails from '../assets/inventory/screen-order-details.webp'
import screenEdit from '../assets/inventory/screen-edit-details.webp'
import screenCreate from '../assets/inventory/screen-create-order.webp'
// Diagrams are inlined so their Poppins/Roboto labels use the page's web fonts.
import wireframeNational from '../assets/inventory/wireframe-national.svg?raw'
import wireframeCentre from '../assets/inventory/wireframe-centre.svg?raw'
import iaNational from '../assets/inventory/ia-national.svg?raw'
import iaCentre from '../assets/inventory/ia-centre.svg?raw'

type Tone = 'white' | 'grey'

function Section({ title, tone = 'white', children, className = '' }: { title: string; tone?: Tone; children: ReactNode; className?: string }) {
  return (
    <section className={`ics-section ics-${tone} ${className}`}>
      <div className="ics-inner">
        <h2 className="ics-h2">{title}</h2>
        {children}
      </div>
    </section>
  )
}

const B = ({ children }: { children: ReactNode }) => <strong>{children}</strong>

function Diagram({ svg, label }: { svg: string; label: string }) {
  return <div className="ics-diagram" role="img" aria-label={label} dangerouslySetInnerHTML={{ __html: svg }} />
}

/** Shows an image cropped the way the Figma frame crops it: w/h/x/y are percentages of the frame box. */
function Crop({ src, alt = '', box, w, h, x = 0, y = 0, className = '' }: { src: string; alt?: string; box: string; w: number; h: number; x?: number; y?: number; className?: string }) {
  return (
    <span className={`ics-crop ${className}`} style={{ aspectRatio: box }}>
      <img src={src} alt={alt} loading="lazy" style={{ width: `${w}%`, height: `${h}%`, left: `${x}%`, top: `${y}%` }} />
    </span>
  )
}

function Screen({ src, alt }: { src: string; alt: string }) {
  return <img className="ics-screen" src={src} alt={alt} loading="lazy" />
}

export default function InventoryCaseStudy() {
  return (
    <main className="ics">
      {/* Hero */}
      <header className="ics-hero" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="ics-hero-inner">
          <img className="ics-hero-logo" src={fiitjeeLogo} width={150} height={35} alt="FIITJEE" />
          <div className="ics-hero-copy">
            <h1>Inventory Management</h1>
            <div className="ics-hero-meta">
              <div>
                <h3>My Role</h3>
                <p>Research &amp; Product<br />Design</p>
              </div>
              <div>
                <h3>Timeline</h3>
                <p>3 Months</p>
              </div>
            </div>
            <h3>Outcome</h3>
            <ul>
              <li>Better forecasting</li>
              <li>98% accuracy in inventory records</li>
              <li>Reduction in in holding costs &amp; excess inventory</li>
            </ul>
          </div>
          <img className="ics-hero-laptop" src={heroLaptop} width={615} height={359} alt="Inventory Management Summary dashboard on a laptop" />
        </div>
      </header>

      <Section title="What is an Inventory Management system in FIITJEE?">
        <p>
          An operations management system (OMS) is a software application or platform designed to oversee and optimize the various operational
          processes and activities within an organization. It provides a centralized framework that integrates and manages key functions.
        </p>
      </Section>

      <Section title="Project Overview" tone="grey">
        <div className="ics-overview">
          {[
            ['Problem Statement', ['Automation of the existing workflow', 'Real time data tracking availability', 'Reduction in human error rate']],
            ['Solution', ['Automated the existing workflow', 'Created a dashboard with real time APIs', 'Reduction in human error rate']],
            ['Impact', ['Automation of the existing workflow', 'Real time data tracking availability', 'Reduction in human error rate']],
          ].map(([h, items]) => (
            <div key={h as string}>
              <h3>{h}</h3>
              <ul>
                {(items as string[]).map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Where did the problem came from?">
        <p>
          There was a requirement to <B>cut the high maintenance cost</B> of managing inventory. The aim was to <B>reduce manual error</B>, save time
          &amp; accuracy in data.
        </p>
      </Section>

      <Section title="Research" tone="grey">
        <h3 className="ics-h3">Competitive Analysis</h3>
        <p>This competitive analysis helped us to gain insights, draw inspiration from successful models employed by established brands.</p>
        <div className="ics-competitors">
          <div className="ics-glow" aria-hidden />
          <div className="ics-comp">
            <Crop className="logo-zoho" src={logoZoho} box="74.88 / 68.51" w={142.55} h={155.81} x={-25.53} y={-30.23} />
            <span>Zoho Inventory<br />Management</span>
          </div>
          <div className="ics-comp">
            <img className="logo-odoo" src={logoOdoo} width={116} height={37} alt="" />
            <span>Odoo Inventory<br />Management</span>
          </div>
          <div className="ics-comp">
            <Crop className="logo-celonis" src={logoCelonis} box="1 / 1" w={218.4} h={122.96} x={-59.65} y={-11.48} />
            <span>Celonis Inventory<br />Management</span>
          </div>
        </div>

        <h3 className="ics-h3">User Interviews</h3>
        <p>
          To understand the problem better we <B>interviewed some FIITJEE officials</B>, their daily routine and all task they have to do in a day.
        </p>
        <h3 className="ics-h3">Interviewee Selection</h3>
        <p>
          The interviewees were selected based on their job profile. One person was interviewed from each level in the system from Managing head,
          Supervisor, Assistant Manager, Stock Handler on ground level, AO etc.
        </p>
        <p className="ics-tight">
          In total <B>8 people were interviewed from all ranks</B>.
        </p>
        <div className="ics-photos">
          <Crop className="p1" src={interview1} alt="Interview session in a meeting room" box="641.23 / 368.48" w={124.24} h={121.69} x={-24.24} y={-21.74} />
          <Crop className="p2" src={interview2} alt="Whiteboard with the vendor application flow" box="409.42 / 370.33" w={100} h={120.7} y={-20.7} />
          <Crop className="p3" src={interview3} alt="Team reviewing the flow on a laptop" box="409.21 / 361.07" w={100.05} h={99.43} y={0.48} />
          <Crop className="p4" src={interview4} alt="Mapping the flow on a whiteboard" box="654.25 / 370.33" w={100} h={100} />
        </div>

        <h3 className="ics-h3">User Interview Process &amp; Questions</h3>
        <p>
          The questions were designed by the UX Researcher, Product Manager and myself. During the interview my role was to shadow the product
          manager and researcher. The questions that were asked are as follows:
        </p>
        <ol className="ics-list ics-questions">
          <li>Can you describe your typical workflow for managing inventory from receipt to delivery?</li>
          <li>What are the biggest challenges you face with inventory management?</li>
          <li>How do you handle inventory discrepancies or stockout ?</li>
          <li>How do you currently track inventory levels and movements?</li>
          <li>How do you forecast demand and plan inventory levels accordingly?</li>
          <li>How do you handle returns, exchanges, or other adjustments to inventory?</li>
          <li>What types of products do you handle, and how does the inventory management process differ for each type?</li>
          <li>Have you experienced issues with overstock or under-stock situations?</li>
          <li>Are there any features or functionalities you feel are missing from your current system?</li>
        </ol>
      </Section>

      <Section title="User’s Pain Points">
        <p>After interviewing and analysing we discovered the stakeholder faced the following pain points:</p>
        <h4 className="ics-pain-label">
          Distributor Pain Points <small>(National)</small>
        </h4>
        <ul className="ics-pain">
          <li>Manual process <B>lead to high cost, missing products</B> etc..</li>
          <li><B>Unsold Stock or Stock Out</B> situations resulted in loss to the company.</li>
          <li>Unable to <B>predict the future demands</B> accurately which created delays in supply.</li>
          <li>Current processes had <B>room for manual errors, inconsistencies in the information</B>.</li>
        </ul>
        <h4 className="ics-pain-label">
          Buyer Pain Points <small>(Centre)</small>
        </h4>
        <ul className="ics-pain">
          <li><B>Unsold Stock or Stock Out</B> situations resulted in loss to the centre.</li>
          <li>
            Requires <B>online tracking of the dispatched products</B>, the out of stock products, and other communications for better functioning of
            the overall system.
          </li>
          <li>
            <B>Track the distributed inventory</B> to students. Also wanted to <B>adjust the count of inventory</B> incase it went missing, misplaced or
            damaged in transport.
          </li>
        </ul>
      </Section>

      <Section title="Affinity Mapping" tone="grey">
        <p>
          After brainstorming sessions, user interviews and observations, affinity mapping was useful in synthesising insights into logical groups,{' '}
          <B>large amounts of qualitative data and identify patterns.</B>
        </p>
        <img className="ics-affinity" src={affinity} alt="Affinity map of sticky notes on a wall" loading="lazy" />
      </Section>

      <Section title="How Might we?">
        <p>
          After thoroughly examining the stakeholders' challenges, we crafted a series of "How might we" questions to guide our design thinking
          process and encourage innovative solutions:
        </p>
        <ol className="ics-list ics-hmw">
          <li>How might we <B>simplify the inventory tracking interface</B> to make it more intuitive for users managing large volumes of stock?</li>
          <li>How might we <B>enhance the system's integration</B> with supplier and sales platforms to ensure real-time updates and accurate stock levels?</li>
          <li>How might we <B>develop advanced reporting and analytics features</B> to help users quickly identify trends, forecast demand, and manage inventory effectively?</li>
        </ol>
      </Section>

      <Section title="Ideation" tone="grey">
        <p>
          The first step was the ideation where we mapped the user flow based on stakeholder requirements and the information we received.{' '}
          <B>Taking stakeholder input into account</B>, we developed several flow variations to visualise the system structure and the overall
          process.
        </p>
        <img className="ics-ideation" src={ideationNotes} alt="Handwritten notes mapping the user flow" loading="lazy" />
        <p>
          <B>Multiple feedbacks were gathered</B> from various stakeholders. Some changes were made based on the input. The points were as follows:
        </p>
        <ul className="ics-list ics-feedback">
          <li>How to show multiple Phases (semester) of multiple programs?</li>
          <li>How to set Min/Max buffer stock of products?</li>
          <li>How to show Partial orders?</li>
          <li>Products and packages cannot be shown in the same flow, a product maybe a part of many packages.</li>
          <li>How forecasting of students &amp; Products/Packages will be calculated?</li>
        </ul>
        <p className="ics-after-list">These points and other edge cases were carefully analysed and the flow was updated.</p>
      </Section>

      <Section title="Wireframing">
        <p>After ideating &amp; updating the flow 1st draft of wireframes were made &amp; journey was mapped.</p>
        <div className="ics-diagrams ics-wire">
          <Diagram svg={wireframeNational} label="User flow, Inventory Management (National)" />
          <Diagram svg={wireframeCentre} label="User flow, Inventory Management (Centre)" />
        </div>
      </Section>

      <Section title="Information Architecture" tone="grey">
        <div className="ics-diagrams ics-ia">
          <Diagram svg={iaNational} label="Information architecture, Inventory Management (National)" />
          <Diagram svg={iaCentre} label="Information architecture, Inventory Management (Centre)" />
        </div>
      </Section>

      <Section title="What benefits to the business were accomplished?">
        <div className="ics-benefits">
          <h3>Cost Savings:</h3>
          <ul className="ics-list">
            <li>20-30% reduction in holding costs by optimising stock levels and <B>reducing excess inventory</B>.</li>
            <li>15% lower total inventory costs due to fewer errors and <B>better forecasting.</B></li>
          </ul>
          <h3>Real-Time Tracking:</h3>
          <ul className="ics-list">
            <li>90% reduction in the time spent on manual inventory counts.</li>
            <li>95% decrease in the likelihood of stockout due to real-time updates.</li>
          </ul>
          <h3>Improved Accuracy:</h3>
          <ul className="ics-list">
            <li>98% accuracy in inventory records, compared to an average of 85% with manual tracking.</li>
            <li><B>75% reduction in human error</B> related to data entry and stock management.</li>
          </ul>
          <h3>Data Integration:</h3>
          <ul className="ics-list">
            <li>50% faster processing of inventory-related transactions by integrating with accounting and sales systems.</li>
            <li>35% increase in the <B>accuracy of financial reports</B> through consolidated data.</li>
          </ul>
        </div>
      </Section>

      <Section title="Challenges Experienced Along the Way" tone="grey">
        <ol className="ics-challenges">
          <li>
            <h3>User Requirements</h3>
            <p>Understanding and accurately capturing the <B>diverse needs of various users</B>, including inventory managers, warehouse staff, and stakeholders.</p>
          </li>
          <li>
            <h3>Manual to Automated work flows</h3>
            <p>
              The user needed the <B>manual excel upload and automated ways of managing the flows incorporated in a single design for inclusivity</B> of
              all technical and non-technical people. Because the user cannot simply switch to automated methods and that may hamper the smoothness and
              working of the company, so initially we needed both flows.
            </p>
          </li>
          <li>
            <h3>Error Handling and Feedback</h3>
            <p>
              In an automated inventory system, users encounter <B>frequent errors during stock entry, but the system provides vague error messages</B>.
              We needed to implement clear, actionable feedback to help users correct mistakes and understand the issues.
            </p>
          </li>
          <li>
            <h3>Data Migration</h3>
            <p>
              The company needs to <B>migrate years of manual data</B> into the new system. Issues arise when some historical data is{' '}
              <B>incomplete or inaccurately recorded</B>, requiring data cleansing and validation efforts.
            </p>
          </li>
          <li>
            <h3>User Experience</h3>
            <p>
              Creating an intuitive and user-friendly interface that <B>minimises training time</B> and maximises efficiency, especially for{' '}
              <B>non-technical users</B>.
            </p>
          </li>
        </ol>
      </Section>

      <Section title="Designed Screens" className="ics-screens-intro">
        <img className="ics-overview-board" src={designedScreens} alt="Overview of all designed screens grouped by flow" loading="lazy" />
      </Section>

      <Section title="Inventory Dashboard - National" className="ics-screen-section">
        <p>
          Dashboard provides a visual representation of key metrics and count. The key metrics relates to Products and order management to give a
          broader perspective as it <B>helps in easy decision making of day to day activities.</B>
        </p>
        <Screen src={screenDashboard} alt="Inventory Management Summary (National) dashboard" />
      </Section>

      <Section title="Purchase Orders List - Centre" className="ics-screen-section">
        <ul className="ics-list">
          <li>This summarises information based on the hierarchy level of the user ie. national level head, state level officer, area, centre, sub-centre heads etc.</li>
          <li>Here the user <B>creates new orders</B> &amp; may checks the <B>past orders and orders in transit.</B></li>
          <li>The “Create Order” CTA <B>splits into Bulk &amp; Individual upload</B> to give flexibility of <B>creating multiple orders</B> at the same time.</li>
        </ul>
        <Screen src={screenOrders} alt="Orders list for a centre" />
      </Section>

      <Section title="Purchase Orders Details - Centre" className="ics-screen-section">
        <ul className="ics-list">
          <li>It contains every detail of a single entity.</li>
          <li>Helps in <B>tracking the current status</B> of the order placed.</li>
          <li>In case of delivered order the centre can <B>place return or missing items</B> with the National store.</li>
        </ul>
        <Screen src={screenDetails} alt="Order details with tracking" />
      </Section>

      <Section title="Purchase Orders Edit Details - Centre" className="ics-screen-section">
        <ul className="ics-list">
          <li>
            For orders that are not yet “In Transit”, details screen will have a “Edit Details” CTA to <B>modify data if required</B>.In the Edit details
            screen the user can edit the items like add or reduce the items.
          </li>
        </ul>
        <Screen src={screenEdit} alt="Edit order details form" />
      </Section>

      <Section title="Create Orders - Centre" className="ics-screen-section ics-last">
        <ul className="ics-list">
          <li>This is a order creation form. Add all required details, <B>any notes, &amp; custom packages</B> as well.</li>
        </ul>
        <Screen src={screenCreate} alt="Create an order form" />
      </Section>
    </main>
  )
}
