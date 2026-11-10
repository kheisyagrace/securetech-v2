import React from "react";
import Link from "next/link";
import "./cyber-deception.css";

export default function CyberDeceptionRedesign() {
    return (
        <div className="cd-redesign">
            {/* Hero Section */}
            <section className="hero">
                <div className="wrap hero-grid">
                    <div>
                        <div className="eyebrow">SecureTech Research Center · Swiss German University</div>
                        <h1>Cyber Deception<br />&amp; Honeynet Research</h1>
                        <p>
                            <strong>From honeypot deployment to intelligent threat intelligence.</strong> We study adversary activity through distributed deception environments, behavioral analytics and collaborative intelligence engineering.
                        </p>
                        <div className="actions">
                            <a href="#capabilities" className="btn">Explore research</a>
                            <Link href="/collaborate" className="btn ghost">Partner with us</Link>
                        </div>
                        <div className="taglist">
                            <span className="tag" style={{ color: "#d8efff", borderColor: "#527795" }}>Honeynet Research</span>
                            <span className="tag" style={{ color: "#d8efff", borderColor: "#527795" }}>IPv4 / IPv6</span>
                            <span className="tag" style={{ color: "#d8efff", borderColor: "#527795" }}>Threat Intelligence</span>
                        </div>
                    </div>
                    <div className="hero-art">
                        <svg viewBox="0 0 520 330" role="img" aria-label="Distributed honeypot nodes feeding a central intelligence platform">
                            <defs>
                                <linearGradient id="g-hero" x1="0" x2="1">
                                    <stop stopColor="#2b9fc7" />
                                    <stop offset="1" stopColor="#5be0d0" />
                                </linearGradient>
                            </defs>
                            <g stroke="#4c8bb2" strokeWidth="1.5" fill="none">
                                <path d="M80 80 L255 155 L430 80 M80 245 L255 155 L430 245 M80 80 L80 245 M430 80 L430 245" />
                            </g>
                            <g fill="#123f65" stroke="#65c8e4" strokeWidth="2">
                                <circle cx="80" cy="80" r="31" />
                                <circle cx="430" cy="80" r="31" />
                                <circle cx="80" cy="245" r="31" />
                                <circle cx="430" cy="245" r="31" />
                            </g>
                            <circle cx="255" cy="155" r="58" fill="#123d62" stroke="url(#g-hero)" strokeWidth="4" />
                            <g fill="white" fontFamily="Arial, sans-serif" textAnchor="middle">
                                <text x="80" y="85" fontSize="11">SSH</text>
                                <text x="430" y="85" fontSize="11">WEB</text>
                                <text x="80" y="250" fontSize="11">IPv6</text>
                                <text x="430" y="250" fontSize="11">IoT</text>
                                <text x="255" y="149" fontSize="13" fontWeight="bold">THREAT</text>
                                <text x="255" y="168" fontSize="13" fontWeight="bold">INTEL</text>
                                <text x="255" y="231" fill="#b8d9ee" fontSize="11">Distributed sensors · analytics · sharing</text>
                            </g>
                            <g fill="#69d4e8">
                                <circle cx="165" cy="116" r="4" />
                                <circle cx="345" cy="116" r="4" />
                                <circle cx="165" cy="203" r="4" />
                                <circle cx="345" cy="203" r="4" />
                            </g>
                        </svg>
                    </div>
                </div>
            </section>

            {/* Research Overview */}
            <section className="section" id="overview">
                <div className="wrap">
                    <div className="kicker">Research overview</div>
                    <h2>Turning adversary activity into actionable knowledge</h2>
                    <p className="lead">
                        SecureTech Research Center at Swiss German University advances cyber deception research to observe malicious activity, understand attacker behavior and develop threat intelligence that can support stronger cyber defense.
                    </p>
                    <p>
                        Our work connects distributed honeypot environments with data engineering, security analytics and intelligence-sharing practices. By analyzing how attackers interact with exposed services and network infrastructure, we seek to improve visibility into emerging threats and translate observations into structured, contextualized intelligence.
                    </p>
                    <p>
                        Through collaboration with academia, government, industry and the cybersecurity community, we aim to strengthen research capability and contribute to the resilience of Indonesia&apos;s digital infrastructure and the wider region.
                    </p>
                </div>
            </section>

            {/* Research Capabilities */}
            <section className="section alt" id="capabilities">
                <div className="wrap">
                    <div className="kicker">Research capabilities</div>
                    <h2>Six connected research domains</h2>
                    <p className="lead">
                        Our research spans the full lifecycle from deception and observation to analysis and controlled intelligence sharing.
                    </p>
                    <div className="grid">
                        <article className="card">
                            <div className="iconbox">01</div>
                            <h3>Multi-Protocol Honeypots</h3>
                            <p>SSH, web, remote access, IoT and other deception environments to study attacker interactions, tools and workflows.</p>
                        </article>
                        <article className="card">
                            <div className="iconbox">02</div>
                            <h3>IPv4 / IPv6 Threat Research</h3>
                            <p>Dual-stack threat visibility and research into attacks affecting ISPs, IXPs and Internet infrastructure.</p>
                        </article>
                        <article className="card">
                            <div className="iconbox">03</div>
                            <h3>Adversary Behavior Analytics</h3>
                            <p>Command, session and sequence analysis; clustering and classification of recurring attacker behavior.</p>
                        </article>
                        <article className="card">
                            <div className="iconbox">04</div>
                            <h3>AI-Driven Security Analytics</h3>
                            <p>Machine-learning research for event classification, anomaly identification, campaign grouping and analyst support.</p>
                        </article>
                        <article className="card">
                            <div className="iconbox">05</div>
                            <h3>Threat Intelligence Engineering</h3>
                            <p>IOC normalization, enrichment, correlation, confidence assessment, provenance and structured exchange.</p>
                        </article>
                        <article className="card">
                            <div className="iconbox">06</div>
                            <h3>Collaborative Cyber Defense</h3>
                            <p>Researching secure, governed intelligence sharing with trusted network operators and cyber defense communities.</p>
                        </article>
                    </div>
                </div>
            </section>

            {/* Research Platform & Architecture */}
            <section className="section" id="architecture">
                <div className="wrap">
                    <div className="kicker">Research platform</div>
                    <h2>From distributed sensors to threat intelligence</h2>
                    <p className="lead">
                        A logical view of the research platform: collect attacker interactions, process and enrich observations, analyze behavior, then publish reviewed intelligence through controlled sharing channels.
                    </p>
                    <div className="architecture">
                        <svg viewBox="0 0 1100 610" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Honeynet platform architecture showing sensors, NATS ingestion, ETL, storage, analytics and MISP">
                            <defs>
                                <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                                    <path d="M0,0 L6,3 L0,6" fill="#65c7e3" />
                                </marker>
                            </defs>
                            <rect x="8" y="8" width="1084" height="594" rx="18" fill="#071b35" stroke="#315779" />
                            <g fontFamily="Arial, sans-serif" fill="#fff">
                                <text x="34" y="42" fontSize="21" fontWeight="bold">SECURETECH · HONEYNET &amp; THREAT INTELLIGENCE PLATFORM</text>
                                <text x="34" y="65" fontSize="12" fill="#9fc4df">Logical reference architecture — validate component deployment status before external publication</text>
                            </g>
                            <g stroke="#4e8cb3" strokeWidth="1.5" fill="#12395c">
                                <rect x="35" y="105" width="220" height="130" rx="12" />
                                <rect x="300" y="105" width="190" height="130" rx="12" />
                                <rect x="535" y="105" width="220" height="130" rx="12" />
                                <rect x="800" y="105" width="260" height="130" rx="12" />
                                <rect x="35" y="300" width="220" height="130" rx="12" />
                                <rect x="300" y="300" width="190" height="130" rx="12" />
                                <rect x="535" y="300" width="220" height="130" rx="12" />
                                <rect x="800" y="300" width="260" height="130" rx="12" />
                            </g>
                            <g fontFamily="Arial, sans-serif" textAnchor="middle" fill="#fff">
                                <g fontSize="16" fontWeight="bold">
                                    <text x="145" y="137">1 · DECEPTION</text>
                                    <text x="395" y="137">2 · INGESTION</text>
                                    <text x="645" y="137">3 · ETL / ENRICH</text>
                                    <text x="930" y="137">4 · DATA LAYER</text>
                                    <text x="145" y="332">5 · ANALYTICS</text>
                                    <text x="395" y="332">6 · INTELLIGENCE</text>
                                    <text x="645" y="332">7 · SHARING</text>
                                    <text x="930" y="332">8 · CONSUMPTION</text>
                                </g>
                                <g fontSize="12" fill="#c7deef">
                                    <text x="145" y="165">Cowrie · Dionaea · Web · RDP</text>
                                    <text x="145" y="185">IoT / protocol sensors</text>
                                    <text x="395" y="165">NATS JetStream</text>
                                    <text x="395" y="185">Subjects · streams · replay</text>
                                    <text x="645" y="165">Normalize · deduplicate</text>
                                    <text x="645" y="185">GeoIP / ASN · enrichment</text>
                                    <text x="930" y="165">MongoDB · ClickHouse</text>
                                    <text x="930" y="185">Redis cache / serving</text>
                                    <text x="145" y="360">ML · clustering · rules</text>
                                    <text x="145" y="380">Campaign correlation</text>
                                    <text x="395" y="360">IOC extraction</text>
                                    <text x="395" y="380">Confidence · provenance</text>
                                    <text x="645" y="360">MISP · STIX / TAXII</text>
                                    <text x="645" y="380">Sharing policy / review</text>
                                    <text x="930" y="360">Analyst dashboard</text>
                                    <text x="930" y="380">Public dashboard (sanitized)</text>
                                </g>
                            </g>
                            <g stroke="#65c7e3" strokeWidth="2.5" fill="none" markerEnd="url(#arr)">
                                <path d="M255 170 H294" />
                                <path d="M490 170 H529" />
                                <path d="M755 170 H794" />
                                <path d="M930 235 V270 H145 V294" />
                                <path d="M255 365 H294" />
                                <path d="M490 365 H529" />
                                <path d="M755 365 H794" />
                            </g>
                            <g fontFamily="Arial, sans-serif" fill="#a9c6dc" fontSize="12">
                                <text x="35" y="480">Cross-cutting controls</text>
                                <text x="35" y="508">• Sensor isolation and egress controls</text>
                                <text x="335" y="508">• mTLS / authenticated publishers</text>
                                <text x="635" y="508">• Schema validation and dead-letter handling</text>
                                <text x="35" y="540">• Tenant / data access controls</text>
                                <text x="335" y="540">• Secret management and audit logging</text>
                                <text x="635" y="540">• TLP / sharing policy and analyst approval</text>
                                <text x="35" y="575" fill="#75cce3">Research principle: observed activity → normalized evidence → contextual intelligence → controlled dissemination</text>
                            </g>
                        </svg>
                    </div>
                    <p className="small">Architecture is illustrative. Confirm which components are deployed, in pilot, or planned before presenting this as an operational system.</p>
                    <div className="grid two">
                        <article className="card">
                            <h3>Data engineering</h3>
                            <p>Reliable event ingestion, schema normalization, enrichment, replay and analytics-ready storage.</p>
                        </article>
                        <article className="card">
                            <h3>Intelligence lifecycle</h3>
                            <div className="lifecycle-container">
                                <svg viewBox="0 0 1100 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Threat intelligence lifecycle">
                                    <defs>
                                        <marker id="ar2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                                            <path d="M0,0 L6,3 L0,6" fill="#1769aa" />
                                        </marker>
                                    </defs>
                                    <rect width="1100" height="300" rx="15" fill="#f4f8fb" />
                                    <g fontFamily="Arial, sans-serif" textAnchor="middle">
                                        <g fill="#fff" stroke="#9bbbd3" strokeWidth="2">
                                            <rect x="22" y="75" width="155" height="115" rx="12" />
                                            <rect x="207" y="75" width="155" height="115" rx="12" />
                                            <rect x="392" y="75" width="155" height="115" rx="12" />
                                            <rect x="577" y="75" width="155" height="115" rx="12" />
                                            <rect x="762" y="75" width="155" height="115" rx="12" />
                                            <rect x="947" y="75" width="130" height="115" rx="12" />
                                        </g>
                                        <g fill="#0d2b50" fontSize="17" fontWeight="bold">
                                            <text x="99" y="115">Observe</text>
                                            <text x="284" y="115">Normalize</text>
                                            <text x="469" y="115">Enrich</text>
                                            <text x="654" y="115">Correlate</text>
                                            <text x="839" y="115">Validate</text>
                                            <text x="1012" y="115">Share</text>
                                        </g>
                                        <g fill="#60778d" fontSize="12">
                                            <text x="99" y="143">Honeypot events</text>
                                            <text x="284" y="143">Schema / IOC</text>
                                            <text x="469" y="143">GeoIP / ASN / TI</text>
                                            <text x="654" y="143">Campaign context</text>
                                            <text x="839" y="143">Confidence / review</text>
                                            <text x="1012" y="143">MISP / TAXII</text>
                                        </g>
                                    </g>
                                    <g stroke="#1769aa" strokeWidth="3" fill="none" markerEnd="url(#ar2)">
                                        <path d="M177 132 H200" />
                                        <path d="M362 132 H385" />
                                        <path d="M547 132 H570" />
                                        <path d="M732 132 H755" />
                                        <path d="M917 132 H940" />
                                    </g>
                                    <text x="550" y="245" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="14" fill="#466078">
                                        Preserve provenance, timestamps, sensor context, handling restrictions and confidence throughout the lifecycle.
                                    </text>
                                </svg>
                            </div>
                        </article>
                    </div>
                </div>
            </section>

            {/* Research Evolution / Timeline */}
            <section className="section alt" id="timeline">
                <div className="wrap">
                    <div className="kicker">Research evolution</div>
                    <h2>A foundation for future research</h2>
                    <div className="timeline">
                        <div className="event">
                            <h3>2011–2017 · Foundations</h3>
                            <p>Honeynet research activity, community engagement and early cyber deception capability.</p>
                        </div>
                        <div className="event">
                            <h3>2018–2020 · Collaborative threat visibility</h3>
                            <p>Research collaboration and development of honeynet threat-sharing approaches.</p>
                        </div>
                        <div className="event">
                            <h3>2021–2022 · Intelligent threat sharing</h3>
                            <p>Platform development with analytics, enrichment and structured intelligence workflows.</p>
                        </div>
                        <div className="event">
                            <h3>2023–2024 · IPv6 threat research</h3>
                            <p>Expansion toward IPv6 and dual-stack threat visibility in Indonesian network environments.</p>
                        </div>
                        <div className="event">
                            <h3>2025–2028 · Proposed research roadmap</h3>
                            <p>Multi-protocol distributed honeynets, AI-assisted behavior analysis, campaign correlation and scalable intelligence sharing.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Flagship Research Initiatives */}
            <section className="section" id="projects">
                <div className="wrap">
                    <div className="kicker">Flagship research initiatives</div>
                    <h2>Research platforms and projects</h2>
                    <div className="grid two">
                        <article className="card">
                            <small>Platform research</small>
                            <h3>Intelligent Honeynet Threat Sharing Platform</h3>
                            <p>Intelligence enrichment, structured analysis and workflows designed to make honeynet observations more useful to defenders.</p>
                            <div className="taglist">
                                <span className="tag">Analytics</span>
                                <span className="tag">Threat intelligence</span>
                            </div>
                        </article>
                        <article className="card">
                            <small>Platform research</small>
                            <h3>Collaborative Honeynet Threat Sharing Platform</h3>
                            <p>Collaborative collection, organization and sharing of honeypot observations across participating organizations.</p>
                            <div className="taglist">
                                <span className="tag">Honeynet</span>
                                <span className="tag">Collaboration</span>
                            </div>
                        </article>
                        <article className="card">
                            <small>IPv6 research</small>
                            <h3>HoneyV6-ID</h3>
                            <p>IPv6 honeypot deployment and threat visibility, with a focus on Indonesian ISP and IXP environments and dual-stack analysis.</p>
                            <div className="taglist">
                                <span className="tag">IPv6</span>
                                <span className="tag">ISP / IXP</span>
                            </div>
                        </article>
                        <article className="card">
                            <small>Emerging research direction</small>
                            <h3>AI-Driven Threat Intelligence</h3>
                            <p>Proposed research into behavioral clustering, automated campaign correlation and intelligence generation from multi-protocol telemetry.</p>
                            <div className="taglist">
                                <span className="tag">AI / ML</span>
                                <span className="tag">Roadmap</span>
                            </div>
                        </article>
                    </div>
                    <div className="note">
                        Project descriptions are editorial drafts. Verify official titles, project periods, grant acknowledgements, partner roles, deliverables and completion status against primary project records.
                    </div>
                </div>
            </section>

            {/* Research Impact */}
            <section className="section alt" id="impact">
                <div className="wrap">
                    <div className="kicker">Research impact</div>
                    <h2>Measure what matters</h2>
                    <p className="lead">
                        We aim to demonstrate impact through transparent evidence: research outputs, validated intelligence, collaboration and practical contributions.
                    </p>
                    <div className="stats">
                        <div className="stat">
                            <strong>2011</strong>
                            <span>Research foundation year — verify milestone source</span>
                        </div>
                        <div className="stat">
                            <strong>IPv4 + IPv6</strong>
                            <span>Dual-stack research scope</span>
                        </div>
                        <div className="stat">
                            <strong>Research</strong>
                            <span>Projects, reports and publications</span>
                        </div>
                        <div className="stat">
                            <strong>Partnerships</strong>
                            <span>Academic, government and industry engagement</span>
                        </div>
                    </div>
                    <p className="small">
                        Replace qualitative placeholders with approved, dated metrics: active sensors, participating networks, observation volume, validated IOCs, publications, repositories and student projects. Include measurement definitions.
                    </p>
                </div>
            </section>

            {/* Research Ecosystem */}
            <section className="section" id="ecosystem">
                <div className="wrap">
                    <div className="kicker">Research ecosystem</div>
                    <h2>Collaboration across the cybersecurity community</h2>
                    <p className="lead">
                        The research program builds on collaboration with academic institutions, government bodies, network operators and cybersecurity communities.
                    </p>
                    <div className="grid">
                        <article className="card">
                            <h3>Government and public sector</h3>
                            <p>Threat research, technical knowledge exchange and cyber resilience initiatives.</p>
                        </article>
                        <article className="card">
                            <h3>ISPs, IXPs and industry</h3>
                            <p>Deployment pilots, network threat visibility and collaborative intelligence use cases.</p>
                        </article>
                        <article className="card">
                            <h3>Academic partners</h3>
                            <p>Joint research, publications, student projects and research exchange.</p>
                        </article>
                    </div>
                    <p className="small">
                        Insert approved partner names, logos, project roles and links only after partner and brand approval.
                    </p>
                </div>
            </section>

            {/* Call to Action */}
            <section className="section alt" id="collaborate">
                <div className="wrap">
                    <div className="cta">
                        <div>
                            <div className="eyebrow">Work with SecureTech SGU</div>
                            <h2>Turn research into stronger cyber resilience</h2>
                            <p>
                                We welcome collaboration with universities, ISPs, IXPs, government agencies, cybersecurity companies and researchers interested in cyber deception, IPv6 security, adversary behavior and threat intelligence.
                            </p>
                        </div>
                        <Link href="/collaborate" className="btn">
                            Start a conversation
                        </Link>
                    </div>
                    <p className="small">
                        Confirm the official contact email and add the relevant contact form or institutional contact route before launch.
                    </p>
                </div>
            </section>
        </div>
    );
}

