import blomboLogo from '@/assets/images/blomboLogo.png'
import docheckLogo from '@/assets/images/logo-docheck.png'
import palpitesF1Icon from '@/assets/images/palpites-f1-icon.png'
import palpitesF1 from '@/assets/images/palpites-f1.png'
import siteIgreja from '@/assets/images/siteIgreja.png'
import { ProjectsListType } from '@/types/ProjectsListType'

export const projectsList: ProjectsListType[] = [
  {
    slug: 'palpites-f1',
    year: '2026',
    name: 'Palpites F1',
    description:
      'A Formula 1 prediction game built for a group of friends. Before each Grand Prix, members guess the pole sitter and lap time, the race winner, and the fastest lap, then follow a season ranking that scores itself with live data from the OpenF1 API. It includes polls that open and close on their own, practice session results, a full season history, a mobile-first design, and an admin panel protected by two-factor authentication.',
    summary:
      'A prediction game for a group of friends: call the pole, the winner and the fastest lap, and let the ranking score itself.',
    role: 'Design, development and deployment',
    period: 'Nov – Dec 2026',
    overview: [
      'Palpites F1 is a Formula 1 prediction game I built for a group of friends. Before each Grand Prix, everyone guesses who takes pole and at what time, who wins the race and who sets the fastest lap. The site scores the guesses on its own and keeps a season ranking.',
      'Sign-up is invite-only. I designed, built and deployed it end to end, with Next.js on Vercel and Supabase for the database, authentication and scheduled jobs.',
    ],
    highlights: [
      {
        title: 'Two polls every weekend',
        text: 'Members guess the pole sitter and lap time, then the race winner and the fastest lap. Each poll opens and closes by itself from the session schedule, one minute before the session it predicts.',
      },
      {
        title: 'Guesses stay private until the poll closes',
        text: 'Row-level security in Postgres lets each person read only their own guess while the poll is open. Everyone’s guesses appear once it closes.',
      },
      {
        title: 'The ranking scores itself',
        text: 'Scheduled jobs fetch the official results from the OpenF1 API and score each guess, one point per correct pick. The pole result waits for an admin to confirm it, and ties go to whoever nailed more poles and winners.',
      },
      {
        title: 'Practice results and driver stats',
        text: 'Every practice session has its own classification page, with a detail view for each driver, so the guesses can be informed by the weekend so far.',
      },
      {
        title: 'An admin panel with an audit trail',
        text: 'Admins adjust session times and poll windows, correct results and manage who can sign up. Every change is written to an audit log, and the panel asks for a second factor.',
      },
      {
        title: 'Made for phones',
        text: 'A mobile-first dark interface in F1 red, with a live countdown to the poll deadline on the home screen.',
      },
    ],
    madeAt: 'Arthur Teixeira',
    madeAtLink: 'https://arthurteixeira.dev/',
    image: palpitesF1.src,
    icon: palpitesF1Icon.src,
    link: 'https://palpitesf1.vercel.app',
    technologies: [
      'React',
      'Next.js',
      'TypeScript',
      'Supabase',
      'PostgreSQL',
      'Supabase Auth',
      '2FA (TOTP)',
      'Vitest',
    ],
  },
  {
    slug: 'docheck',
    year: '2026',
    name: 'Docheck',
    description:
      'Founded to simplify fleet operations, this platform is a fleet management system designed to help companies monitor vehicle conditions, track maintenance, perform checklists, and communicate with drivers. The solution includes a web dashboard for administrators and a mobile app for employees, enabling real-time updates, issue reporting, and efficient fleet oversight.',
    summary:
      'A fleet management platform with a web dashboard for administrators and a mobile app for employees.',
    role: 'Frontend development, web and mobile',
    period: 'Aug 2025 – Mar 2026',
    overview: [
      'Docheck is a fleet management system built around the vehicle checklist. Employees fill it in on a mobile app, with photos, and administrators follow the condition of every vehicle, its pending issues and its maintenance from a web dashboard.',
      'I built the frontends with two teammates: the mobile app, written with Expo and React Native, and the Next.js web dashboard. The Java and Spring Boot backend was built by my teammates.',
    ],
    highlights: [
      {
        title: 'A dashboard that shows what needs attention',
        text: 'The home screen counts the unread checklists and the vehicles available or in maintenance, with charts of checklists per month, the most frequent problems and the vehicles that fail the most.',
      },
      {
        title: 'Every vehicle, with its history',
        text: 'Each vehicle has a page with its details, a fuel gauge, its checklist history and its pending issues. An issue records how many times it was reported, and an administrator can resolve it or discard it.',
      },
      {
        title: 'Vehicles organized in zones',
        text: 'A board groups the vehicles by zone and city, and moving a vehicle from one zone to another is a drag and drop.',
      },
      {
        title: 'Checklists with photos',
        text: 'Administrators open each checklist to see the mileage and the photos, and a badge counts the ones not yet seen.',
      },
      {
        title: 'A checklist filled in on the phone',
        text: 'In the app, the employee takes the photos with the camera, reviews and sends. The photos go straight to S3 through presigned URLs, so the images never pass through the server.',
      },
      {
        title: 'Notices from the dashboard to the app',
        text: 'Administrators create and delete notices on the web, and employees read them in the app, which keeps count of the unread ones.',
      },
      {
        title: 'Sign-in by badge number',
        text: 'Access is by badge number and password, with email verification and password reset. The private routes are protected, and a separate staging environment is deployed with Docker.',
      },
    ],
    madeAt: 'Arthur Teixeira',
    madeAtLink: 'https://arthurteixeira.dev/',
    image: docheckLogo.src,
    icon: docheckLogo.src,
    link: 'https://frota.pmto8bpm.com.br/login',
    technologies: [
      'React',
      'Next.js',
      'React Native',
      'Expo',
      'TypeScript',
      'Tailwind CSS',
      'TanStack Query',
      'Java',
      'Spring Boot',
      'AWS',
    ],
  },
  {
    slug: 'blombo',
    year: '2025',
    name: 'Blombô',
    description:
      'Founded in 2017, Blombô is an art gallery specializing in the auction market and online art sales. Based in São Paulo, the gallery stands out for hosting auctions of art, wine, luxury accessories, and designer furniture.',
    summary:
      'The platform of a São Paulo art gallery: a public site where people browse lots and bid live, and an admin where the team runs the auctions.',
    role: 'Frontend Development Intern',
    period: 'Jan – Apr 2025',
    overview: [
      'Blombô is an art gallery in São Paulo that runs auctions of art, wine, luxury accessories and designer furniture. The platform is split in three codebases: the public site where people sign up, browse the lots and bid, the admin the gallery team uses to set up and run each auction, and the email templates.',
      'I worked on the three as a frontend intern at VIFE Solutions, alongside another developer. In the public site I built sign-up, the lot pages and the live auction room. In the admin I built the home screen, the auction creation flow, the live operator area and the reports. In the emails, I built the templates.',
    ],
    highlights: [
      {
        title: 'A live auction room',
        text: 'Bidders follow the lot on the block, the current bid and a sidebar with the other lots, and send bids from the same screen. Bids and lot changes arrive over a WebSocket, so nobody needs to refresh. Modals handle the login, the auction terms and the end of the transmission.',
      },
      {
        title: 'An operator area for the auctioneer',
        text: 'In the admin, the person running the sale moves to the next or previous lot, calls the next bid, cancels a bid, sends a bid or a message to the room, and ends the auction.',
      },
      {
        title: 'Auctions created in steps',
        text: 'A three-step form and a summary screen create an auction. The lots come from an .xlsx spreadsheet, and their images are uploaded straight to S3 through signed URLs. Auctions can be edited and deleted afterwards.',
      },
      {
        title: 'Lots worth browsing',
        text: 'Each lot has its own page, with an image carousel, an expanded image view and a share menu. The list filters by price and by favorites.',
      },
      {
        title: 'Sign-up and profile in steps',
        text: 'Account creation runs in steps, and completing the profile looks up the address from the postal code (CEP). The session refreshes its token without sending the person back to the login.',
      },
      {
        title: 'Reports for every auction',
        text: 'The admin has a reports area where each auction opens into its lots, the full bid history and the details of each bidder.',
      },
      {
        title: 'Transactional emails',
        text: 'The welcome email comes in two versions, one for an incomplete sign-up and one for a completed one, written as React components with React Email.',
      },
    ],
    madeAt: 'VIFE Solutions',
    madeAtLink: 'https://vifesolutions.com/',
    image: blomboLogo.src,
    icon: 'https://github.com/blombotech.png',
    link: 'https://blombo.com/',
    technologies: [
      'React',
      'Next.js',
      'TypeScript',
      'TanStack Query',
      'WebSocket',
      'React Email',
      'NodeJS',
      'AWS',
    ],
  },
  {
    slug: 'batista-agape-church',
    year: '2024',
    name: 'Batista Ágape Church',
    description:
      'Batista Ágape Church. We are a community of Christians whose greatest purpose is to worship and serve Jesus Christ.',
    summary:
      'The website of a church community centered on worship and service, with its content edited in a headless CMS.',
    role: 'Frontend development',
    period: 'Oct 2024 – Jul 2026',
    overview: [
      'Batista Ágape Church is a community of Christians whose greatest purpose is to worship and serve Jesus Christ. The site is where a visitor finds who the church is, which ministries and small groups exist, and the latest online services.',
      'I built the frontend: the home page and its sections, the about page, the ministries list and detail pages, and the small groups page. The texts and images come from Hygraph, so the church team can change them without touching the code.',
    ],
    highlights: [
      {
        title: 'Content in a headless CMS',
        text: 'The home hero, the pastor section, the about page and the ministries are fetched from Hygraph with GraphQL queries in server components, instead of being written into the code.',
      },
      {
        title: 'The latest services, always up to date',
        text: 'The home page lists the three newest videos of the church’s YouTube channel, fetched from the YouTube Data API and cached for an hour.',
      },
      {
        title: 'A page for each ministry',
        text: 'A ministries list opens into a detail page for each one, so a visitor can see what every ministry does before getting in touch.',
      },
      {
        title: 'Join a small group',
        text: 'The small groups page has a form that validates the name, email, address and message with a schema, and shows what is wrong under each field.',
      },
      {
        title: 'Light and dark, from phone to desktop',
        text: 'Responsive layouts, a light and a dark theme that follows the visitor’s choice, and a header that reacts to scrolling.',
      },
    ],
    madeAt: 'Arthur Teixeira',
    madeAtLink: 'https://arthurteixeira.dev/',
    image: siteIgreja.src,
    icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqsPOdj86Bf05jUzeaU1Q59Z-cVKDN-05vIQ&s',
    link: 'https://igreja-batista-agape.vercel.app/',
    technologies: [
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'shadcn/ui',
      'Hygraph',
      'GraphQL',
    ],
  },
]
