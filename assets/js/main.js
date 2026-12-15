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
    "intro": "This research field contains 40 manuscripts. Money shapes outcomes through the rights attached to purchasing power, the transmission of interest rates, direct intervention and the capacity of production to respond. Sectoral inflation, price-sensitive fiscal measures and purchasing-power protection.",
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
        "This paper studies how the design of purchasing rights changes the price consequences of monetary and fiscal expansion."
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
      ],
      [
        "the-limits-of-interest-rate-policy",
        "ADDITIONAL RESEARCH",
        "The principal instrument of modern monetary policy is an administered short-term interest rate. Its ultimate objectives, however, are expressed in variables that the monetary authority does not administer: the price level, employment, output, private leverage, and the composition of expenditure."
      ],
      [
        "the-theory-of-direct-monetary-intervention",
        "ADDITIONAL RESEARCH",
        "This paper develops a theory of direct monetary intervention in which a statutory stabilization authority may increase household and enterprise purchasing power through nonrepayable transfers and withdraw purchasing power through temporary levies. The instrument supplements rather than replaces interest-rate policy."
      ],
      [
        "the-economics-of-monetary-stabilization-reserves",
        "ADDITIONAL RESEARCH",
        "A monetary authority need not accumulate private purchasing power before it can provide a nonrepayable domestic-currency payment. Yet an unconstrained ability to issue currency is not equivalent to unlimited macroeconomic stabilization capacity."
      ],
      [
        "the-theory-of-optimal-monetary-allocation",
        "ADDITIONAL RESEARCH",
        "Monetary intervention changes the amount, destination, and timing of purchasing power. This paper develops a theory of optimal monetary allocation in which rate policy and unrestricted transfers or levies coexist with nonconvertible, purpose-oriented purchasing rights."
      ],
      [
        "the-theory-of-optimal-monetary-control",
        "ADDITIONAL RESEARCH",
        "This paper develops an integrated theory of monetary stabilization in which conventional interest-rate policy coexists with direct monetary payments and actual countercyclical levies, a dynamically authorized ceiling on net monetary interventions, and purpose-oriented purchasing rights. The ceiling constitutes unused legal issuance authority, not previously accumulated public wealth."
      ],
      [
        "the-economics-of-inflationary-excess-profits",
        "SELECTED MANUSCRIPT",
        "This paper develops a measurement framework for distinguishing inflation-related excess corporate earnings from necessary cost recovery, normal profitability, and productivity gains. It is motivated by a proposed system of sector-specific taxation and same-purpose household purchasing-power replenishment."
      ],
      [
        "progressive-taxation-as-an-inflation-decelerator",
        "SELECTED MANUSCRIPT",
        "This paper analyzes a progressive surcharge on a two-gate base that limits eligible inflation-related gains to both a cost-compatible price-mediated amount and realized above-normal profit. It establishes that a monotone tax on profit alone need not alter static pricing, derives the conditional marginal pricing wedge when the price gate is active, and studies strategic complementarity, endogenous adjustment frequency and the joint dynamics of tax-financed same-purpose household credits."
      ],
      [
        "the-economics-of-sectoral-purchasing-power-redistribution",
        "SELECTED MANUSCRIPT",
        "This paper develops a sector-matched fiscal recycling institution in which net receipts from a supplementary levy on verified inflation-related excess profits finance additional household purchasing balances for the same final consumption purpose. The analysis distinguishes the price shock, admissible rent, realized cash collections, authorized balances and actual redemption."
      ],
      [
        "the-architecture-of-inflation-indexed-welfare-delivery",
        "SELECTED MANUSCRIPT",
        "This paper designs an institutional and payment architecture for converting cleared, purpose-attributed receipts from a supplementary levy on inflation-related excess profits into additional household purchasing balances for the same purpose. The system separates fiscal policy, entitlement administration and retail payment execution, using existing cards or mobile credentials without requiring a new currency or private credit line."
      ],
      [
        "beyond-interest-rate-based-inflation-control",
        "SELECTED MANUSCRIPT",
        "This paper develops a macroeconomic framework for a revenue-backed stabilization architecture that combines a progressive levy on identifiable inflation-related excess gains with same-purpose household purchasing balances and an independent monetary anchor. The analysis distinguishes the pricing incentive from the fiscal redistribution channel, derives conditions for a negative marginal price effect, establishes a bound on feasible compensation, and shows why balanced-budget redistribution can increase demand."
      ]
    ]
  },
  "global-development": {
    "label": "Global Development",
    "title": "What expands opportunity in developing economies?",
    "intro": "This research field contains 45 manuscripts. Development depends on access to productive capabilities, global enterprise networks, appropriately sequenced trade integration and affordable environmental technology. Scalable urban opportunity and coordinated international adjustment.",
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
      ],
      [
        "beyond-conventional-industrialization",
        "ADDITIONAL RESEARCH",
        "This paper develops a conditional theory of economic development through global orchestration: latecomer enterprises gain access to internationally dispersed productive functions before accumulating all of them at home, while retaining substantive resident strategic control. A complementary-task entry model, endogenous demand and financing constraints distinguish commercial viability from physical feasibility."
      ],
      [
        "the-globally-assembled-enterprise",
        "ADDITIONAL RESEARCH",
        "This paper studies the organizational architecture of a latecomer-owned enterprise that combines specialized business functions across national borders while retaining substantive strategic control in its home economy. Unlike an export-first or manufacturing-first account of internationalization, the object of analysis is an enterprise assembled around an initially distributed set of capabilities: design, branding, manufacturing, logistics, and a headquarters responsible for strategy and capital allocation."
      ],
      [
        "the-economics-of-global-knowledge-circulation",
        "ADDITIONAL RESEARCH",
        "This paper develops a theory of knowledge circulation for enterprises headquartered in developing economies that obtain specialized capabilities through foreign hubs. It distinguishes acquisition by workers, voluntary return or remote contribution, and organizational embedding through complementary local resources."
      ],
      [
        "the-world-innovation-agency",
        "ADDITIONAL RESEARCH",
        "A promising entrepreneurial project in a developing economy may lack both the funding and the relationships needed to organize a global executive team. This paper proposes a World Innovation Agency (WIA) to certify and match experienced professionals with founders, facilitate overseas functional hubs and voluntary apprenticeships, and mobilize independent financiers."
      ],
      [
        "the-dynamics-of-global-industrial-convergence",
        "ADDITIONAL RESEARCH",
        "Can global enterprise orchestration change the long-run distribution of industrial capacity and resident prosperity? This paper models enterprise density, retained surplus, shared specialist hubs, supplier capability and learning."
      ],
      [
        "the-historical-asymmetry-of-green-industrialization",
        "ADDITIONAL RESEARCH",
        "Industrialization has taken place under historically unequal environmental constraints. Early industrializers accumulated capital, technology, and organizational capability during periods when environmental regulation was often less restrictive than it is today."
      ],
      [
        "global-corporate-profit-taxation-and-environmental-finance",
        "ADDITIONAL RESEARCH",
        "Climate finance requires not only a shared environmental objective but also a credible fiscal institution. This paper develops a Global Corporate Profit Levy, a coordinated, nationally administered assessment on adjusted positive corporate profits across sectors, earmarked for verified environmental technology investment in developing economies."
      ],
      [
        "the-economics-of-global-green-technology-diffusion",
        "ADDITIONAL RESEARCH",
        "This paper develops a framework for international diffusion of environmental technology financed through a dedicated multilateral facility. Taking the fiscal budget and legal environmental obligations as given, it studies the distinct barriers to adoption: insufficient private project value, binding financing capacity, supplier market power, scarce implementation resources, and local absorptive capability."
      ],
      [
        "the-theory-of-environmental-standards-and-conditional-carbon-taxation",
        "ADDITIONAL RESEARCH",
        "This paper investigates an environmental regulatory architecture in which financial capacity, legal obligation, and the price of excessive pollution are governed by distinct instruments. The proposed arrangement finances green technology access through an internationally coordinated levy on positive corporate profits; imposes legally enforceable environmental performance standards; and applies an administrative penalty together with a conditional carbon tax to emissions exceeding the applicable limit."
      ],
      [
        "designing-a-global-environmental-economy",
        "ADDITIONAL RESEARCH",
        "This paper integrates an internationally coordinated assessment on positive corporate profits, targeted environmental technology grants, legally enforceable performance standards, administrative fines and conditional excess-emissions taxation within a two-region, two-sector recursive dynamic general-equilibrium framework. The model links inherited capital, installed clean capability, operating abatement, competitive local labor markets, international transfers, reserve-constrained project financing and aggregate physical emissions."
      ],
      [
        "the-political-economy-of-geoeconomic-fragmentation",
        "ADDITIONAL RESEARCH",
        "This paper examines whether the reorganization of trade along geopolitical lines can create industrial-development opportunities for third economies despite imposing costs on global integration. A two-power restriction game separates material welfare, expected security benefits and relative economic advantage."
      ],
      [
        "the-theory-of-optimal-globalization-speed",
        "ADDITIONAL RESEARCH",
        "This paper develops a theory of the speed, rather than merely the extent, of international market integration. The starting point is an asymmetry: foreign competition can arrive almost immediately after a trade-policy change, whereas productive capability, financial resilience, and occupational mobility accumulate over time."
      ],
      [
        "the-economics-of-industrial-incubation",
        "ADDITIONAL RESEARCH",
        "This paper studies industrial incubation as the conversion of a temporary market opportunity into a durable, independently viable firm. The central question is not whether protection raises domestic sales, but whether a policy changes the probability that firms acquire productive, organizational, and commercial capabilities before their initial financial resources are exhausted."
      ],
      [
        "from-fragmentation-to-development",
        "ADDITIONAL RESEARCH",
        "Geoeconomic fragmentation can alter the relative attractiveness of production locations without necessarily increasing global demand or productive efficiency. This paper asks when a developing economy can transform the relocation of production into a durable expansion of its own productive capabilities."
      ],
      [
        "redesigning-the-global-trade-order",
        "ADDITIONAL RESEARCH",
        "The international trading system confronts a dual challenge. Geopolitical fragmentation can undermine the benefits of specialization and competition, yet rapid exposure to mature foreign producers can also eliminate young productive capabilities before they have had time to develop."
      ],
      [
        "from-moving-to-opportunity-to-creating-opportunity",
        "SELECTED MANUSCRIPT",
        "This paper develops a spatial welfare framework in which opportunity is not treated solely as an existing stock to be allocated, but as an output that can be produced through public investment. Motivated by research on childhood neighborhood exposure, place-based policy and zero-sum beliefs, the analysis compares three margins: household access assistance, upgrading disadvantaged neighborhoods, and commissioning additional high-opportunity settlements on suitable land connected to labor markets."
      ],
      [
        "the-economics-of-affordable-abundance",
        "SELECTED MANUSCRIPT",
        "This paper develops a theory of affordable residential abundance in which spacious, high-quality housing is treated as a producible service rather than a fixed privilege of wealth. The framework distinguishes the reproducible structure from the cost of gross land, shared infrastructure, recurring services, environmental use and household accessibility."
      ],
      [
        "urban-development-as-a-platform",
        "SELECTED MANUSCRIPT",
        "This paper develops a theory of public urban development as a reusable production platform rather than a succession of isolated capital projects. A common architecture combines interoperable components, procurement capability, transferable knowledge and quality assurance with site-specific design and permanent service provision."
      ],
      [
        "the-economics-of-distributed-urban-prosperity",
        "SELECTED MANUSCRIPT",
        "This paper develops a theory of distributed urban prosperity in which high-quality, affordable residential settlements share existing metropolitan employment opportunities through coordinated transport and local service provision. A household model derives generalized housing-access affordability and time constraints."
      ],
      [
        "the-theory-of-self-reinforcing-public-development",
        "SELECTED MANUSCRIPT",
        "This paper develops a conditional theory of self-reinforcing public development in which capital recovered from completed residential projects and retained commercial assets may finance subsequent development cohorts. It separates developer liquidity, consolidated public finances, and social resource value."
      ],
      [
        "the-theory-of-optimal-economic-adjustment-speed",
        "SELECTED MANUSCRIPT",
        "This paper develops a theory of the optimal speed of economic adjustment following a global commodity supply disturbance. The central question is not whether an unavoidable relative-price change should occur, but how rapidly it should be transmitted when households and firms require time to adapt."
      ],
      [
        "the-economics-of-productive-expectations",
        "SELECTED MANUSCRIPT",
        "Can expectations about unavoidable future commodity-price increases become a productive economic input rather than merely a source of anticipatory demand? This paper distinguishes the productive component of expectations from inventory demand and nominal responses."
      ],
      [
        "coordinated-commodity-price-and-exchange-rate-adjustment",
        "SELECTED MANUSCRIPT",
        "How can commodity-exporting and importing economies coordinate a transition in delivered prices and exchange-rate exposures without suppressing scarcity signals or shifting uncompensated losses to counterparties? This paper proposes a limited international transition contract that separates an independent commodity benchmark, a temporary discount on precommitted deliveries, relative currency exposures and actual material availability."
      ],
      [
        "endogenous-adaptation-and-the-prevention-of-stagflation",
        "SELECTED MANUSCRIPT",
        "Can anticipation of a global commodity shock change the productive structure that receives it, rather than merely change the subsequent monetary response? This paper develops a finite-horizon theory of endogenous input-saving adaptation and preventive stabilization."
      ],
      [
        "the-architecture-of-global-economic-adjustment",
        "SELECTED MANUSCRIPT",
        "Can international institutions reduce the damage caused by global commodity shocks before monetary tightening and production interruptions become necessary? This paper proposes a hypothetical Global Economic Adjustment Compact integrating accessible reserves, ex ante adaptation expenditure, funded contract-price compensation, and operating and hardship cash."
      ]
    ]
  },
  "inequality": {
    "label": "Inequality",
    "title": "How can structural inequality be reduced?",
    "intro": "This research field contains 51 manuscripts. Disadvantage accumulates across the lifecycle; pension design, accessible cultural infrastructure and personalized welfare delivery can help interrupt that process. Educational connectivity, catastrophic medical protection and shared professional capacity.",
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
      ],
      [
        "the-economics-of-childhood-poverty",
        "ADDITIONAL RESEARCH",
        "Childhood poverty is a shortage of developmental opportunities as well as household income. Children cannot choose their parents’ resources or local service environment, yet these circumstances can shape later economic outcomes."
      ],
      [
        "the-economics-of-educational-disadvantage",
        "ADDITIONAL RESEARCH",
        "Educational inequality reflects differences in school resources and in supplementary services that households can purchase: individual instruction, remediation, career exploration, and admissions advice. This paper proposes high-quality, tuition-free or low-cost public instruction, free supplementary learning, public career and admissions counseling, and regulated competition among public providers."
      ],
      [
        "the-economics-of-unemployment",
        "ADDITIONAL RESEARCH",
        "Unemployment is not merely the absence of current earnings. For individuals without tertiary qualifications, occupational skills, reliable information about employers, or access to professional networks, unemployment can prevent the acquisition of the experience on which subsequent earnings depend."
      ],
      [
        "the-economics-of-low-earnings",
        "ADDITIONAL RESEARCH",
        "Employment is not sufficient to guarantee economic security. Workers with low earnings can remain exposed to unaffordable housing, food and medical care, and the resulting depletion of liquid resources can transmit disadvantage into later life."
      ],
      [
        "the-economics-of-retirement-insecurity",
        "ADDITIONAL RESEARCH",
        "Retirement insecurity is often the delayed consequence of disadvantage during working life. A pension linked to contributions can insure longevity while transmitting differences in earnings, employment and saving capacity into old age."
      ],
      [
        "beyond-contributory-pensions",
        "ADDITIONAL RESEARCH",
        "This paper develops a collective funded pension in which contributions depend on economic capacity during working life and benefits depend on economic need in retirement. Mandatory earnings-linked contributions accumulate in a common, legally dedicated investment fund, while eligibility establishes a basic pension and a resource-tested supplement rather than an individually proportional asset claim."
      ],
      [
        "the-theory-of-optimal-mandatory-investment",
        "ADDITIONAL RESEARCH",
        "How much of working-life earnings should be automatically invested in a pooled retirement institution when pension benefits need not be proportional to contributions? This paper derives a theory of the optimal compulsory contribution rate under a collective funded pension."
      ],
      [
        "the-theory-of-optimal-pension-redistribution",
        "ADDITIONAL RESEARCH",
        "How should a funded public pension allocate a given pool of retirement resources when entitlement is not proportional to lifetime contributions? This paper develops an optimal resource-tested benefit schedule in which current income, accessible assets, housing services and unavoidable expenditure jointly determine economic need."
      ],
      [
        "retirement-security-without-economic-distortion",
        "ADDITIONAL RESEARCH",
        "Can a collectively funded pension distribute benefits according to retirement need without undermining the economic activities that create private resources and finance social insurance? We study a dedicated retirement investment fund with earnings-related compulsory contributions and a basic entitlement supplemented by a resource-tested pension."
      ],
      [
        "pensions-in-the-age-of-automation",
        "ADDITIONAL RESEARCH",
        "Can an earnings-financed pension retain its redistributive function when automation changes the distribution of factor income and population ageing raises retirement obligations? We study a dedicated collective retirement investment fund that receives compulsory contributions according to economic capacity and allocates pensions according to retirement need."
      ],
      [
        "the-economics-of-cultural-abundance",
        "ADDITIONAL RESEARCH",
        "Can households with modest incomes nevertheless enjoy culturally rich lives? This paper develops an economics of cultural abundance in which libraries, galleries, museums, concert halls, and other shared institutions are durable assets that repeatedly generate opportunities for valuable experiences."
      ],
      [
        "the-economics-of-family-togetherness",
        "ADDITIONAL RESEARCH",
        "Can a household with modest income nonetheless afford a rich family life? This paper studies a Family Togetherness Credit, a voluntarily used, income-adjusted point-of-sale subsidy for shared meals, cinema, cultural outings, and other eligible activities."
      ],
      [
        "the-economics-of-engineered-nature",
        "ADDITIONAL RESEARCH",
        "Can a person with modest income enjoy a beautiful, tranquil, and restorative physical environment? This paper develops a framework for deliberate investment in urban ecological capital: forests, gardens, parks, shade corridors, and accessible green networks."
      ],
      [
        "the-economics-of-shared-leisure",
        "ADDITIONAL RESEARCH",
        "Can a person of modest means participate in the collective enjoyment of live sport without owning a car, purchasing expensive season tickets, or relying on affluent friends? This paper develops an economic framework for accessible spectator sport, integrating the allocation of scarce seats, coordinated leisure, transport networks, and durable venue capital."
      ],
      [
        "the-economics-of-spiritual-well-being",
        "ADDITIONAL RESEARCH",
        "Can people of modest means enjoy a rich inner life without purchasing expensive retreats, sacrificing essential earnings, or accepting a belief they do not share? This paper develops a public-economic framework for voluntary access to religious learning, philosophical inquiry, contemplation, and pastoral support."
      ],
      [
        "the-economics-of-welfare-distribution",
        "ADDITIONAL RESEARCH",
        "This paper develops an economic framework for welfare delivery that separates the financing of social entitlements from their allocation, authorization, settlement and real provision. It proposes purpose-bounded welfare support as a conditional public claim, denominated in domestic currency and exercisable through existing cards, mobile wallets or assisted channels."
      ],
      [
        "the-architecture-of-purpose-bound-social-support",
        "ADDITIONAL RESEARCH",
        "This paper develops a national, funding-independent architecture for purpose-bound social support. Multiple legally distinct public contribution limits can be exercised through ordinary payment credentials without issuing a new currency or requiring a global monetary authority."
      ],
      [
        "the-economics-of-personalized-social-entitlements",
        "ADDITIONAL RESEARCH",
        "This paper studies the allocation of purpose-bound social support through a universal participation interface. Equal access to an ordinary payment channel is separated from the level of legal assistance, which may vary by income, wealth, household composition, lifecycle state and verified need."
      ],
      [
        "the-market-infrastructure-of-welfare",
        "ADDITIONAL RESEARCH",
        "A welfare entitlement is valuable only to the extent that it can be converted into an accessible, appropriately priced and adequate-quality service. This paper develops the supply-side economics of a funding-neutral, purpose-bound social support architecture that operates through existing payment instruments without requiring monetary reform."
      ],
      [
        "the-macroeconomics-of-welfare-delivery",
        "ADDITIONAL RESEARCH",
        "This paper investigates whether purpose-bound social support delivered through existing payment infrastructure can become a bounded macroeconomic stabilization instrument without monetary reform. It separates a protected structural floor from a state-contingent overlay and distinguishes transaction-level funding neutrality from financing-dependent equilibrium effects."
      ],
      [
        "the-economics-of-collective-insurance",
        "SELECTED MANUSCRIPT",
        "This paper develops a theory of collective insurance in which an existing private medical insurance market contributes prospectively to a public fund that protects financially vulnerable patients against clinically indicated catastrophic medical expenses. Unlike a confiscation of unclaimed premiums or a public reinsurance subsidy to insurers, the proposal preserves contractual liabilities and directs an additional financing flow toward patients with unaffordable residual bills."
      ],
      [
        "insurance-beyond-contractual-membership",
        "SELECTED MANUSCRIPT",
        "This paper develops a theory of catastrophic medical entitlement that does not require prior membership in a private insurance contract. A prospective public commitment covers clinically qualified residual medical liabilities above a resource-sensitive contribution, subject to a ceiling and existing contractual obligations."
      ],
      [
        "the-architecture-of-national-medical-risk-funds",
        "SELECTED MANUSCRIPT",
        "This paper develops an institutional and financial architecture for a national medical risk fund that settles clinically qualified catastrophic residual medical obligations without appropriating the assets supporting existing private insurance contracts. The architecture separates a prospective premium assessment, ordinary Treasury appropriations, owned reserve assets, contractual risk transfer, and a transparent fiscal backstop."
      ],
      [
        "the-theory-of-optimal-catastrophic-health-coverage",
        "SELECTED MANUSCRIPT",
        "This paper develops a constrained theory of optimal catastrophic medical coverage in which the state finances a clinically qualified residual guarantee without appropriating assets that support private insurance contracts. A policy vector jointly determines an assessment on private premiums, an income-related patient contribution ceiling, the share of excess liability reimbursed and the scope of clinical eligibility."
      ],
      [
        "the-institutional-transformation-of-private-insurance",
        "SELECTED MANUSCRIPT",
        "This paper examines the transformation of private health insurance after the introduction of a publicly administered, clinically qualified residual medical guarantee. It develops a differentiated-products model in which insurers choose premiums, service quality and a screening-related action while anticipating an assessment on prospective premium revenue and a zero-sum risk compensation mechanism."
      ],
      [
        "the-economics-of-educational-opportunity-without-residential-relocation",
        "SELECTED MANUSCRIPT",
        "This paper develops an economic framework for expanding educational opportunity without requiring households to relocate. Motivated by evidence on childhood neighborhood exposure and voluntary cross-district schooling, it distinguishes residential mobility from educational mobility and institutional mobility."
      ],
      [
        "the-economics-of-educational-connectivity",
        "SELECTED MANUSCRIPT",
        "This paper develops a framework for integrating cross-district admissions, reliable school transportation, and voluntary residential accommodation as infrastructure for educational opportunity. It distinguishes a nominal school offer from a realizable service bundle and separates aggregate capacity planning from individual consent and assignment."
      ],
      [
        "educational-technology-transfer-and-institutional-diffusion",
        "SELECTED MANUSCRIPT",
        "This paper develops a theory of publicly financed educational technology transfer that distinguishes reusable knowledge from scarce professional effort and the organizational capacity needed to implement it. A two-stock model separates recipient capability from absorptive readiness, allowing investment, compatibility, and retention to shape the conversion of external assistance into independent local provision."
      ],
      [
        "the-economics-of-educational-hub-and-spoke-networks",
        "SELECTED MANUSCRIPT",
        "This paper develops an economic framework for publicly commissioned educational hub-and-spoke networks that distribute specialized professional services without requiring families to relocate. A finite-menu mixed-integer model jointly selects provider activation, primary assignments, service intensity and contingent substitutes under a fiscal ceiling and protected professional capacity."
      ],
      [
        "the-endogenous-convergence-of-educational-opportunity",
        "SELECTED MANUSCRIPT",
        "This paper examines how educational access and institutional learning can reduce spatial inequalities without requiring families to relocate. A dynamic regional model distinguishes local capability, absorptive capacity, effective residential access and origin-linked residence."
      ],
      [
        "the-theory-of-human-capital-based-redistribution",
        "SELECTED MANUSCRIPT",
        "This paper develops a framework for redistributing effective access to essential professional services through the organization of scarce human capital. Monetary transfers may fail to improve access when local supply, task-specific expertise, complementary inputs or continuity are binding constraints."
      ],
      [
        "beyond-the-geography-of-healthcare",
        "SELECTED MANUSCRIPT",
        "This paper develops a healthcare-specific institutional framework for reducing geographic and socioeconomic barriers to clinically appropriate medical care. Public or contracted local facilities are combined with permanent resident teams, compensated recurring contributions of physicians across active careers, qualified senior supervision, and integrated referral networks."
      ],
      [
        "beyond-the-affordability-of-justice",
        "SELECTED MANUSCRIPT",
        "This paper develops a legal-services application of human capital-based redistribution. It combines publicly financed local legal service centers, independent permanent case teams, compensated recurring contributions of qualified lawyers across active careers, and prospective obligations announced before entry into legal education."
      ],
      [
        "the-economics-of-intergenerational-professional-organization",
        "SELECTED MANUSCRIPT",
        "This paper develops a theory of intergenerational professional organization in public-service networks. It distinguishes the sharing of scarce professional hours from the creation of transferable capability."
      ],
      [
        "reform-through-generational-transition",
        "SELECTED MANUSCRIPT",
        "This paper develops a political-economic framework for introducing bounded, compensated, recurring professional service obligations through prospective cohort transition. The proposed compact is disclosed before entry into professional education; practitioners and students who entered under prior terms are protected from the newly created duty, while voluntary procurement and permanent public staffing address immediate access needs."
      ]
    ]
  },
  "fiscal-financial-stability": {
    "label": "Fiscal & Financial Stability",
    "title": "What strengthens fiscal and financial resilience?",
    "intro": "This research field contains 45 manuscripts. Financial resilience requires distinguishing liquidity from solvency and combining credible guarantees, public capital, fiscal safeguards and disciplined market intervention. Portfolio-based global reserve money and multilateral liquidity.",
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
      ],
      [
        "from-taxation-to-capital-accumulation",
        "ADDITIONAL RESEARCH",
        "Can a government convert progressive tax receipts into a lasting financial endowment without sacrificing current public services or fiscal stability? We develop a unified stochastic overlapping-generations general equilibrium with heterogeneous household productivity, endogenous private saving, domestic factor prices, public foreign-asset accumulation, portfolio selection and fiscal withdrawals."
      ],
      [
        "the-theory-of-optimal-taxation-under-public-wealth",
        "ADDITIONAL RESEARCH",
        "This paper develops a theory of optimal taxation when the government holds a publicly owned financial endowment. Public investment income relaxes the fiscal constraint but does not eliminate the redistributive function of taxation."
      ],
      [
        "the-economics-of-sovereign-investment",
        "ADDITIONAL RESEARCH",
        "This paper studies the institutional and portfolio architecture of a sovereign investment authority funded by appropriated tax revenue. Unlike reserve managers or pension funds, the proposed authority holds collectively owned financial claims against an uncertain stream of future fiscal needs."
      ],
      [
        "the-theory-of-optimal-sovereign-hedging",
        "ADDITIONAL RESEARCH",
        "A tax-funded sovereign investment authority is exposed to a distinctive form of risk: it may be required to finance public services precisely when the market value of its financial assets has fallen. This paper develops a theory of fiscal-contingent hedging in which the objective is not the maximization of investment returns in isolation but the preservation of public spending capacity across states of the economy."
      ],
      [
        "beyond-tax-financed-government",
        "ADDITIONAL RESEARCH",
        "A government that capitalizes a fraction of tax revenue acquires a new fiscal instrument: a stock of marketable assets that can support public services without an immediate increase in taxation or bond issuance. Yet a transfer from a sovereign investment authority is not itself national income, and a withdrawal that preserves real principal may erode the fund relative to the economy."
      ],
      [
        "beyond-creditworthiness",
        "ADDITIONAL RESEARCH",
        "This paper develops a dual-track financial system in which ordinary credit remains governed by expected repayment, while every person possesses a separate, non-transferable entitlement to apply for publicly guaranteed financing necessary to preserve an adequate standard of living. The proposal does not create a universal right to borrow, erase private credit information, or convert a public promise into real resources."
      ],
      [
        "the-financial-decelerator",
        "ADDITIONAL RESEARCH",
        "This paper develops a macrofinancial framework for a countercyclical guarantee system that protects viable borrowers from the endogenous deterioration of credit conditions during recessions. Its organizing distinction is between the private assessment of repayment risk and the public value of preserving essential household expenditure and productive continuity."
      ],
      [
        "the-economics-of-guaranteed-enterprise",
        "ADDITIONAL RESEARCH",
        "This paper develops a theory of enterprise credit guarantees in which the social justification for public risk sharing derives from the livelihoods supported by productive activity rather than the collateral wealth of business owners. A firm is not a bearer of human rights in the same sense as a natural person."
      ],
      [
        "the-global-guarantee-union",
        "ADDITIONAL RESEARCH",
        "This paper proposes a Global Guarantee Union (GGU), a treaty-based arrangement for protecting access to essential household finance and socially valuable productive continuity when private creditworthiness deteriorates. Its central institutional innovation is to distinguish the distribution of a basic protection mandate, which follows the resident population, from the funding of that mandate, which depends on fiscal capacity and the risk of eligible exposures."
      ],
      [
        "the-monetary-architecture-of-financial-guarantees",
        "ADDITIONAL RESEARCH",
        "This paper develops a monetary architecture for public financial guarantees that protects essential household credit and productive continuity without equating a central bank’s capacity to create its own liabilities with the capacity to absorb economic losses."
      ],
      [
        "the-theory-of-countercyclical-sovereign-investment",
        "ADDITIONAL RESEARCH",
        "This paper develops a theory of countercyclical sovereign investment in which a pre-funded public portfolio releases risky assets during excessive demand expansions, retains the proceeds in liquid reserves, and absorbs assets during disorderly reversals. A market-clearing model separates fundamental valuation from temporary order-flow pressure, allows endogenous private feedback, and derives conditions under which a two-sided rule reduces valuation distortions."
      ],
      [
        "global-capital-flows-and-sovereign-market-stabilization",
        "ADDITIONAL RESEARCH",
        "This paper develops an open-economy extension of countercyclical sovereign investment. A pre-funded public equity portfolio releases assets during flow-induced booms and absorbs assets during reversals, while a separately governed foreign-exchange reserve account manages external settlement pressure."
      ],
      [
        "the-dynamics-of-sovereign-capital-accumulation",
        "ADDITIONAL RESEARCH",
        "This paper investigates the public-wealth counterpart of a pre-funded, two-sided sovereign investment mandate. A consolidated balance-sheet identity separates trading, revaluation, financing and distributions."
      ],
      [
        "optimal-sovereign-portfolio-intervention",
        "ADDITIONAL RESEARCH",
        "This paper develops a finite-horizon decision framework for a pre-funded sovereign investment institution that can sell assets during liquidity-driven price expansions and repurchase them during dislocations. A self-financing balance sheet, local price impact, proportional execution costs and conditional valuation uncertainty generate a static no-intervention band."
      ],
      [
        "the-sovereign-foundations-of-financial-stability",
        "ADDITIONAL RESEARCH",
        "This paper proposes an institutional complement to conventional lender-of-last-resort arrangements: a pre-funded sovereign investor that accumulates financial assets in normal times, releases some holdings during exuberant markets, and deploys accumulated liquidity against systemic dislocations. Unlike an emergency lender, an investor can acquire residual claims, absorb losses, and participate in recoveries."
      ],
      [
        "the-portfolio-theory-of-global-reserve-currencies",
        "SELECTED MANUSCRIPT",
        "This paper develops a portfolio theory of international reserve money. Its starting point is the asymmetry between the global use of a national currency and the domestic mandate of its issuing central bank."
      ],
      [
        "the-economics-of-international-monetary-claims",
        "SELECTED MANUSCRIPT",
        "This paper develops the contractual and prudential foundations of a portfolio-based international reserve currency. The proposed reserve unit is a senior basket-linked obligation of a multilateral issuer, supported by segregated high-quality assets, a proportional currency redemption right and separately contracted currency-conversion services."
      ],
      [
        "decoupling-global-credit-from-national-monetary-policy",
        "SELECTED MANUSCRIPT",
        "This paper investigates how a portfolio-based international reserve currency can conditionally attenuate the transmission of national monetary tightening to global credit. It distinguishes three mechanisms: voluntary substitution toward appropriately matched reserve-unit (RU) contracts, currency-specific liquidity support through contracted official repo and swap facilities, and countercyclical term credit from a separately funded and capitalized lending compartment."
      ],
      [
        "dynamic-reserve-allocation-and-financial-crisis-prevention",
        "SELECTED MANUSCRIPT",
        "This paper develops a dynamic risk-management architecture for a portfolio-based global reserve unit. It distinguishes the valuation basket, asset portfolio, currency-specific liabilities and desired allocation; derives a conditional interest-rate bound for short-dated bills; and formalizes maturity-first execution, maturity clustering, depth-weighted sales and endogenous stress feedback."
      ],
      [
        "the-architecture-of-a-global-reserve-bank",
        "SELECTED MANUSCRIPT",
        "This paper develops the institutional architecture of a proposed Global Reserve Bank (GRB): a limited-purpose, treaty-based issuer of a portfolio-linked international reserve unit supported by qualifying currencies and short sovereign assets. The design preserves a strategic role for dollar-related assets while distinguishing currency eligibility from membership, monetary claims from capital shares, and sovereign liquidity agreements from general voting rights."
      ]
    ]
  },
  "innovation": {
    "label": "Innovation",
    "title": "How can institutions accelerate innovation?",
    "intro": "This research field contains 47 manuscripts. Innovation depends on complementary knowledge, inclusive entrepreneurship, strategic market design and ownership structures that finance technology while preserving competition. Information obsolescence, technological investment cycles and innovation capabilities.",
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
      ],
      [
        "the-democratization-of-entrepreneurship",
        "ADDITIONAL RESEARCH",
        "Entrepreneurial opportunity is commonly allocated through a combination of individual capabilities, household wealth, access to professional services, and the willingness of financial intermediaries to bear risk. The resulting allocation need not coincide with the allocation that maximizes social surplus or expands meaningful occupational choice."
      ],
      [
        "the-theory-of-optimal-public-credit-guarantees",
        "ADDITIONAL RESEARCH",
        "Public credit guarantees can substitute for privately held collateral without requiring the state to become a commercial lender. Yet the coverage that maximizes loan originations need not maximize social welfare: a more generous guarantee changes monitoring incentives, the composition of borrowers, the incidence of financing costs, and the exposure of public finances to common shocks."
      ],
      [
        "the-market-design-of-entrepreneurial-entry",
        "ADDITIONAL RESEARCH",
        "A public entrepreneurship platform that expands access to capital can fail to expand productive opportunity when its participants enter the same local markets. The relevant design problem is not how to determine a compulsory number of firms in each industry, but how to coordinate publicly supported entry while preserving private discovery, occupational choice, and competition."
      ],
      [
        "the-economics-of-shared-business-infrastructure",
        "ADDITIONAL RESEARCH",
        "The organizational advantages of large enterprises arise partly from their ability to spread the fixed costs of accounting, information systems, logistics, compliance, procurement, managerial expertise, and market development over substantial output. Small firms may possess valuable productive skills while lacking access to these complementary capabilities at an efficient scale."
      ],
      [
        "the-economics-of-entrepreneurial-transition",
        "ADDITIONAL RESEARCH",
        "An inclusive entrepreneurial economy must address the reallocation of productive resources after entry as well as the distribution of opportunities before entry. An entrepreneur whose existing business has become unviable may nevertheless possess commercially valuable experience, transferable skills, customer relationships, and reusable assets."
      ],
      [
        "the-economics-of-mathematical-education",
        "ADDITIONAL RESEARCH",
        "Reasoning, Technological Capability, and Long-Run Growth Donghyun Lee Independent Researcher The Economic Returns to Different Forms of Knowledge AI assistance disclosure. The author supplied the research question and conceptual direction."
      ],
      [
        "the-economics-of-engineering-education",
        "ADDITIONAL RESEARCH",
        "Engineering education creates capabilities that can be used to design, build, operate and improve productive systems. Its economic return consequently depends not only on the earnings of graduates but also on the extent to which technical capabilities are converted into additional feasible projects, reliable infrastructure, new products and complementary employment."
      ],
      [
        "the-economics-of-economic-education",
        "ADDITIONAL RESEARCH",
        "Economic education may generate returns through better private decisions and through the quality of institutions that govern other people’s decisions. This paper develops a framework in which economic capability improves the acquisition, interpretation and application of information about opportunity costs, incentives, constraints and equilibrium responses."
      ],
      [
        "the-economics-of-management-education",
        "ADDITIONAL RESEARCH",
        "Management education may increase economic output not only by raising the earnings of its graduates but also by improving the organizations in which they work. This paper distinguishes portable managerial capability, authority to act, and firm-specific organizational capital."
      ],
      [
        "the-economics-of-humanistic-education",
        "ADDITIONAL RESEARCH",
        "Humanistic education can generate returns through occupational capabilities, the quality of communication, cultural production, and the conditions under which people cooperate. This paper distinguishes the ability to evaluate evidence, the willingness to trust, and actual trustworthiness."
      ],
      [
        "beyond-price",
        "ADDITIONAL RESEARCH",
        "This paper develops a strategy-conditioned theory of consumer demand in which the firm can alter the object of valuation, information, access and the population of feasible buyers. A controlled price derivative is distinguished from a total derivative along a managerial policy that changes price and nonprice states jointly."
      ],
      [
        "when-price-creates-value",
        "ADDITIONAL RESEARCH",
        "This paper proposes a managerial theory of markets in which the price is both a monetary sacrifice and a potentially observable carrier of prestige or information. A three-price architecture separates the paid price, the public reference price and the expenditure inferred by peers."
      ],
      [
        "beyond-the-supply-curve",
        "ADDITIONAL RESEARCH",
        "This paper develops a managerial theory of production in which the firm jointly chooses pricing, capacity, process technology, service architecture and customer acquisition. A monotonicity theorem shows that competitive offers cannot decrease with an externally given price when the feasible set and cost function are fixed, even with nonconvex production."
      ],
      [
        "the-economics-of-market-creation",
        "ADDITIONAL RESEARCH",
        "This paper develops a managerial theory of market creation in which firms choose interventions that change the state of a market, rather than merely optimizing within a fixed demand schedule. A logistic adoption model distinguishes controlled price effects from network feedback and establishes exact critical-mass and fold conditions."
      ],
      [
        "a-general-theory-of-strategically-constructed-markets",
        "ADDITIONAL RESEARCH",
        "This paper proposes a modular theory of strategically constructed markets, distinguishing conditional demand, competitive offer correspondences, firm transaction loci, equilibrium policy paths and dynamic trajectories. A differentiated-product benchmark jointly endogenizes price and nonprice investment."
      ],
      [
        "beyond-circular-finance",
        "ADDITIONAL RESEARCH",
        "The capital-intensive expansion of artificial intelligence has created new links between technological investment, supplier revenues, cloud commitments, and financial claims. This paper examines the conditions under which circular financing can weaken independent project screening and amplify common cash-flow shocks, and develops an alternative channel of independently funded primary equity supplied by strategic financial and, where appropriate, sovereign investors."
      ],
      [
        "the-rise-of-strategic-financial-ownership",
        "ADDITIONAL RESEARCH",
        "This paper develops a theory of strategic financial ownership for the capital-intensive artificial intelligence economy. Rather than treating ownership as a scalar shareholding percentage, it distinguishes unhedged economic exposure, directable voting authority, bounded governance rights, and enforceable capital commitments."
      ],
      [
        "the-sovereign-shareholder",
        "ADDITIONAL RESEARCH",
        "This paper develops a theory of sovereign participation in the ownership of capital-intensive artificial intelligence enterprises. It considers primary equity subscriptions by domestic and foreign public investment institutions alongside independent private capital, distinguishing commercial return, additional public benefit, and the social cost of fiscal risk."
      ],
      [
        "the-socialization-of-ai-capital-returns",
        "ADDITIONAL RESEARCH",
        "The distributional consequences of artificial intelligence (AI) depend not only on what the technology produces, but also on who owns the claims to its residual income and how those claims are translated into household purchasing power. This paper develops a framework for the socialization of AI capital returns through a collectively owned, professionally managed investment fund, without requiring nationalization, confiscation of existing equity, or the replacement of ordinary labor-market institutions."
      ],
      [
        "redesigning-capitalism-for-the-ai-age",
        "ADDITIONAL RESEARCH",
        "Artificial intelligence is becoming both a competitive technology business and a capital-intensive infrastructure industry. The institutions that finance its expansion therefore influence not only the allocation of investment but also the distribution of control, the preservation of competition, and the transmission of losses into the financial system."
      ],
      [
        "the-economics-of-informational-obsolescence",
        "SELECTED MANUSCRIPT",
        "This paper distinguishes the factual accuracy of information from the economic validity of the action it supports. Even perfectly accurate information about an initial opportunity may lose prospective decision validity when its dissemination induces investment that changes the relevant market state."
      ],
      [
        "rational-imitation-and-collective-inefficiency",
        "SELECTED MANUSCRIPT",
        "An accurate discovery can induce privately rational decisions that change the economic conditions underlying the opportunity. This paper separates ex post erosion of private decision validity from collective inefficiency."
      ],
      [
        "the-dynamics-of-technological-investment-bubbles",
        "SELECTED MANUSCRIPT",
        "A technological discovery may be accurate while the investment opportunity inferred from it is eroded by the aggregate response to that discovery. This paper develops a partial-equilibrium framework linking technological opportunity, productive capacity, investment commitments, corporate cash flow, and fixed financial obligations."
      ],
      [
        "from-the-dot-com-bubble-to-the-ai-investment-cycle",
        "SELECTED MANUSCRIPT",
        "A technological breakthrough can be genuine while the economic return inferred from it changes as firms collectively invest. This paper compares the Internet and telecommunications cycle surrounding 2000 with the AI infrastructure expansion of the 2020s."
      ],
      [
        "designing-markets-against-self-invalidating-information",
        "SELECTED MANUSCRIPT",
        "Accurate technological information can motivate aggregate commitments that transform the conditions under which the initial investment was rational. This paper develops an opportunity-preserving institutional framework that targets avoidable resource loss and payment-date fragility without protecting incumbent scarcity rents."
      ],
      [
        "the-limits-of-tax-based-innovation-policy",
        "SELECTED MANUSCRIPT",
        "Innovation policy is often formulated as a problem of altering the private return to investment. Yet a lower tax price of research does not necessarily create research opportunities, technical competence, organizational capacity, or access to complementary infrastructure."
      ],
      [
        "the-economics-of-innovation-capabilities",
        "SELECTED MANUSCRIPT",
        "Innovation capabilities are accumulated, multidimensional assets that determine which projects firms can conceive, execute, evaluate, and deploy. This paper develops an economics of capability formation distinct from a static analysis of financial incentives."
      ],
      [
        "optimal-taxation-over-the-corporate-life-cycle",
        "SELECTED MANUSCRIPT",
        "Should the same tax burden apply to a highly productive challenger that is expanding and to a highly productive incumbent that has already secured persistent market power? This paper develops a conditional life-cycle framework for corporate taxation."
      ],
      [
        "the-institutional-architecture-of-innovation",
        "SELECTED MANUSCRIPT",
        "Innovation policy frequently seeks to increase the expected private return to research through tax relief, grants, and other financial incentives. These instruments may be insufficient when enterprises cannot access specialized equipment, technical expertise, knowledge-transfer services, or credible customer validation."
      ],
      [
        "from-incentive-design-to-capability-creation",
        "SELECTED MANUSCRIPT",
        "This paper develops a dynamic framework for allocating public resources between incentives that activate existing productive capability and interventions that expand the set of feasible economic actions. It argues that fiscal incentives and capability creation can be intertemporal complements while competing for scarce current public resources."
      ]
    ]
  },
  "political-economy": {
    "label": "Political Economy",
    "title": "How should incentives and collective choices be organized?",
    "intro": "This research field contains 22 manuscripts. Economic activity is shaped by occupational identity, competition, tax incentives, social cooperation and the institutions that organize collective choices. Independent social objectives, non-compensatory welfare and feasible-set expansion.",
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
      ],
      [
        "the-economics-of-tax-resistance",
        "ADDITIONAL RESEARCH",
        "This paper investigates whether political and psychological opposition to higher taxation necessarily translates into reduced economic activity. It distinguishes the policy valuation of a tax from private work decisions under the enacted policy."
      ],
      [
        "the-economics-of-status-based-labor-supply",
        "ADDITIONAL RESEARCH",
        "This paper develops a theory of occupational choice in which labor sustains a position with both monetary and nonmonetary returns. It distinguishes marginal task rewards from discrete benefits of retaining an office and separates occupational capital from financial wealth and general human capital."
      ],
      [
        "corporate-taxation-and-strategic-competition",
        "ADDITIONAL RESEARCH",
        "This paper develops a theory of corporate investment in which productive activity depends not only on retained profits but also on the opportunity cost of losing a commercial position. A strategic cash-flow invariance theorem establishes conditions under which a linear tax leaves the Nash equilibrium set unchanged."
      ],
      [
        "beyond-the-laffer-curve",
        "ADDITIONAL RESEARCH",
        "This paper develops a generalized theory of tax-revenue schedules in which productive activity, realized remuneration, tax-base classification, and actual collection are distinct margins. A residual-base theorem characterizes positive limiting receipts at a full-tax boundary; positive labor or production alone is insufficient."
      ],
      [
        "the-theory-of-optimal-taxation-beyond-monetary-incentives",
        "ADDITIONAL RESEARCH",
        "This paper develops a budget-closed framework for evaluating taxation when work and investment respond to nonmonetary rewards, occupational constraints, and the value of public expenditure. A fiscal-feedback theorem decomposes the welfare derivative into the direct private burden and the social value of additional public allocations, accounting for the endogenous response of tax receipts to spending."
      ],
      [
        "the-limits-of-scalar-optimization",
        "SELECTED MANUSCRIPT",
        "Economic policy is frequently formulated as the optimization of a scalar objective over an assumed feasible set. Although such representations can be mathematically coherent and normatively defensible, a higher aggregate value does not establish an improvement in every relevant social outcome, and a conditional optimum does not establish that the underlying trade-off is unavoidable."
      ],
      [
        "the-economics-of-the-third-factor",
        "SELECTED MANUSCRIPT",
        "A negative relationship between two desirable economic outcomes conditional on a given technology or institutional state need not imply a negative relationship along a development path. This paper develops a third-factor framework in which an additional productive, institutional, organizational, or network capability changes attainable combinations of outcomes."
      ],
      [
        "the-non-compensatory-economy",
        "SELECTED MANUSCRIPT",
        "A favorable aggregate welfare evaluation does not establish that each affected person retains access to independently important conditions of life. This paper develops a non-compensatory framework in which protected person-domain shortfalls are evaluated separately from aggregate achievements and the ranking of admissible policies."
      ],
      [
        "the-endogenous-expansion-of-economic-possibilities",
        "SELECTED MANUSCRIPT",
        "Economic trade-offs are frequently interpreted as constraints within which a policy or allocation must be optimized. This paper examines the investment decisions through which the constraints themselves can change."
      ],
      [
        "the-architecture-of-simultaneous-prosperity",
        "SELECTED MANUSCRIPT",
        "This paper develops a multi-objective economic policy architecture in which price stability, effective employment, productive capacity and basic access remain separately evaluated objectives. Rather than assume that policy must choose a fixed degree of sacrifice among them, the framework distinguishes selection within a given policy menu from the endogenous creation of new instruments."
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
