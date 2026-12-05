import React from "react";
import Head from "next/head";

const contacts = [
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/johncosio",
        icon: "LinkedIn",
    },
    {
        name: "GitHub",
        href: "https://github.com/sudoist",
        icon: "GitHub",
    },
    {
        name: "Email",
        href: "mailto:mail@jcos.io",
        icon: "Email",
    },
];

const timelines = [
    {
        id: 1,
        date: "2010",
        dateTime: "2010",
        name: "Began my career at Allied Banking Corporation",
        description: "Started as a Junior Software Engineer, building web applications.",
    },
    {
        id: 2,
        date: "2012",
        dateTime: "2012",
        name: "Joined Philippine National Bank",
        description: "Continued my career after the merger, moving into a Senior Software Engineer role and eventually leading a team.",
    },
    {
        id: 3,
        date: "2014",
        dateTime: "2014",
        name: "Started freelancing",
        description: "Began working directly with businesses on websites and custom software.",
    },
    {
        id: 4,
        date: "2017",
        dateTime: "2017",
        name: "Joined RCG Global Services",
        description: "Worked on web applications for Walt Disney Parks and Resorts.",
    },
    {
    id: 5,
    date: "2019",
    dateTime: "2019",
    name: "Joined MicroSourcing",
    description: "Worked on APIs and a public website for Winled Oy, including an API integrated with Autodesk Revit for lighting design.",
    },
    {
        id: 6,
        date: "2020",
        dateTime: "2020",
        name: "Joined the Globe ecosystem",
        description: "Worked on web development projects through 917Ventures and Asticom Technology Inc.",
    },
    {
        id: 7,
        date: "2021",
        dateTime: "2021",
        name: "Expanded into freelance and product work",
        description: "Worked on LMS platforms for Skill Success and My Biz Niche, while also taking on freelance web projects.",
    },
    {
        id: 8,
        date: "2022",
        dateTime: "2022",
        name: "Joined the Housing & Development Board in Singapore",
        description: "Worked as a Java Developer on enterprise applications.",
    },
    {
        id: 9,
        date: "2025",
        dateTime: "2025",
        name: "Started as an Independent Software Consultant",
        description: "Founded Tigasoft Solutions to deliver custom business applications, automation and AI integrations.",
    },
];

const experiences = [
    {
        id: 1,
        date: "May 2025 - Present",
        name: "Independent Software Consultant",
        company: "Tigasoft I.T. Solutions · Self-employed",
        description:
            "Business process improvement and software consulting. Building custom software, AI-powered applications, internal business systems, and digital products.",
    },
    {
        id: 2,
        date: "Aug 2024 - May 2025",
        name: "Full Stack Developer | Web Developer",
        company: "Freelance Web Development · Full-time",
        description:
            "Built and maintained custom web applications and business systems for clients.",
    },
    {
        id: 3,
        date: "Nov 2022 - Aug 2024",
        name: "Java Developer",
        company: "Housing & Development Board · Full-time",
        description:
            "Developed and maintained enterprise Java applications for Singapore's public housing agency.",
    },
    {
        id: 4,
        date: "May 2021 - Nov 2022",
        name: "Full Stack Developer",
        company: "My Biz Niche · Full-time",
        description:
            "Built custom web applications and business systems for clients.",
    },
    {
        id: 5,
        date: "Dec 2020 - May 2021",
        name: "Front End Web Developer",
        company: "Skill Success",
        description:
            "Worked on frontend web development and application interfaces.",
    },
    {
        id: 6,
        date: "Jun 2020 - Nov 2020",
        name: "Frontend Web Developer Lead",
        company: "Asticom Technology Inc.",
        description:
            "Led frontend web development and worked on modern web applications.",
    },
    {
        id: 7,
        date: "Feb 2020 - May 2020",
        name: "Full Stack Developer | Web Developer",
        company: "Freelance Web Development · Freelance",
        description:
            "Built modern web applications from scratch using Java, PHP, MySQL, and JavaScript, while integrating DevOps into the development workflow.",
    },
    {
        id: 8,
        date: "Jan 2019 - Feb 2020",
        name: "Full Stack Developer",
        company: "MicroSourcing · Winled Oy Ltd.",
        description:
            "Worked on full stack web application development for an international client.",
    },
    {
        id: 9,
        date: "Jun 2017 - Dec 2018",
        name: "Front End Web Developer",
        company: "RCG Global Services · Walt Disney Parks and Resorts",
        description:
            "Developed web applications using Java, PHP, Angular, and Polymer.",
    },
    {
        id: 10,
        date: "Nov 2014 - Mar 2017",
        name: "Freelance Web Developer",
        company: "Freelance",
        description:
            "Built and maintained websites and web applications, including WordPress customization, hosting, domains, content management, and site administration.",
    },
    {
        id: 11,
        date: "Feb 2012 - Nov 2014",
        name: "Senior Software Engineer",
        company: "Philippine National Bank",
        description:
            "Developed JSP and PHP web applications and worked as a team leader.",
    },
    {
        id: 12,
        date: "Jul 2010 - Feb 2012",
        name: "Junior Software Engineer",
        company: "Allied Banking Corporation",
        description:
            "Developed JSP and PHP web applications.",
    },
];

