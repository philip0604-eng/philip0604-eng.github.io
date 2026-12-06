(() => {
  "use strict";
  const menu = document.getElementById('menu-toggle');
  const nav = document.getElementById('primary-nav');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menu.setAttribute('aria-expanded', 'false');
    }));
  }
  const grid = document.getElementById('paper-grid');
  if (!grid) return;
  const search = document.getElementById('paper-search');
  const filters = Array.from(document.querySelectorAll('[data-filter]'));
  const sort = document.getElementById('sort-select');
  const empty = document.getElementById('empty-results');
  const counter = document.getElementById('result-count');
  const cards = Array.from(grid.querySelectorAll('.paper-card'));
  const totalWorks = cards.length;
  const routeBanner = document.getElementById('curated-route');
  const routeClear = document.getElementById('curated-route-clear');
  const normalize = (s) => (s || '').toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
  const getSlug = (card) => card.querySelector('h3 a').getAttribute('href').split('/').pop().replace(/\.html$/, '');
  const slugToCard = new Map(cards.map(card => [getSlug(card), card]));
  const ROUTES = {
  "monetary-inflation": {
    "label": "Monetary Design & Inflation",
    "title": "How can monetary design affect inflation?",
    "intro": "Read theoretical arguments about fungibility and inflation alongside models of supply, household behavior and settlement. The key test is whether a proposed monetary instrument creates additional real capacity after all costs are counted.",
    "papers": [
      [
        "monetary-design-and-inflation",
        "START HERE",
        "An inflation-focused framework linking purpose-bound purchasing rights to capacity, prices and the fiscal settlement of claims."
      ],
      [
        "fungibility-not-quantity",
        "THE CENTRAL HYPOTHESIS",
        "Examines whether the fungibility of purchasing power changes monetary transmission beyond changes in the quantity of money."
      ],
      [
        "designing-money",
        "MONETARY ARCHITECTURE",
        "Introduces purpose-bounded money as an institutional alternative and motivates the mechanisms tested in narrower studies."
      ],
      [
        "an-analysis-of-demand-and-supply-under-purpose-bound-money",
        "MARKET EQUILIBRIUM",
        "Traces how restricted purchasing rights change household demand, firms’ supply decisions, prices and welfare."
      ],
      [
        "purpose-bound-transfers-idle-capacity-and-inflation",
        "SPARE-CAPACITY TEST",
        "Distinguishes genuine extra service provision from pure demand shifts and pass-through of public settlement costs."
      ],
      [
        "beyond-universal-basic-income-can-purpose-bound-transfers-deliver-more-welfare-with-less-inflation",
        "TRANSFER COMPARISON",
        "Compares purpose-bound benefits with unrestricted basic income, with particular attention to inflation and welfare trade-offs."
      ],
      [
        "optimal-price-stabilization-with-purpose-bound-money",
        "DYNAMIC PRICE POLICY",
        "Develops state-contingent price-stabilization rules and their interaction with supply and conversion constraints."
      ],
      [
        "liquidity-segmentation-and-welfare-resilience",
        "SHOCK TRANSMISSION",
        "Tests whether differentiated liquidity can preserve essential provision as demand and supply conditions change."
      ],
      [
        "a-dynamic-general-equilibrium-theory-of-purpose-bound-money",
        "GENERAL EQUILIBRIUM",
        "Extends the monetary question to endogenous labor, health, firm entry, investment, sectoral capacity and public finance."
      ],
      [
        "programmable-liquidity-and-recursive-welfare-stabilization",
        "RECURSIVE COORDINATION",
        "Explores segmented liquidity, dynamic welfare persistence and stability under recursively adjusting institutional rules."
      ],
      [
        "designing-an-ai-enabled-global-central-bank",
        "ISSUER DESIGN",
        "Asks how an AI-assisted supranational monetary institution could verify capacity and govern restricted issuance."
      ],
      [
        "market-design-for-a-federated-purpose-bound-monetary-system",
        "NETWORK INSTITUTIONS",
        "Investigates participation, competition and coordination in a federated purpose-bound payment system."
      ],
      [
        "participation-competition-and-commitment-in-purpose-bound-finance",
        "COMMITMENT CREDIBILITY",
        "Examines incentives for providers and institutions to participate in a purpose-bound finance network."
      ],
      [
        "scaling-solidarity",
        "NETWORK AND BACKING",
        "Connects purpose-bound money to welfare-service networks, provider capacity, fiscal backing and indirect price spillovers."
      ],
      [
        "empirical-foundations-of-a-purpose-bound-economy",
        "EVIDENCE AND METHODS",
        "Evaluates the empirical analogues and identification requirements for institutional monetary proposals."
      ],
      [
        "life-beyond-monetary-scarcity",
        "WELFARE EXTENSION",
        "Explores the broader societal implications of purpose-restricted purchasing power and the limits of nominal abundance."
      ],
      [
        "supply-before-spending",
        "CAPACITY FIRST",
        "Studies credible future demand and capacity verification before restricted purchasing rights become spendable."
      ],
      [
        "beyond-interest-rates",
        "BEYOND THE POLICY RATE",
        "Asks when purpose-bound payments add stabilization value beyond conventional monetary, fiscal and prudential tools."
      ]
    ]
  },
  "persistent-inequality": {
    "label": "Persistent Inequality",
    "title": "What keeps inequality persistent?",
    "intro": "Trace how inequality may reproduce itself across wealth, housing, health and education. Then compare capital endowments, labor institutions, transport access and welfare pricing as distinct, testable interventions.",
    "papers": [
      [
        "breaking-the-cycle-of-inequality",
        "START HERE",
        "Identifies feedback links between finance, housing, health and education that allow disadvantages to reproduce over time."
      ],
      [
        "mechanisms-of-inequality",
        "STRUCTURAL FRAMEWORK",
        "Models cumulative advantage and explores architectural constraints on the cross-domain propagation of inequality."
      ],
      [
        "optimal-inequality",
        "DISTRIBUTIONAL LIMITS",
        "Distinguishes mathematical inequality bounds from incentive-compatible and socially optimal distributions."
      ],
      [
        "from-redistribution-to-design",
        "STARTING CAPITAL",
        "Explores Capital at Birth as an ex-ante intervention in wealth ownership and future economic participation."
      ],
      [
        "from-coercion-to-design",
        "LABOR AND SUBSISTENCE",
        "Analyzes how subsistence constraints shape reservation wages, labor participation and transition costs."
      ],
      [
        "rethinking-microfinance",
        "LOCAL MARKETS",
        "Compares the welfare gains from nearby microenterprise entry with the costs of financing and market displacement."
      ],
      [
        "the-economics-of-aesthetic-experience",
        "ACCESS BEYOND NECESSITY",
        "Examines how prices, geography and capacity distribute opportunities for cultural and aesthetic experience."
      ],
      [
        "invisible-welfare",
        "DIGNITY AND TAKE-UP",
        "Examines whether privacy-preserving delivery can reduce stigma, disclosure burden and non-take-up of social protection."
      ],
      [
        "redesigning-welfare-through-markets",
        "PRIVATE-DISCOUNT WELFARE",
        "Studies voluntary income-targeted discounts, public matching incentives and private price discovery as inequality-reducing tools."
      ]
    ]
  },
  "institutional-access": {
    "label": "Institutions & Access",
    "title": "How do institutions expand access?",
    "intro": "Move from nominal entitlements to usable opportunities: services, food, housing, education, mobility, culture and scientific resources. Compare institutions against feasible local alternatives and full operating costs.",
    "papers": [
      [
        "access-over-output",
        "START HERE",
        "Distinguishes existing productive output from the institutions and purchasing power needed to make goods accessible."
      ],
      [
        "embassies-of-welfare",
        "CROSS-BORDER SERVICES",
        "Proposes transnational public-service outposts and examines how public welfare delivery could cross jurisdictions."
      ],
      [
        "ending-hunger-through-market-design",
        "FOOD AND NUTRITION",
        "Treats dependable meal access as a deliverable right supported by contracted food-service capacity."
      ],
      [
        "designing-dignity",
        "RESIDENTIAL QUALITY",
        "Develops affordable high-quality living through reusable architectural design, shared amenities and portability."
      ],
      [
        "globalizing-access-to-homeownership",
        "COLLATERAL ACCESS",
        "Explores guarantees that assist creditworthy households lacking the accumulated collateral needed to buy a home."
      ],
      [
        "rail-networks-inequality-and-economic-development",
        "PUBLIC MOBILITY",
        "Investigates access to existing employment and services without requiring costly private mobility assets."
      ],
      [
        "democratizing-international-travel",
        "AFFORDABLE AIR TRAVEL",
        "Studies voluntary charter contracting and demand pooling to widen international travel at acceptable carrier economics."
      ],
      [
        "public-spaces-as-catalysts-for-economic-development",
        "CIVIC INFRASTRUCTURE",
        "Evaluates early provision of accessible public spaces as an input into urban welfare and development."
      ],
      [
        "architectures-of-flourishing",
        "CULTURAL EXPERIENCE ACCESS",
        "Proposes accessible cultural and educational campuses combining performances, libraries, gardens and lifelong learning."
      ],
      [
        "towards-a-global-public-library-network",
        "KNOWLEDGE ACCESS",
        "Examines a federated library network to reduce the practical costs of learning and information access."
      ],
      [
        "globalizing-public-education",
        "TRANSNATIONAL PUBLIC SCHOOLS",
        "Proposes overseas tuition-free public schools using host-access safeguards, curricular standards and recognized credentials."
      ],
      [
        "higher-education-as-public-infrastructure",
        "PUBLIC UNIVERSITY ACCESS",
        "Develops a distributed public-university network together with credential portability and employer-side hiring access."
      ],
      [
        "from-credentials-to-competence",
        "PROFESSIONAL LEARNING",
        "Tests modular university instruction, independent assessment and employer recognition beyond selective degree admission."
      ],
      [
        "globalizing-scientific-opportunity",
        "RESEARCH OPPORTUNITY",
        "Proposes university consortia and locally anchored research institutions to broaden scientific and industrial capability."
      ],
      [
        "land-power-and-access",
        "ENERGY AND IMPORT ACCESS",
        "Connects renewable-energy and compute exports to foreign-exchange earnings and household access to traded goods."
      ],
      [
        "monetary-autonomy-for-global-cities",
        "URBAN SERVICE ACCESS",
        "Explores state-contingent access to idle city services under fixed nominal payments and safeguarded procurement."
      ],
      [
        "purpose-bound-finance-for-global-crises",
        "EMERGENCY DELIVERY",
        "Examines cross-border purchasing rights, verifiable real service capacity and treaty-limited crisis interventions."
      ],
      [
        "financing-universal-basic-income-through-global-sovereign-debt-markets",
        "UNIVERSAL INCOME FINANCE",
        "Investigates a sovereign-funding partnership that could support household payments through independently funded and enforceable revenue streams."
      ],
      [
        "aesthetic-capital",
        "NEW IN THE ARCHIVE",
        "Studies a locally authored architectural platform as accessible, durable urban infrastructure."
      ],
      [
        "beyond-buildings",
        "NEW IN THE ARCHIVE",
        "Shows how distributed outdoor spaces, evening lighting, and safe access may increase usable public opportunity."
      ],
      [
        "globalizing-agricultural-entrepreneurship",
        "NEW IN THE ARCHIVE",
        "Connects agricultural knowledge diffusion, lawful land access, local employment, and food-market participation."
      ],
      [
        "mobilizing-global-capital",
        "NEW IN THE ARCHIVE",
        "Proposes cross-border access to regulated investment claims while retaining domestic property and regulatory authority."
      ],
      [
        "organizing-healthcare-ecosystems-for-developing-economies",
        "NEW IN THE ARCHIVE",
        "Models primary-care nodes and referral hubs as a coordinated system for expanding effective health-care access."
      ],
      [
        "retail-infrastructure-purchasing-power-and-inclusive-economic-development",
        "NEW IN THE ARCHIVE",
        "Links shared retail and delivery infrastructure to affordable consumption and market participation."
      ]
    ]
  },
  "financial-resilience": {
    "label": "Financial Resilience",
    "title": "What makes finance resilient?",
    "intro": "Begin with collateral and cash-flow amplification. Compare conditional market-reopening proposals with credit-information continuity, global liquidity, debt management, resource agreements and funded pension risk sharing. A reference price is never a guarantee of executable restoration.",
    "papers": [
      [
        "a-new-architecture-for-financial-stability",
        "START HERE",
        "Develops countercyclical collateral guarantees and cash-flow insurance to limit forced sales and viable-firm failure."
      ],
      [
        "beyond-circuit-breakers",
        "SYSTEMIC RESTORATION",
        "Introduces checkpoint-triggered market restoration, while showing that a reference price is not an executable transaction price."
      ],
      [
        "microfoundations-of-systemic-market-restoration",
        "ORDER-LEVEL FEASIBILITY",
        "Models heterogenous traders, liquidity limits, collateral calls and call auctions; its simulation does not guarantee restoration."
      ],
      [
        "systemic-market-restoration-in-interconnected-financial-markets",
        "CROSS-MARKET CONTAGION",
        "Extends restoration to collateral networks, ETFs, futures and bank credit, distinguishing liquidity recycling from new money."
      ],
      [
        "from-fragility-to-design",
        "BANK-RUN INCENTIVES",
        "Analyzes withdrawal coordination and the proposed replacement of demandable claims with purpose-contingent liquidity."
      ],
      [
        "the-global-credit-archive",
        "INFORMATION CONTINUITY",
        "Separates transferable credit information from a failed intermediary so that other lenders can assess borrowers."
      ],
      [
        "from-triffin-to-a-global-reserve-currency",
        "INTERNATIONAL LIQUIDITY",
        "Examines jointly backed reserve instruments, settlement reliability, liquidity support and sovereign commitments."
      ],
      [
        "the-unification-of-public-finance",
        "GLOBAL FISCAL RISK SHARING",
        "Investigates a common fiscal architecture for cross-border public obligations, risk sharing and crisis resilience."
      ],
      [
        "establishing-a-global-pension-system",
        "LONG-HORIZON SOCIAL INSURANCE",
        "Studies internationally pooled retirement assets, progressive contributions and a purchasing-power-adjusted old-age floor."
      ],
      [
        "productivity-linked-purpose-bound-money-and-sovereign-debt-sustainability",
        "ORDINARY DEBT RELIEF",
        "Tests whether verified fiscal substitution can retire sovereign debt without concealing new obligations."
      ],
      [
        "global-sovereign-debt-resets-and-fiscal-resilience",
        "EXCEPTIONAL DEBT STRESS",
        "Studies international creditor redemption, public balance sheets and inflation-constrained fiscal recovery."
      ],
      [
        "rebalancing-global-resource-markets",
        "RESOURCE SUPPLY SECURITY",
        "Designs a unified bargaining institution with commodity-specific importer/exporter coalitions and stability safeguards."
      ],
      [
        "mechanism-design-for-countering-stagflation",
        "COST-SHOCK RESILIENCE",
        "Explores input allocation under commodity scarcity as a way to limit simultaneous price increases and output loss."
      ],
      [
        "countercyclical-credit-creation",
        "NEW IN THE ARCHIVE",
        "Develops a banking game in which additional credit can be accompanied by verifiable systemic-risk mitigation."
      ],
      [
        "precision-monetary-policy",
        "NEW IN THE ARCHIVE",
        "Explores sector-specific financing incentives, strategic intermediaries, and conditions for financial stabilization."
      ],
      [
        "unity-in-diversity",
        "NEW IN THE ARCHIVE",
        "Assesses European resilience through national monetary autonomy, shared fiscal insurance and transition risk."
      ]
    ]
  },
  "innovation-guarantees": {
    "label": "Market Guarantees & Innovation",
    "title": "Can market guarantees accelerate innovation?",
    "intro": "Start with credible future purchasing commitments for climate technologies and AI services. Compare shared computing and industrial networks, then turn to broader questions of innovation finance, platform power, institutional coordination and human welfare.",
    "papers": [
      [
        "transforming-climate-agreements",
        "START HERE",
        "Proposes treaty-backed advance purchasing markets, performance standards and scale-sensitive rewards for environmental inventions."
      ],
      [
        "programmable-demand-and-innovation-investment",
        "AI ADOPTION GUARANTEES",
        "Examines whether enforceable minimum demand can overcome irreversible investment risk in AI-enabled services."
      ],
      [
        "market-design-for-shared-ai-infrastructure",
        "COMMON INFRASTRUCTURE",
        "Studies voluntary pooling of computing capacity, investment incentives, efficient dispatch and competition safeguards."
      ],
      [
        "reorganizing-the-national-economy",
        "INDUSTRIAL COORDINATION",
        "Proposes federated research assets, labor matching and shared innovation facilities while preserving firm competition."
      ],
      [
        "the-computational-organization-of-innovation",
        "INNOVATION CAPITAL",
        "Examines platform concentration, purpose-bound innovation capital and recursive investment governance at AI scale."
      ],
      [
        "recursive-coordination-capitalism",
        "PROGRAMMABLE COORDINATION",
        "Extends demand commitments into recursive innovation, adoption and institutional adjustment in AI-scale economies."
      ],
      [
        "redesigning-shareholder-capitalism",
        "SOCIAL VALUE ALLOCATION",
        "Studies how external social returns and audited information might reshape investment within shareholder markets."
      ],
      [
        "the-informational-transformation-of-capitalism",
        "CAPITAL-MARKET INFORMATION",
        "Examines the transition from price-only signals toward informational coordination and purpose-oriented capital allocation."
      ],
      [
        "reprogramming-capitalism",
        "BROADER MONETARY DESIGN",
        "Connects purpose-bound monetary architecture and computational governance to economic coordination and innovation."
      ],
      [
        "reframing-global-fiscal-architecture",
        "FOUNDATIONAL ARCHITECTURE",
        "Situates purpose-oriented money, capital endowments and welfare institutions within a broader global fiscal proposal."
      ],
      [
        "protocol-humanism",
        "BOOK-LENGTH SYNTHESIS",
        "Synthesizes the broader institutional vision, human guarantees and the governance of innovation in an AI-intensive economy."
      ]
    ]
  },
  "collective-choice": {
    "label": "Democracy & Collective Choice",
    "title": "How should collective choices be made?",
    "intro": "Examine democratic choice when citizens disagree and actors behave strategically. The paper accepts Arrow’s impossibility theorem while testing how consultation, agenda rules, lobbying and representative accountability might work together.",
    "papers": [
      [
        "the-economics-of-preference-diversity",
        "DIRECT MATCH",
        "Distinguishes linear rankings and directed circular orders; models strategic participation, lobbying and accountable policy consultation."
      ],
      [
        "taxation-by-participation",
        "NEW IN THE ARCHIVE",
        "Treats tax compliance as a collective-choice problem shaped by limited budget participation and social incentives."
      ]
    ]
  },
  "monetary-architecture": {
    "label": "Monetary Architecture",
    "title": "How does monetary architecture change economic outcomes?",
    "intro": "This research field currently contains 30 manuscripts, including both established archive papers and the latest thematic sequences. Select a title to read its abstract or original PDF.",
    "papers": [
      [
        "a-dynamic-general-equilibrium-theory-of-purpose-bound-money",
        "SELECTED MANUSCRIPT",
        "This paper develops a dynamic general-equilibrium research program for purpose-bound money (PoC), an enforceable and restricted purchasing…"
      ],
      [
        "an-analysis-of-demand-and-supply-under-purpose-bound-money",
        "SELECTED MANUSCRIPT",
        "This paper develops a demand-and-supply framework for purpose-bound money, defined as a capped purchasing entitlement tied to eligible…"
      ],
      [
        "beyond-interest-rates",
        "SELECTED MANUSCRIPT",
        "Macroeconomic policy confronts a problem of assignment: an instrument that influences several outcomes at once cannot generally deliver…"
      ],
      [
        "designing-money",
        "SELECTED MANUSCRIPT",
        "This paper develops a new monetary framework in which allocation is embedded directly into the structure of money. In standard macroeconomic…"
      ],
      [
        "designing-an-ai-enabled-global-central-bank",
        "SELECTED MANUSCRIPT",
        "This paper develops a theory of a Global Central Bank (GCB) that coordinates purpose-bound service finance through common international…"
      ],
      [
        "empirical-foundations-of-a-purpose-bound-economy",
        "SELECTED MANUSCRIPT",
        "This paper develops a disciplined empirical foundation for a broader research program in purposebound finance, universal meal rights,…"
      ],
      [
        "fungibility-not-quantity",
        "SELECTED MANUSCRIPT",
        "Does monetary expansion necessarily generate inflation? Standard monetary theory—ranging from the Quantity Theory to modern DSGE…"
      ],
      [
        "liquidity-segmentation-and-welfare-resilience",
        "SELECTED MANUSCRIPT",
        "This paper studies whether contingent restrictions on the use and conversion of public transfer claims can improve insurance against…"
      ],
      [
        "market-design-for-a-federated-purpose-bound-monetary-system",
        "SELECTED MANUSCRIPT",
        "This paper studies the implementation of a federated system of purpose oriented currencies in which a limited mandate Global Central Bank,…"
      ],
      [
        "monetary-design-and-inflation",
        "SELECTED MANUSCRIPT",
        "The price consequences of monetary expansion depend on the expenditure opportunities created by issuance and the capacity of the economy to meet…"
      ],
      [
        "optimal-price-stabilization-with-purpose-bound-money",
        "SELECTED MANUSCRIPT",
        "This paper investigates whether a restricted purchasing claim, combined with credible prospective demand commitments and a transparent, bounded…"
      ],
      [
        "participation-competition-and-commitment-in-purpose-bound-finance",
        "SELECTED MANUSCRIPT",
        "This paper develops a game-theoretic theory of purpose-bound finance in which sovereign governments, a proposed Global Central Bank (GCB),…"
      ],
      [
        "programmable-liquidity-and-recursive-welfare-stabilization",
        "SELECTED MANUSCRIPT",
        "This paper develops a theoretical framework for purpose-bound monetary systems in which liquidity is no longer treated as fully fungible, but…"
      ],
      [
        "purpose-bound-transfers-idle-capacity-and-inflation",
        "SELECTED MANUSCRIPT",
        "This paper examines whether restricting public transfers to specified essential services can expand effective access without imposing an…"
      ],
      [
        "protocol-humanism",
        "SELECTED MANUSCRIPT",
        "This book examines how foundational human guarantees might be embedded in the protocols of economic coordination. Its institutional vision…"
      ],
      [
        "recursive-coordination-capitalism",
        "SELECTED MANUSCRIPT",
        "This paper develops a theoretical framework for understanding purpose-bound money (PBM) as a programmable coordination architecture for AI-scale…"
      ],
      [
        "redesigning-shareholder-capitalism",
        "SELECTED MANUSCRIPT",
        "The paper develops a conditional theory of purpose-oriented capital allocation within a shareholder-based market economy. Conventional markets…"
      ],
      [
        "reframing-global-fiscal-architecture",
        "SELECTED MANUSCRIPT",
        "This paper proposes a comprehensive redesign of global public finance through the construction of a programmable and supranational fiscal…"
      ],
      [
        "reprogramming-capitalism",
        "SELECTED MANUSCRIPT",
        "This study develops a theoretical framework for layered monetary systems operating through Purpose-Bound Currency (PoC) architectures. It argues…"
      ],
      [
        "supply-before-spending",
        "SELECTED MANUSCRIPT",
        "This paper develops a theory of supply-first demand commitments: an institutional arrangement in which future purchasing power is credibly…"
      ],
      [
        "monetary-architecture-and-labor-allocation",
        "SELECTED MANUSCRIPT",
        "Tracks how sector-specific purchasing power changes occupations, wage incidence, skill formation and worker mobility."
      ],
      [
        "monetary-design-and-market-competition",
        "SELECTED MANUSCRIPT",
        "Explains merchant acceptance, firm entry, market power, product quality and access under restricted payment systems."
      ],
      [
        "optimal-monetary-issuance",
        "SELECTED MANUSCRIPT",
        "Derives issuance principles from real capacity, network bottlenecks, uncertainty and public obligations."
      ],
      [
        "the-behavioral-economics-of-money",
        "SELECTED MANUSCRIPT",
        "Examines mental accounts, attention, commitment and household control over restricted claims."
      ],
      [
        "the-transition-to-a-programmable-monetary-economy",
        "SELECTED MANUSCRIPT",
        "Studies adoption incentives, compatibility, verification and risk during monetary-system transitions."
      ],
      [
        "monetary-policy-and-the-allocation-of-capital",
        "SELECTED MANUSCRIPT",
        "Distinguishes productive investment from the valuation and transfer of existing assets."
      ],
      [
        "monetary-policy-beyond-banking",
        "SELECTED MANUSCRIPT",
        "Studies credit substitution, shadow banking and monetary transmission across financial intermediaries."
      ],
      [
        "the-distributional-architecture-of-monetary-policy",
        "SELECTED MANUSCRIPT",
        "Traces heterogeneous household balance-sheet exposures and distributional effects of policy."
      ],
      [
        "the-informational-foundations-of-monetary-policy",
        "SELECTED MANUSCRIPT",
        "Analyzes when more precise data and signals are worth the cost of gathering and using them."
      ],
      [
        "the-temporal-architecture-of-monetary-policy",
        "SELECTED MANUSCRIPT",
        "Examines delayed effects arising from contractual maturities, repricing and refinancing."
      ]
    ]
  },
  "global-development": {
    "label": "Global Development",
    "title": "What expands opportunity in developing economies?",
    "intro": "This research field currently contains 20 manuscripts, including both established archive papers and the latest thematic sequences. Select a title to read its abstract or original PDF.",
    "papers": [
      [
        "access-over-output",
        "SELECTED MANUSCRIPT",
        "This paper proposes a fundamental reorientation of development economics: in the contemporary global economy, the binding constraint on welfare…"
      ],
      [
        "aesthetic-capital",
        "SELECTED MANUSCRIPT",
        "This paper proposes a development framework in which the shared architectural qualities of a city constitute a durable and collectively…"
      ],
      [
        "architectures-of-flourishing",
        "SELECTED MANUSCRIPT",
        "This paper develops a welfare-economic framework for a global network of publicly accessible cultural and educational campuses, combining…"
      ],
      [
        "beyond-buildings",
        "SELECTED MANUSCRIPT",
        "This paper develops a public-economics framework for expanding access to recreation, civic interaction, and community life through distributed…"
      ],
      [
        "ending-hunger-through-market-design",
        "SELECTED MANUSCRIPT",
        "Hunger persists despite unprecedented levels of global food production. In many modern economies, food insecurity is increasingly a problem of…"
      ],
      [
        "embassies-of-welfare",
        "SELECTED MANUSCRIPT",
        "This paper develops a comprehensive theoretical and institutional framework for what we term Embassies of Welfare (EoWs)—semi-sovereign,…"
      ],
      [
        "globalizing-scientific-opportunity",
        "SELECTED MANUSCRIPT",
        "The international distribution of scientific capability is neither a neutral consequence of comparative advantage nor an immutable constraint on…"
      ],
      [
        "globalizing-agricultural-entrepreneurship",
        "SELECTED MANUSCRIPT",
        "This paper develops an institutional and economic framework for transferring agricultural entrepreneurship across borders as a mechanism of…"
      ],
      [
        "globalizing-public-education",
        "SELECTED MANUSCRIPT",
        "The international distribution of educational opportunity is governed not only by household income and national school budgets but also by the…"
      ],
      [
        "land-power-and-access",
        "SELECTED MANUSCRIPT",
        "This paper develops and quantitatively disciplines a development strategy in which African countries monetize land-intensive renewable…"
      ],
      [
        "mobilizing-global-capital",
        "SELECTED MANUSCRIPT",
        "The international distribution of investable wealth is poorly aligned with the international distribution of opportunities for productive…"
      ],
      [
        "organizing-healthcare-ecosystems-for-developing-economies",
        "SELECTED MANUSCRIPT",
        "This paper develops an institutional and economic framework for organizing health-care ecosystems in developing economies, with particular…"
      ],
      [
        "public-spaces-as-catalysts-for-economic-development",
        "SELECTED MANUSCRIPT",
        "Can a high-quality public realm be an input into economic development rather than merely a consequence of it? This paper develops a framework…"
      ],
      [
        "rail-networks-inequality-and-economic-development",
        "SELECTED MANUSCRIPT",
        "This paper examines whether publicly accessible railway networks can weaken the dependence of economic opportunity on private wealth. The…"
      ],
      [
        "retail-infrastructure-purchasing-power-and-inclusive-economic-development",
        "SELECTED MANUSCRIPT",
        "This paper proposes an integrated development architecture in which modern retail, open digital marketplaces, all-weather roads, shared…"
      ],
      [
        "rethinking-microfinance",
        "SELECTED MANUSCRIPT",
        "The economic case for microenterprise development is commonly judged by producer earnings, enterprise survival, productivity, and the extent to…"
      ],
      [
        "financing-universal-basic-income-through-global-sovereign-debt-markets",
        "SELECTED MANUSCRIPT",
        "Can developing economies turn the demand for reserve-currency sovereign debt into a new and durable source of unconditional household income?…"
      ],
      [
        "purpose-bound-finance-for-global-crises",
        "SELECTED MANUSCRIPT",
        "This paper develops a theory of purpose-bound finance for risks that cross borders, propagate through production networks, and overwhelm…"
      ],
      [
        "towards-a-global-public-library-network",
        "SELECTED MANUSCRIPT",
        "This paper develops a framework for a Global Public Library Network (GPLN) designed to reduce barriers to knowledge acquisition and support…"
      ],
      [
        "housing-as-a-lifetime-entitlement",
        "NEW IN THE ARCHIVE",
        "A development-finance model of publicly owned housing that grants secure rent-free occupancy for life while testing long-run fiscal sustainability."
      ]
    ]
  },
  "inequality": {
    "label": "Inequality",
    "title": "How can structural inequality be reduced?",
    "intro": "This research field currently contains 16 manuscripts, including both established archive papers and the latest thematic sequences. Select a title to read its abstract or original PDF.",
    "papers": [
      [
        "beyond-universal-basic-income-can-purpose-bound-transfers-deliver-more-welfare-with-less-inflation",
        "SELECTED MANUSCRIPT",
        "Universal basic income (UBI) and purpose-bound money (PoC) are often compared as alternative instruments for redistributing purchasing power.…"
      ],
      [
        "breaking-the-cycle-of-inequality",
        "SELECTED MANUSCRIPT",
        "This paper develops a theory of inequality as a dynamic system of mutually reinforcing economic disadvantages rather than as a scalar…"
      ],
      [
        "democratizing-international-travel",
        "SELECTED MANUSCRIPT",
        "This paper develops a voluntary procurement architecture for expanding international air travel through the aggregation of dispersed household…"
      ],
      [
        "designing-dignity",
        "SELECTED MANUSCRIPT",
        "This paper develops a theory and institutional proposal for affordable, high-quality residential living through an international design and…"
      ],
      [
        "establishing-a-global-pension-system",
        "SELECTED MANUSCRIPT",
        "This paper develops an institutional framework for establishing a global pension system that pools retirement finance across countries, assesses…"
      ],
      [
        "from-coercion-to-design",
        "SELECTED MANUSCRIPT",
        "This paper reexamines labor supply and welfare through the lens of subsistence constraints and develops a theory of economic transitions when…"
      ],
      [
        "from-credentials-to-competence",
        "SELECTED MANUSCRIPT",
        "Professional employment is often allocated through educational pipelines in which access to advanced instruction, assessment, social networks,…"
      ],
      [
        "from-redistribution-to-design",
        "SELECTED MANUSCRIPT",
        "This paper proposes a structural alternative to redistribution by redefining the initial conditions of economic participation. In standard…"
      ],
      [
        "globalizing-access-to-homeownership",
        "SELECTED MANUSCRIPT",
        "This paper develops an international institutional architecture for expanding access to owner-occupied housing through contingent collateral…"
      ],
      [
        "higher-education-as-public-infrastructure",
        "SELECTED MANUSCRIPT",
        "This study develops a framework for treating higher education as distributed public infrastructure rather than primarily as a mechanism for…"
      ],
      [
        "invisible-welfare",
        "SELECTED MANUSCRIPT",
        "Welfare institutions often require people to reveal their poverty in order to obtain relief from it. This paper develops a privacy-preserving,…"
      ],
      [
        "mechanisms-of-inequality",
        "SELECTED MANUSCRIPT",
        "Economic inequality has proven stubbornly resistant to institutional remedies. This paper argues that its persistence reflects not institutional…"
      ],
      [
        "optimal-inequality",
        "SELECTED MANUSCRIPT",
        "This paper develops a framework for evaluating inequality as a design constraint on economic allocation rather than as a single observed…"
      ],
      [
        "redesigning-welfare-through-markets",
        "SELECTED MANUSCRIPT",
        "This paper develops a market-mediated architecture for redistributive pricing in which firms voluntarily offer eligibility-conditioned discounts…"
      ],
      [
        "the-economics-of-automatic-welfare",
        "NEW IN THE ARCHIVE",
        "Proposes universal identity-linked payment access with automatic, income-sensitive benefits and protections against stigma and exclusion."
      ],
      [
        "unequal-wealth-equal-humanity",
        "NEW IN THE ARCHIVE",
        "Distinguishes legitimate paid cooperation from the sale of inalienable rights, combining a universal social floor with market incentives."
      ]
    ]
  },
  "fiscal-financial-stability": {
    "label": "Fiscal & Financial Stability",
    "title": "What strengthens fiscal and financial resilience?",
    "intro": "This research field currently contains 25 manuscripts, including both established archive papers and the latest thematic sequences. Select a title to read its abstract or original PDF.",
    "papers": [
      [
        "a-new-architecture-for-financial-stability",
        "SELECTED MANUSCRIPT",
        "Financial crises are often amplified by the interaction of deteriorating collateral values, impaired operating cash flows, creditor withdrawals,…"
      ],
      [
        "beyond-circuit-breakers",
        "SELECTED MANUSCRIPT",
        "This paper develops a theory of systemic market restoration (SMR), an asymmetric market-design mechanism intended to mitigate severe,…"
      ],
      [
        "countercyclical-credit-creation",
        "SELECTED MANUSCRIPT",
        "Credit expansion and financial instability are often treated as opposing forces during booms. This paper examines conditions under which a…"
      ],
      [
        "from-fragility-to-design",
        "SELECTED MANUSCRIPT",
        "This paper proposes a purpose-oriented monetary architecture that eliminates financial fragility at its structural source. In standard…"
      ],
      [
        "from-triffin-to-a-global-reserve-currency",
        "SELECTED MANUSCRIPT",
        "International reserve demand is global, while the institutions supporting reserve assets remain predominantly national. This paper develops a…"
      ],
      [
        "global-sovereign-debt-resets-and-fiscal-resilience",
        "SELECTED MANUSCRIPT",
        "This paper evaluates a treaty-based, exceptional international sovereign debt reset in which eligible creditor claims are redeemed in their…"
      ],
      [
        "microfoundations-of-systemic-market-restoration",
        "SELECTED MANUSCRIPT",
        "This paper develops a microeconomic foundation for systemic market restoration (SMR), a proposal for a preannounced, asymmetric reopening…"
      ],
      [
        "precision-monetary-policy",
        "SELECTED MANUSCRIPT",
        "This paper develops an architecture for precision monetary policy in which a common nominal policy rate is supplemented by a limited vector of…"
      ],
      [
        "productivity-linked-purpose-bound-money-and-sovereign-debt-sustainability",
        "SELECTED MANUSCRIPT",
        "This paper examines whether productivity- and capacity-conditioned purpose-bound monetary claims (PoC) can displace verifiable portions of…"
      ],
      [
        "rebalancing-global-resource-markets",
        "SELECTED MANUSCRIPT",
        "This paper develops an institutional framework for collective negotiation in international resource markets. Rather than organizing states…"
      ],
      [
        "systemic-market-restoration-in-interconnected-financial-markets",
        "SELECTED MANUSCRIPT",
        "This study develops a network theory of systemic market restoration (SMR), a preannounced asymmetric reopening procedure for extraordinary…"
      ],
      [
        "the-global-credit-archive",
        "SELECTED MANUSCRIPT",
        "The institutional architecture of modern credit markets makes a distinction between the failure of a financial intermediary and the preservation…"
      ],
      [
        "the-unification-of-public-finance",
        "SELECTED MANUSCRIPT",
        "This paper develops an institutional and economic theory of the unification of public finance in a world characterized by integrated production,…"
      ],
      [
        "unity-in-diversity",
        "SELECTED MANUSCRIPT",
        "This paper develops a counterfactual institutional architecture for Europe in which monetary autonomy is restored at the national level while…"
      ],
      [
        "mechanism-design-for-countering-stagflation",
        "SELECTED MANUSCRIPT",
        "This paper reinterprets stagflation as a problem of inefficient allocation under input scarcity rather than a conventional aggregate…"
      ],
      [
        "inflation-and-the-dynamics-of-real-purchasing-power",
        "SELECTED MANUSCRIPT",
        "Evaluates inflation alongside real wages, output capacity and heterogeneous household consumption."
      ],
      [
        "the-architecture-of-sovereign-fiscal-resilience",
        "SELECTED MANUSCRIPT",
        "Designs sovereign stabilization buffers, withdrawal rules and contingent public financing rights."
      ],
      [
        "the-international-allocation-of-monetary-issuance-rights",
        "SELECTED MANUSCRIPT",
        "Separates equal membership rights from feasible issuance and international settlement capacities."
      ],
      [
        "the-political-economy-of-sovereign-debt-resets",
        "SELECTED MANUSCRIPT",
        "Analyzes moral hazard, strategic borrowing and creditor coordination around exceptional support."
      ],
      [
        "the-economics-of-sovereign-debt-redemption",
        "SELECTED MANUSCRIPT",
        "Examines bond-to-money conversions, interest-rate costs, collateral scarcity and real fiscal savings."
      ],
      [
        "beyond-the-lender-of-last-resort",
        "SELECTED MANUSCRIPT",
        "Proposes state-contingent recapitalization alongside lending and resolution for systemic crises."
      ],
      [
        "the-economics-of-systemic-financial-contagion",
        "SELECTED MANUSCRIPT",
        "Models financial contagion and the network-aware allocation of scarce public capital."
      ],
      [
        "the-economics-of-public-equity-intervention",
        "SELECTED MANUSCRIPT",
        "Studies government acquisition pricing, recapitalization portfolios and eventual divestment."
      ],
      [
        "the-incentive-architecture-of-financial-rescues",
        "SELECTED MANUSCRIPT",
        "Connects rescue credibility, ownership dilution and strategic risk-taking by banks."
      ],
      [
        "the-monetary-architecture-of-public-ownership",
        "SELECTED MANUSCRIPT",
        "Separates the public ownership decision from the money-creation and fiscal-financing decisions."
      ]
    ]
  },
  "innovation": {
    "label": "Innovation",
    "title": "How can institutions accelerate innovation?",
    "intro": "This research field currently contains 17 manuscripts, including both established archive papers and the latest thematic sequences. Select a title to read its abstract or original PDF.",
    "papers": [
      [
        "market-design-for-shared-ai-infrastructure",
        "SELECTED MANUSCRIPT",
        "This paper studies when a neutral federation of heterogeneous AI computing assets can improve welfare relative to proprietary infrastructure and…"
      ],
      [
        "programmable-demand-and-innovation-investment",
        "SELECTED MANUSCRIPT",
        "This paper extends the theory of advance market commitments to downstream investment in artificial-intelligence-enabled services. A purchasing…"
      ],
      [
        "reorganizing-the-national-economy",
        "SELECTED MANUSCRIPT",
        "This paper develops a general theory of the National Industrial Federation (NIF): an institutional architecture that preserves private…"
      ],
      [
        "scaling-solidarity",
        "SELECTED MANUSCRIPT",
        "Purpose-bound purchasing power can connect households, service providers, investors, and governments through a common institutional…"
      ],
      [
        "the-computational-organization-of-innovation",
        "SELECTED MANUSCRIPT",
        "This paper develops a Schumpeterian framework for innovation governance under AI-scale economies characterized by extreme technological scale,…"
      ],
      [
        "the-economics-of-aesthetic-experience",
        "SELECTED MANUSCRIPT",
        "Access to aesthetic experience is shaped jointly by income, information, geography, scarce capacity, and the institutions through which…"
      ],
      [
        "the-informational-transformation-of-capitalism",
        "SELECTED MANUSCRIPT",
        "This paper proposes a theoretical framework for redesigning capital markets under conditions of increasingly recursive informational capitalism.…"
      ],
      [
        "transforming-climate-agreements",
        "SELECTED MANUSCRIPT",
        "The central impediment to global environmental innovation is not merely the absence of a sufficiently high price on pollution. It is the…"
      ],
      [
        "monetary-autonomy-for-global-cities",
        "SELECTED MANUSCRIPT",
        "This paper develops a capacity-first architecture for limited urban stabilization within a common currency. National-money payments retain their…"
      ],
      [
        "the-ai-portal-economy",
        "SELECTED MANUSCRIPT",
        "A curated AI-native portal combining discovery, advertising, subscription tiers and transaction intermediation."
      ],
      [
        "the-global-subscription-economy",
        "SELECTED MANUSCRIPT",
        "A multilingual licensed-content subscription business across journalism, performing arts and sports."
      ],
      [
        "the-ai-software-economy",
        "SELECTED MANUSCRIPT",
        "AI-native software that produces verifiable documents and work artifacts under human approval."
      ],
      [
        "the-ai-finance-economy",
        "SELECTED MANUSCRIPT",
        "A regulated, inspectable AI brokerage and financial research environment with optional delegated investment."
      ],
      [
        "the-ai-enterprise-economy",
        "SELECTED MANUSCRIPT",
        "Enterprise-specific AI deployment using reusable modules, integration expertise and outcome-sensitive contracts."
      ],
      [
        "escaping-the-tariff-trap",
        "NEW IN THE ARCHIVE",
        "A repeated-game framework for lower tariffs, compensated technology diffusion, quality upgrading and the distribution of gains from trade."
      ],
      [
        "the-mechanism-design-of-global-resource-markets",
        "NEW IN THE ARCHIVE",
        "Compares bilateral trade, double auctions and combinatorial clearing to align global resource allocation with incentives and physical feasibility."
      ],
      [
        "the-paradox-of-robotic-abundance",
        "NEW IN THE ARCHIVE",
        "Links recursive machine production with household demand, firm competition and the distribution of capital ownership in general equilibrium."
      ]
    ]
  },
  "political-economy": {
    "label": "Political Economy",
    "title": "How should incentives and collective choices be organized?",
    "intro": "This research field currently contains 12 manuscripts, including both established archive papers and the latest thematic sequences. Select a title to read its abstract or original PDF.",
    "papers": [
      [
        "life-beyond-monetary-scarcity",
        "SELECTED MANUSCRIPT",
        "What would change in human life if access to essential goods and services no longer depended as extensively on the capacity to acquire…"
      ],
      [
        "taxation-by-participation",
        "SELECTED MANUSCRIPT",
        "The contemporary debate over inequality, shaped by Thomas Piketty’s analysis of capital accumulation and the concentration of private wealth,…"
      ],
      [
        "the-economics-of-preference-diversity",
        "SELECTED MANUSCRIPT",
        "This paper develops a political-economic framework for democratic choice under irreducible preference diversity, combining combinatorial…"
      ],
      [
        "the-expansive-self",
        "SELECTED MANUSCRIPT",
        "Distinguishes latent concern from opportunities to act amid poverty, status competition and family obligations."
      ],
      [
        "the-economics-of-empathy",
        "SELECTED MANUSCRIPT",
        "Explores social distance, attention, caregiving and the formation of concern beyond biological kinship."
      ],
      [
        "the-economics-of-human-purpose",
        "SELECTED MANUSCRIPT",
        "Examines social-purpose occupations, meaningful work and how wages and security guide talent."
      ],
      [
        "the-evolution-of-human-cooperation",
        "SELECTED MANUSCRIPT",
        "Develops evolutionary-game models of cooperation, insecurity, reciprocity and positional rivalry."
      ],
      [
        "institutionalizing-human-goodness",
        "SELECTED MANUSCRIPT",
        "Designs accountable institutions that expand feasible prosocial activity without relying on generosity alone."
      ],
      [
        "preventing-war-in-the-taiwan-strait",
        "NEW IN THE ARCHIVE",
        "Models economic sanctions as a conditional instrument for deterrence and crisis bargaining, accounting for escalation and civilian welfare."
      ],
      [
        "the-game-theory-of-nuclear-peace",
        "NEW IN THE ARCHIVE",
        "Uses Bayesian and repeated games to examine when credible nuclear restraint may reduce strategic uncertainty and catastrophic risk."
      ],
      [
        "the-limits-of-social-welfare-maximization",
        "NEW IN THE ARCHIVE",
        "Develops rights-constrained social choice, distinguishing welfare improvements from permissible means and the alienation of bodily autonomy."
      ],
      [
        "the-theory-of-optimal-shared-sovereignty",
        "NEW IN THE ARCHIVE",
        "Studies selective joint administration and negotiated sovereignty under legal rights, strategic incentives and international institutional constraints."
      ]
    ]
  }
};
  const params = new URLSearchParams(window.location.search);
  let active = 'All';
  let activeRoute = Object.prototype.hasOwnProperty.call(ROUTES, params.get('route')) ? params.get('route') : null;
  const requested = params.get('theme');
  if (requested && filters.some(x => x.dataset.filter === requested)) active = requested;
  if (params.get('q')) search.value = params.get('q');
  const curatedOption = document.createElement('option');
  curatedOption.value = 'curated';
  curatedOption.textContent = 'Suggested reading order';
  if (activeRoute) { sort.prepend(curatedOption); sort.value = 'curated'; }

  function sortCards(method) {
    const routeSlugs = activeRoute ? ROUTES[activeRoute].papers.map(p => p[0]) : [];
    const rank = new Map(routeSlugs.map((slug, index) => [slug,index]));
    const ordered = [...cards].sort((a,b) => {
      if (method === 'curated' && activeRoute) return (rank.get(getSlug(a)) ?? 1000) - (rank.get(getSlug(b)) ?? 1000) || a.dataset.name.localeCompare(b.dataset.name);
      if (method === 'field') return Number(a.dataset.authorOrder) - Number(b.dataset.authorOrder);
      if (method === 'pages') return Number.parseInt(b.querySelector('.muted-index').textContent) - Number.parseInt(a.querySelector('.muted-index').textContent);
      if (method === 'theme') return a.dataset.theme.localeCompare(b.dataset.theme) || a.dataset.name.localeCompare(b.dataset.name);
      return a.dataset.name.localeCompare(b.dataset.name);
    });
    ordered.forEach(node => grid.appendChild(node));
  }
  function removeRouteNotes() {
    cards.forEach(card => card.querySelector('.curated-paper-note')?.remove());
  }
  function resetRoute() {
    if (!activeRoute) return;
    activeRoute = null;
    curatedOption.remove();
    sort.value = 'title';
    removeRouteNotes();
    sortCards('title');
  }
  function decorateRouteCards() {
    removeRouteNotes();
    if (!activeRoute) return;
    const route = ROUTES[activeRoute];
    route.papers.forEach(([slug, label, reason], i) => {
      const card = slugToCard.get(slug);
      if (!card) return;
      const box = document.createElement('div');
      box.className = 'curated-paper-note';
      const step = document.createElement('span');
      step.className = 'curated-paper-step';
      step.textContent = String(i + 1).padStart(2, '0') + ' / ' + label;
      const explanation = document.createElement('p');
      explanation.textContent = reason;
      box.append(step, explanation);
      const subtitle = card.querySelector('.card-subtitle');
      const abstract = card.querySelector('.card-abstract');
      if (subtitle) subtitle.insertAdjacentElement('afterend', box);
      else if (abstract) abstract.insertAdjacentElement('beforebegin', box);
      else card.appendChild(box);
    });
    sortCards('curated');
  }
  function refresh(updateHistory = true) {
    const q = normalize(search.value);
    const terms = q.split(/\s+/).filter(Boolean);
    const selected = activeRoute ? new Set(ROUTES[activeRoute].papers.map(p => p[0])) : null;
    let matched = 0;
    cards.forEach(card => {
      const routeMatch = !selected || selected.has(getSlug(card));
      const themeMatch = active === 'All' || card.dataset.theme === active;
      const textMatch = terms.every(term => normalize(card.dataset.search).includes(term));
      const visible = routeMatch && themeMatch && textMatch;
      card.hidden = !visible;
      if (visible) matched++;
    });
    filters.forEach(btn => {
      const chosen = btn.dataset.filter === active;
      btn.classList.toggle('is-active', chosen);
      btn.setAttribute('aria-pressed', String(chosen));
    });
    if (routeBanner) {
      routeBanner.hidden = !activeRoute;
      if (activeRoute) {
        const route = ROUTES[activeRoute];
        document.getElementById('curated-route-title').textContent = route.title;
        document.getElementById('curated-route-intro').textContent = route.intro;
        document.getElementById('curated-route-count').textContent = `${route.papers.length} selected ${route.papers.length === 1 ? 'paper' : 'papers'} · in suggested reading order`;
        document.getElementById('curated-route-badge').textContent = `${route.papers.length} DIRECT ${route.papers.length === 1 ? 'MATCH' : 'MATCHES'}`;
      }
    }
    if (activeRoute) counter.textContent = `Showing ${matched} of ${ROUTES[activeRoute].papers.length} selected works`;
    else counter.textContent = matched === totalWorks ? `Showing all ${totalWorks} works` : `Showing ${matched} of ${totalWorks} works`;
    empty.hidden = matched !== 0;
    if (updateHistory && ['http:','https:'].includes(window.location.protocol)) {
      const url = new URL(window.location.href);
      if (q) url.searchParams.set('q', search.value.trim()); else url.searchParams.delete('q');
      if (active !== 'All') url.searchParams.set('theme',active); else url.searchParams.delete('theme');
      if (activeRoute) url.searchParams.set('route',activeRoute); else url.searchParams.delete('route');
      window.history.replaceState({},'',url.pathname+url.search+url.hash);
    }
  }
  // Searching or choosing a broad field returns to the full archive, preventing invisible route constraints.
  search.addEventListener('input',() => { resetRoute(); active='All'; refresh(); });
  filters.forEach(btn => btn.addEventListener('click',() => { resetRoute(); search.value=''; active=btn.dataset.filter; if (active !== 'All') { sort.value='field'; sortCards('field'); } else { sort.value='title'; sortCards('title'); } refresh(); }));
  sort.addEventListener('change',() => sortCards(sort.value));
  const clearEverything = () => { resetRoute();search.value='';active='All';refresh();search.focus(); };
  document.getElementById('clear-search')?.addEventListener('click',clearEverything);
  document.getElementById('clear-empty-results')?.addEventListener('click',clearEverything);
  routeClear?.addEventListener('click',clearEverything);
  decorateRouteCards();
  if (!activeRoute && active !== 'All') { sort.value='field'; sortCards('field'); }
  refresh(false);
  document.addEventListener('keydown',(e) => {
    if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !['INPUT','TEXTAREA'].includes(document.activeElement?.tagName)) {
      e.preventDefault(); search.focus();
    }
  });
})();