const icons = {
    GitHub: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
            <path
                d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
    ),
    LinkedIn: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
            <path
                d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
    ),
    Phone: () => (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#000"
             className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"/>
        </svg>
    ),
    Email: () => (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#000"
             className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/>
        </svg>

    ),
};

export default function Home() {
    return (
    <div>
    
	    <Head>
	    <title>John Cosio — Independent Software Consultant & Founder of Tigasoft Solutions</title>
	    <meta
		name="description"
		content="Independent software consultant and founder of Tigasoft Solutions, with professional experience since 2010 across business applications, automation, AI and digital platforms."
	    />
	</Head>
    
        <div className="bg-white">
            {/* Header */}
            <header className="absolute inset-x-0 top-0 z-50">
                <nav className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8" aria-label="Global">
                    <div className="flex lg:flex-1">
                        <a href="#" className="-m-1.5 p-1.5">
                            <span className="sr-only">John Cosio</span>
                            <img
                                className="h-24 w-auto"
                                src="https://res.cloudinary.com/langitlupakintoncloud/image/upload/w_800/hugo/jcos.io/logo512x512_ghwawd.png"
                                alt="John Cosio"
                            />
                        </a>
                    </div>
                </nav>
            </header>

            <main className="isolate">
                {/* Hero section */}
                <div className="relative isolate -z-10 overflow-hidden bg-gradient-to-b from-indigo-100/20 pt-14">
                    <div
                        className="absolute inset-y-0 right-1/2 -z-10 -mr-96 w-[200%] origin-top-right skew-x-[-30deg] bg-white shadow-xl shadow-indigo-600/10 ring-1 ring-indigo-50 sm:-mr-80 lg:-mr-96"
                        aria-hidden="true"
                    />
                    <div className="mx-auto max-w-7xl px-6 py-32 sm:py-40 lg:px-8">
                        <div
                            className="mx-auto max-w-2xl lg:mx-0 lg:grid lg:max-w-none lg:grid-cols-2 lg:gap-x-16 lg:gap-y-6 xl:grid-cols-1 xl:grid-rows-1 xl:gap-x-8"
                        >
                            <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl lg:col-span-2 xl:col-auto">
                                John Cosio
                            </h1>
                
                            <div className="mt-6 max-w-xl lg:mt-0 xl:col-end-1 xl:row-start-1">
                                <p className="text-lg leading-8 text-gray-600 mb-5">
                                    Independent Software Consultant &amp; Founder of Tigasoft Solutions.
                                </p>
                
                                <p className="text-lg leading-8 text-gray-600 mb-5">
                                    I began my career in banking in 2010 before expanding into corporate engagements, independent consulting and international software development.
                                </p>
                
                                <p className="text-lg leading-8 text-gray-600 mb-5">
                                    Today, I operate <a href="https://tigasoft.dev/" className="text-indigo-600 underline">Tigasoft Solutions</a>, focusing on custom business applications, automation, AI integrations, websites and e-commerce.
                                </p>
                
                                <p className="text-lg leading-8 text-gray-600 mb-5">
                                    I try to find the simplest approach that fits the
                                    problem, resources, and constraints.
                                </p>
                
                                <p className="text-lg leading-8 text-gray-600 mb-5">
                                    No need for fancy buzzwords.
                                    <br />
                                    Let me know how I can help.
                                </p>
                
                                <div className="mx-auto max-w-7xl pb-8">
                                    <div
                                        className="mt-16 border-t border-gray-900/10 pt-8 sm:mt-20 md:flex md:items-center md:justify-between lg:mt-16"
                                    >
                                        <div className="flex space-x-6 md:order-2">
                                            {contacts.map((item) => (
                                                <a
                                                    key={item.name}
                                                    href={item.href}
                                                    className="text-gray-400 hover:text-gray-500"
                                                >
                                                    <span className="sr-only">{item.name}</span>
                                                    {React.createElement(
                                                        icons[item.icon],
                                                        { className: "h-6 w-6" }
                                                    )}
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                
                            <img
                                src="/images/photo.png"
                                alt="John Cosio"
                                className="mt-10 aspect-[6/5] w-full max-w-lg rounded-2xl object-cover sm:mt-16 lg:mt-0 lg:max-w-none xl:row-span-2 xl:row-end-2 xl:mt-36"
                            />
                        </div>
                    </div>
                
                    <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-white sm:h-32" />
                </div>

                {/* Timeline section */}
                <div className="mx-auto -mt-8 max-w-7xl px-6 lg:px-8">
                    <h2 className="text-3xl my-12 font-bold tracking-tight text-gray-900 sm:text-4xl">
                        The Journey So Far
                    </h2>
                
                    <div
                        className="mx-auto grid max-w-2xl grid-cols-1 gap-8 overflow-hidden lg:mx-0 lg:max-w-none lg:grid-cols-3"
                    >
                        {timelines.map((item) => (
                            <div key={item.id}>
                                <time
                                    dateTime={item.dateTime}
                                    className="flex items-center text-sm font-semibold leading-6 text-indigo-600"
                                >
                                    <svg
                                        viewBox="0 0 4 4"
                                        className="mr-4 h-1 w-1 flex-none"
                                        aria-hidden="true"
                                    >
                                        <circle
                                            cx={2}
                                            cy={2}
                                            r={2}
                                            fill="currentColor"
                                        />
                                    </svg>
                
                                    {item.date}
                
                                    <div
                                        className="absolute -ml-2 h-px w-screen -translate-x-full bg-gray-900/10 sm:-ml-4 lg:static lg:ml-8 lg:-mr-6 lg:w-auto lg:flex-auto lg:translate-x-0"
                                        aria-hidden="true"
                                    />
                                </time>
                
                                <p className="mt-6 text-lg font-semibold leading-8 tracking-tight text-gray-900">
                                    {item.name}
                                </p>
                
                                <p className="mt-1 text-base leading-7 text-gray-600">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
                
                <div className="mx-auto mt-28 max-w-7xl px-6 lg:px-8">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Industry Experience</h2>
                    <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">Experience accumulated since 2010 through employment, consulting and independent projects, not exclusively Tigasoft client engagements.</p>
                    <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
                        <div><h3 className="text-xl font-semibold text-gray-900">Banking and finance</h3><p className="mt-3 text-base leading-7 text-gray-600">ATM-related systems, employee incentives and internal operations.</p></div>
                        <div><h3 className="text-xl font-semibold text-gray-900">Logistics, transportation and ports</h3><p className="mt-3 text-base leading-7 text-gray-600">Booking, waybills, delivery integrations and automated workforce rostering.</p></div>
                        <div><h3 className="text-xl font-semibold text-gray-900">HR, payroll and education</h3><p className="mt-3 text-base leading-7 text-gray-600">Payroll middleware, employee 201 files, payslips, documents and learning platforms.</p></div>
                        <div><h3 className="text-xl font-semibold text-gray-900">Retail, food and beverage, fashion and lifestyle</h3><p className="mt-3 text-base leading-7 text-gray-600">Product websites, online stores, home décor and personal brands.</p></div>
                        <div><h3 className="text-xl font-semibold text-gray-900">Fine art, publishing and media</h3><p className="mt-3 text-base leading-7 text-gray-600">Legacy application maintenance, digital newspapers, editorial workflows, advertising and content platforms.</p></div>
                        <div><h3 className="text-xl font-semibold text-gray-900">Tourism, hospitality and lighting</h3><p className="mt-3 text-base leading-7 text-gray-600">International customer-facing platforms, CRM and business management.</p></div>
                        <div><h3 className="text-xl font-semibold text-gray-900">Government, insurance and nonprofit</h3><p className="mt-3 text-base leading-7 text-gray-600">Public housing enterprise applications, recruitment, agent management, training and outreach.</p></div>
                        <div><h3 className="text-xl font-semibold text-gray-900">Business Intelligence and Data Analytics</h3><p className="mt-3 text-base leading-7 text-gray-600">Development of interactive analytics dashboards, consumer segmentation tools, geographic data visualization and data-driven business applications.</p></div>
                        <div><h3 className="text-xl font-semibold text-gray-900">Sports, digital ventures and AI</h3><p className="mt-3 text-base leading-7 text-gray-600">Event registration, player rotation, digital products and AI communication; healthcare experience includes clinic appointment booking.</p></div>
                    </div>
                </div>

                {/* What I Build */}
                <div className="mx-auto mt-28 max-w-7xl px-6 lg:px-8">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        What I Build
                    </h2>
                
                    <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
                        I help businesses understand requirements and turn ideas, manual processes, and recurring
                        problems into practical software, from functional prototypes to working applications.
                    </p>
                
                    <div className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-2">
                        <div>
                            <h3 className="text-xl font-semibold leading-8 tracking-tight text-gray-900">
                                AI-Powered Applications
                            </h3>
                            <p className="mt-3 text-base leading-7 text-gray-600">
                                AI assistants, conversational applications, customer support,
                                lead handling, and workflows that connect AI with real business
                                processes.
                            </p>
                        </div>
                
                        <div>
                            <h3 className="text-xl font-semibold leading-8 tracking-tight text-gray-900">
                                Custom Business Systems
                            </h3>
                            <p className="mt-3 text-base leading-7 text-gray-600">
                                Internal tools, CRM, recruitment, booking, business intelligence dashboards, data visualization and reporting, and other systems built around how a business actually works.
                            </p>
                        </div>
                
                        <div>
                            <h3 className="text-xl font-semibold leading-8 tracking-tight text-gray-900">
                                Proofs of Concept, MVPs and Digital Products
                            </h3>
                            <p className="mt-3 text-base leading-7 text-gray-600">
                                Proof-of-concept and minimum viable product (MVP) development to validate business ideas through functional prototypes, alongside customer-facing applications, subscription products and portals.
                            </p>
                        </div>
                
                        <div>
                            <h3 className="text-xl font-semibold leading-8 tracking-tight text-gray-900">
                                Process Automation
                            </h3>
                            <p className="mt-3 text-base leading-7 text-gray-600">
                                Connecting existing tools and APIs, removing repetitive work,
                                and simplifying workflows that currently rely on manual steps.
                            </p>
                        </div>
                
                        <div>
                            <h3 className="text-xl font-semibold leading-8 tracking-tight text-gray-900">
                                Websites, E-commerce and Web Applications
                            </h3>
                            <p className="mt-3 text-base leading-7 text-gray-600">
                                Websites, online stores and practical web applications using
                                infrastructure, with an emphasis on maintainability and
                                keeping things as simple as they need to be.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Personal Projects and Creative Ventures */}
                <div className="mx-auto mt-24 mb-24 max-w-7xl px-6 lg:px-8">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Things I've Built
                    </h2>
                
                    <div className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-2">
                        <div className="rounded-2xl border border-gray-200 p-8">
                            <h3 className="text-xl font-semibold leading-8 tracking-tight text-gray-900">
                                <a className="text-indigo-600 underline" href="https://replyto.chat/">ReplyToChat</a>
                            </h3>
                            <p className="mt-3 text-base leading-7 text-gray-600">
                                Managed AI-powered customer communication through Messenger and WhatsApp, with tailored business workflows rather than a self-service multi-tenant SaaS.
                            </p>
                        </div>
                
                        <div className="rounded-2xl border border-gray-200 p-8">
                            <h3 className="text-xl font-semibold leading-8 tracking-tight text-gray-900">
                                <a className="text-indigo-600 underline" href="https://qard.codes/">Qard Codes</a>
                            </h3>
                            <p className="mt-3 text-base leading-7 text-gray-600">
                                Free digital business cards, shareable profiles, QR codes and contact downloads.
                            </p>
                        </div>
                
                        <div className="rounded-2xl border border-gray-200 p-8">
                            <h3 className="text-xl font-semibold leading-8 tracking-tight text-gray-900">
                                Insurance CRM (business application experience)
                            </h3>
                            <p className="mt-3 text-base leading-7 text-gray-600">
                                Internal business systems covering leads, recruitment,
                                dashboards, training, documents, and AI-assisted workflows.
                            </p>
                        </div>
                
                        <div className="rounded-2xl border border-gray-200 p-8">
                            <h3 className="text-xl font-semibold leading-8 tracking-tight text-gray-900">
                                AI Receptionist — ReplyToChat Implementation
                            </h3>
                            <p className="mt-3 text-base leading-7 text-gray-600">
                                Conversational appointment booking through WhatsApp, connecting AI-powered customer communication with clinic scheduling and business workflows.
                            </p>
                        </div>
                
                        <div className="rounded-2xl border border-gray-200 p-8">
                            <h3 className="text-xl font-semibold leading-8 tracking-tight text-gray-900">
                                <a className="text-indigo-600 underline" href="https://tigaevents.com/">TigaEvents</a>
                            </h3>
                            <p className="mt-3 text-base leading-7 text-gray-600">
                                Event registration and live voting platform designed for
                                reunions and community events.
                            </p>
                        </div>
                        <div className="rounded-2xl border border-gray-200 p-8">
                            <h3 className="text-xl font-semibold leading-8 tracking-tight text-gray-900"><a className="text-indigo-600 underline" href="https://kyu.tigaevents.com/">TigaKyu</a></h3>
                            <p className="mt-3 text-base leading-7 text-gray-600">Queue and player rotation management for recreational sports.</p>
                        </div>
                        <div className="rounded-2xl border border-gray-200 p-8">
                            <h3 className="text-xl font-semibold leading-8 tracking-tight text-gray-900"><a className="text-indigo-600 underline" href="https://fueltracker.ph/">FuelTracker PH</a></h3>
                            <p className="mt-3 text-base leading-7 text-gray-600">Philippine fuel price monitoring and historical information.</p>
                        </div>
                        <div className="rounded-2xl border border-gray-200 p-8">
                            <h3 className="text-xl font-semibold leading-8 tracking-tight text-gray-900"><a className="text-indigo-600 underline" href="https://sungoals.com.ph/">Sun Goals</a></h3>
                            <p className="mt-3 text-base leading-7 text-gray-600">A mobile-first feeding tracker for families and caregivers.</p>
                        </div>
                        <div className="rounded-2xl border border-gray-200 p-8">
                            <h3 className="text-xl font-semibold leading-8 tracking-tight text-gray-900"><a className="text-indigo-600 underline" href="https://itsmorepun.com/">It's More Pun</a></h3>
                            <p className="mt-3 text-base leading-7 text-gray-600">A collection of terrible puns, some of which you can wear. An independent creative publishing venture exploring visual wordplay, AI-assisted illustration, brand development and potential merchandise designs.</p>
                        </div>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="bg-gray-100">
                    <div
                        className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:flex lg:items-center lg:justify-between lg:px-8"
                    >
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                            Let's build something together.
                            <br />
                            <div className="mt-4 flex space-x-6 md:order-2">
                                {contacts.map((item) => (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        className="text-gray-400 hover:text-gray-500"
                                    >
                                        <span className="sr-only">{item.name}</span>
                                        {React.createElement(
                                            icons[item.icon],
                                            { className: "h-6 w-6" }
                                        )}
                                    </a>
                                ))}
                            </div>
                        </h2>
                
                        <div className="mt-10 flex items-center gap-x-6 lg:mt-0 lg:flex-shrink-0">
                            <a
                                href="https://projects.jcos.io/"
                                className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                            >
                                View projects
                            </a>
                
                            <a
                                href="https://jcos.io/"
                                className="text-sm font-semibold leading-6 text-gray-900"
                            >
                                About me <span aria-hidden="true">→</span>
                            </a>
                        </div>
                    </div>
                </div>

            </main>
        </div>
        
        </div>
    )
}
