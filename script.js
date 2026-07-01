const technologies = [
  {
    name: "HTML5",
    category: "Frontend",
    icon: "ri-html5-line",
    version: "Living Standard",
    description: "Standard markup language used to structure and organize web page content efficiently.",
    company: "WHATWG",
    language: "Markup",
    nodeColor: "#E34F26",
    github: "https://github.com/whatwg/html",
    website: "https://html.spec.whatwg.org"
  },
  {
    name: "CSS3",
    category: "Frontend",
    icon: "ri-css3-line",
    version: "Living Standard",
    description: "Styles web pages with layouts, typography, colors, animations, and responsive designs.",
    company: "W3C",
    language: "CSS",
    nodeColor: "#1572B6",
    github: "https://github.com/w3c/csswg-drafts",
    website: "https://www.w3.org/Style/CSS/"
  },
  {
    name: "JavaScript",
    category: "Frontend",
    icon: "ri-javascript-line",
    version: "ECMAScript 2026",
    description: "Programming language powering interactive, dynamic, and event-driven web applications.",
    company: "ECMA International",
    language: "JavaScript",
    nodeColor: "#F7DF1E",
    github: "https://github.com/tc39/ecma262",
    website: "https://developer.mozilla.org/en-US/docs/Web/JavaScript"
  },
  {
    name: "TypeScript",
    category: "Frontend",
    icon: "ri-code-s-slash-line",
    version: "5.9",
    description: "JavaScript superset adding static typing for scalable and maintainable applications.",
    company: "Microsoft",
    language: "TypeScript",
    nodeColor: "#3178C6",
    github: "https://github.com/microsoft/TypeScript",
    website: "https://www.typescriptlang.org"
  },
  {
    name: "React",
    category: "Frontend",
    icon: "ri-reactjs-line",
    version: "19.2",
    description: "Component-based JavaScript library for building fast and interactive user interfaces.",
    company: "Meta",
    language: "JavaScript",
    nodeColor: "#61DAFB",
    github: "https://github.com/facebook/react",
    website: "https://react.dev"
  },
  {
    name: "Next.js",
    category: "Frontend",
    icon: "ri-layout-grid-line",
    version: "16.2",
    description: "React framework supporting routing, rendering, optimization, and full-stack applications.",
    company: "Vercel",
    language: "JavaScript",
    nodeColor: "#000000",
    github: "https://github.com/vercel/next.js",
    website: "https://nextjs.org"
  },
  {
    name: "Vue.js",
    category: "Frontend",
    icon: "ri-vuejs-line",
    version: "3.6",
    description: "Progressive framework focused on simplicity, flexibility, and reactive user interface development.",
    company: "Vue.js Org",
    language: "JavaScript",
    nodeColor: "#42B883",
    github: "https://github.com/vuejs/core",
    website: "https://vuejs.org"
  },
  {
    name: "Nuxt.js",
    category: "Frontend",
    icon: "ri-apps-line",
    version: "4.1",
    description: "Vue framework for building optimized, SEO-friendly, and production-ready web applications.",
    company: "NuxtLabs",
    language: "JavaScript",
    nodeColor: "#00DC82",
    github: "https://github.com/nuxt/nuxt",
    website: "https://nuxt.com"
  },
  {
    name: "Angular",
    category: "Frontend",
    icon: "ri-angularjs-line",
    version: "21",
    description: "Enterprise frontend framework with TypeScript and powerful built-in development tools.",
    company: "Google",
    language: "TypeScript",
    nodeColor: "#DD0031",
    github: "https://github.com/angular/angular",
    website: "https://angular.dev"
  },
  {
    name: "Svelte",
    category: "Frontend",
    icon: "ri-code-box-line",
    version: "5",
    description: "Compiler-based framework generating optimized JavaScript with minimal runtime overhead.",
    company: "Svelte Org",
    language: "JavaScript",
    nodeColor: "#FF3E00",
    github: "https://github.com/sveltejs/svelte",
    website: "https://svelte.dev"
  },
  {
    name: "SvelteKit",
    category: "Frontend",
    icon: "ri-stack-line",
    version: "2",
    description: "Application framework for building modern, high-performance websites using Svelte.",
    company: "Svelte Org",
    language: "JavaScript",
    nodeColor: "#FF3E00",
    github: "https://github.com/sveltejs/kit",
    website: "https://kit.svelte.dev"
  },
  {
    name: "SolidJS",
    category: "Frontend",
    icon: "ri-flashlight-line",
    version: "1.9",
    description: "Reactive JavaScript library delivering exceptional performance through fine-grained reactivity.",
    company: "Solid Org",
    language: "JavaScript",
    nodeColor: "#2C4F7C",
    github: "https://github.com/solidjs/solid",
    website: "https://www.solidjs.com"
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    icon: "ri-palette-line",
    version: "4",
    description: "Utility-first CSS framework for rapidly creating beautiful custom user interfaces.",
    company: "Tailwind Labs",
    language: "CSS",
    nodeColor: "#06B6D4",
    github: "https://github.com/tailwindlabs/tailwindcss",
    website: "https://tailwindcss.com"
  },
  {
    name: "Bootstrap",
    category: "Frontend",
    icon: "ri-layout-4-line",
    version: "5.3",
    description: "Popular frontend framework providing responsive layouts and reusable interface components.",
    company: "Bootstrap Team",
    language: "CSS",
    nodeColor: "#7952B3",
    github: "https://github.com/twbs/bootstrap",
    website: "https://getbootstrap.com"
  },
  {
    name: "Material UI",
    category: "Frontend",
    icon: "ri-shapes-line",
    version: "7",
    description: "React component library implementing Google's Material Design system professionally.",
    company: "MUI",
    language: "TypeScript",
    nodeColor: "#007FFF",
    github: "https://github.com/mui/material-ui",
    website: "https://mui.com"
  },
  {
    name: "Chakra UI",
    category: "Frontend",
    icon: "ri-focus-3-line",
    version: "3",
    description: "Accessible React component library emphasizing simplicity, flexibility, and modern development.",
    company: "Chakra UI",
    language: "TypeScript",
    nodeColor: "#319795",
    github: "https://github.com/chakra-ui/chakra-ui",
    website: "https://chakra-ui.com"
  },
  {
    name: "Ant Design",
    category: "Frontend",
    icon: "ri-building-4-line",
    version: "5",
    description: "Enterprise-grade React design system with comprehensive and polished interface components.",
    company: "Ant Group",
    language: "TypeScript",
    nodeColor: "#0170FE",
    github: "https://github.com/ant-design/ant-design",
    website: "https://ant.design"
  },
  {
    name: "Sass",
    category: "Frontend",
    icon: "ri-brush-line",
    version: "1.9",
    description: "CSS preprocessor supporting variables, mixins, nesting, and reusable styling patterns.",
    company: "Sass Open Source",
    language: "Sass",
    nodeColor: "#CC6699",
    github: "https://github.com/sass/sass",
    website: "https://sass-lang.com"
  },
  {
    name: "GSAP",
    category: "Frontend",
    icon: "ri-magic-line",
    version: "3.13",
    description: "Professional animation library creating smooth, performant, and visually engaging web experiences.",
    company: "GreenSock",
    language: "JavaScript",
    nodeColor: "#88CE02",
    github: "https://github.com/greensock/GSAP",
    website: "https://gsap.com"
  },
  {
    name: "Framer Motion",
    category: "Frontend",
    icon: "ri-focus-2-line",
    version: "12",
    description: "React animation library providing fluid transitions, gestures, and layout animations.",
    company: "Framer",
    language: "TypeScript",
    nodeColor: "#BB4FF0",
    github: "https://github.com/motiondivision/motion",
    website: "https://motion.dev"
  },
  {
    name: "Three.js",
    category: "Frontend",
    icon: "ri-3d-cube-line",
    version: "r181",
    description: "JavaScript library for building immersive 3D graphics and browser experiences.",
    company: "Three.js Org",
    language: "JavaScript",
    nodeColor: "#000000",
    github: "https://github.com/mrdoob/three.js",
    website: "https://threejs.org"
  },
  {
    name: "Redux Toolkit",
    category: "Frontend",
    icon: "ri-git-merge-line",
    version: "2.9",
    description: "Official Redux solution simplifying predictable and scalable application state management.",
    company: "Redux Team",
    language: "TypeScript",
    nodeColor: "#764ABC",
    github: "https://github.com/reduxjs/redux-toolkit",
    website: "https://redux-toolkit.js.org"
  },
  {
    name: "Zustand",
    category: "Frontend",
    icon: "ri-database-line",
    version: "5",
    description: "Lightweight React state management library with minimal boilerplate and excellent performance.",
    company: "Pmndrs",
    language: "TypeScript",
    nodeColor: "#433E38",
    github: "https://github.com/pmndrs/zustand",
    website: "https://zustand-demo.pmnd.rs"
  },
  {
    name: "Jotai",
    category: "Frontend",
    icon: "ri-bubble-chart-line",
    version: "2",
    description: "Atomic state management library enabling flexible, composable, and scalable React applications.",
    company: "Pmndrs",
    language: "TypeScript",
    nodeColor: "#000000",
    github: "https://github.com/pmndrs/jotai",
    website: "https://jotai.org"
  },
  {
    name: "React Router",
    category: "Frontend",
    icon: "ri-route-line",
    version: "7",
    description: "Declarative routing library enabling seamless navigation across React applications.",
    company: "Remix/Shopify",
    language: "TypeScript",
    nodeColor: "#CA4245",
    github: "https://github.com/remix-run/react-router",
    website: "https://reactrouter.com"
  },
  {
    name: "TanStack Query",
    category: "Frontend",
    icon: "ri-refresh-line",
    version: "5",
    description: "Data-fetching library simplifying asynchronous requests, caching, and synchronization.",
    company: "TanStack",
    language: "TypeScript",
    nodeColor: "#FF4154",
    github: "https://github.com/TanStack/query",
    website: "https://tanstack.com/query"
  },
  {
    name: "Axios",
    category: "Frontend",
    icon: "ri-links-line",
    version: "1.12",
    description: "Promise-based HTTP client for reliable communication with RESTful APIs.",
    company: "Axios Org",
    language: "JavaScript",
    nodeColor: "#5A29E4",
    github: "https://github.com/axios/axios",
    website: "https://axios-http.com"
  },
  {
    name: "Vite",
    category: "Frontend",
    icon: "ri-rocket-2-line",
    version: "7",
    description: "Modern frontend build tool delivering lightning-fast development and optimized production builds.",
    company: "Vite Org",
    language: "JavaScript",
    nodeColor: "#646CFF",
    github: "https://github.com/vitejs/vite",
    website: "https://vite.dev"
  },
  {
    name: "Webpack",
    category: "Frontend",
    icon: "ri-box-3-line",
    version: "5",
    description: "Module bundler managing assets, dependencies, and optimized JavaScript application packaging.",
    company: "Webpack Org",
    language: "JavaScript",
    nodeColor: "#8DD6F9",
    github: "https://github.com/webpack/webpack",
    website: "https://webpack.js.org"
  },
  {
    name: "Jest",
    category: "Frontend",
    icon: "ri-bug-line",
    version: "30",
    description: "JavaScript testing framework supporting unit testing, snapshots, and powerful mocking capabilities.",
    company: "Meta",
    language: "JavaScript",
    nodeColor: "#C21325",
    github: "https://github.com/jestjs/jest",
    website: "https://jestjs.io"
  },
  {
    name: "Cypress",
    category: "Frontend",
    icon: "ri-checkbox-circle-line",
    version: "15",
    description: "End-to-end testing framework simulating real user interactions across web applications.",
    company: "Cypress.io",
    language: "JavaScript",
    nodeColor: "#17202C",
    github: "https://github.com/cypress-io/cypress",
    website: "https://www.cypress.io"
  },
  {
    name: "Storybook",
    category: "Frontend",
    icon: "ri-book-open-line",
    version: "10",
    description: "Component development environment for building, testing, and documenting reusable interface components.",
    company: "Storybook Org",
    language: "TypeScript",
    nodeColor: "#FF4785",
    github: "https://github.com/storybookjs/storybook",
    website: "https://storybook.js.org"
  },

  {
    name: "Node.js",
    category: "Backend",
    icon: "ri-nodejs-line",
    version: "24",
    description: "JavaScript runtime built on Chrome's V8 engine for scalable server-side applications.",
    company: "OpenJS Foundation",
    language: "JavaScript",
    nodeColor: "#339933",
    github: "https://github.com/nodejs/node",
    website: "https://nodejs.org"
  },
  {
    name: "Express.js",
    category: "Backend",
    icon: "ri-server-line",
    version: "5.1",
    description: "Minimal and flexible Node.js framework for building fast web applications and APIs.",
    company: "OpenJS Foundation",
    language: "JavaScript",
    nodeColor: "#000000",
    github: "https://github.com/expressjs/express",
    website: "https://expressjs.com"
  },
  {
    name: "NestJS",
    category: "Backend",
    icon: "ri-stack-line",
    version: "11",
    description: "Progressive Node.js framework using TypeScript for scalable enterprise backend applications.",
    company: "NestJS Org",
    language: "TypeScript",
    nodeColor: "#E0234E",
    github: "https://github.com/nestjs/nest",
    website: "https://nestjs.com"
  },
  {
    name: "Fastify",
    category: "Backend",
    icon: "ri-speed-up-line",
    version: "5",
    description: "High-performance Node.js web framework focused on speed, low overhead, and developer experience.",
    company: "Fastify Org",
    language: "JavaScript",
    nodeColor: "#000000",
    github: "https://github.com/fastify/fastify",
    website: "https://fastify.dev"
  },
  {
    name: "Koa.js",
    category: "Backend",
    icon: "ri-cloud-line",
    version: "3",
    description: "Lightweight Node.js framework created by Express developers using modern asynchronous middleware.",
    company: "Koa Org",
    language: "JavaScript",
    nodeColor: "#33333D",
    github: "https://github.com/koajs/koa",
    website: "https://koajs.com"
  },
  {
    name: "Hono",
    category: "Backend",
    icon: "ri-flashlight-line",
    version: "4",
    description: "Small, ultrafast web framework supporting JavaScript runtimes like Bun, Deno, and Cloudflare.",
    company: "Hono Org",
    language: "TypeScript",
    nodeColor: "#E36002",
    github: "https://github.com/honojs/hono",
    website: "https://hono.dev"
  },
  {
    name: "Django",
    category: "Backend",
    icon: "ri-code-box-line",
    version: "5.2",
    description: "High-level Python framework encouraging rapid development and clean, maintainable application design.",
    company: "Django Software Foundation",
    language: "Python",
    nodeColor: "#092E20",
    github: "https://github.com/django/django",
    website: "https://www.djangoproject.com"
  },
  {
    name: "Flask",
    category: "Backend",
    icon: "ri-drop-line",
    version: "3.1",
    description: "Lightweight Python framework ideal for APIs, microservices, and small backend applications.",
    company: "Pallets",
    language: "Python",
    nodeColor: "#000000",
    github: "https://github.com/pallets/flask",
    website: "https://flask.palletsprojects.com"
  },
  {
    name: "FastAPI",
    category: "Backend",
    icon: "ri-rocket-line",
    version: "0.116",
    description: "Modern Python framework for building fast APIs with automatic documentation and type safety.",
    company: "FastAPI Org",
    language: "Python",
    nodeColor: "#009688",
    github: "https://github.com/fastapi/fastapi",
    website: "https://fastapi.tiangolo.com"
  },
  {
    name: "Spring Boot",
    category: "Backend",
    icon: "ri-leaf-line",
    version: "3.5",
    description: "Java framework simplifying enterprise application development with embedded production-ready features.",
    company: "VMware/Broadcom",
    language: "Java",
    nodeColor: "#6DB33F",
    github: "https://github.com/spring-projects/spring-boot",
    website: "https://spring.io/projects/spring-boot"
  },
  {
    name: "Laravel",
    category: "Backend",
    icon: "ri-code-s-slash-line",
    version: "12",
    description: "Elegant PHP framework providing authentication, routing, ORM, and modern development tools.",
    company: "Laravel LLC",
    language: "PHP",
    nodeColor: "#FF2D20",
    github: "https://github.com/laravel/laravel",
    website: "https://laravel.com"
  },
  {
    name: "Symfony",
    category: "Backend",
    icon: "ri-layout-grid-line",
    version: "7.3",
    description: "Powerful PHP framework for enterprise-grade applications with reusable and modular components.",
    company: "SensioLabs",
    language: "PHP",
    nodeColor: "#000000",
    github: "https://github.com/symfony/symfony",
    website: "https://symfony.com"
  },
  {
    name: "ASP.NET Core",
    category: "Backend",
    icon: "ri-microsoft-line",
    version: "9",
    description: "Microsoft framework for building secure, cross-platform, and high-performance web applications.",
    company: "Microsoft",
    language: "C#",
    nodeColor: "#512BD4",
    github: "https://github.com/dotnet/aspnetcore",
    website: "https://dotnet.microsoft.com/apps/aspnet"
  },
  {
    name: "Ruby on Rails",
    category: "Backend",
    icon: "ri-gem-line",
    version: "8",
    description: "Convention-based Ruby framework enabling rapid development of full-featured web applications.",
    company: "Rails Org",
    language: "Ruby",
    nodeColor: "#CC0000",
    github: "https://github.com/rails/rails",
    website: "https://rubyonrails.org"
  },
  {
    name: "Phoenix",
    category: "Backend",
    icon: "ri-fire-line",
    version: "1.8",
    description: "Elixir framework delivering scalable, fault-tolerant, and real-time backend applications.",
    company: "Phoenix Org",
    language: "Elixir",
    nodeColor: "#FD4F00",
    github: "https://github.com/phoenixframework/phoenix",
    website: "https://www.phoenixframework.org"
  },
  {
    name: "Go Fiber",
    category: "Backend",
    icon: "ri-flight-takeoff-line",
    version: "2",
    description: "Express-inspired Go framework designed for speed, simplicity, and high-performance backend services.",
    company: "Fiber Org",
    language: "Go",
    nodeColor: "#00ACD7",
    github: "https://github.com/gofiber/fiber",
    website: "https://gofiber.io"
  },
  {
    name: "Gin",
    category: "Backend",
    icon: "ri-settings-3-line",
    version: "1.10",
    description: "Fast and minimalist Go web framework for building APIs and microservices efficiently.",
    company: "Gin-Gonic Org",
    language: "Go",
    nodeColor: "#00ACD7",
    github: "https://github.com/gin-gonic/gin",
    website: "https://gin-gonic.com"
  },
  {
    name: "Actix Web",
    category: "Backend",
    icon: "ri-shield-check-line",
    version: "4",
    description: "Powerful Rust framework offering high performance, safety, and asynchronous request handling.",
    company: "Actix Org",
    language: "Rust",
    nodeColor: "#000000",
    github: "https://github.com/actix/actix-web",
    website: "https://actix.rs"
  },
  {
    name: "Rocket",
    category: "Backend",
    icon: "ri-rocket-2-line",
    version: "0.5",
    description: "Rust web framework emphasizing developer productivity with safety and expressive routing.",
    company: "Rocket Org",
    language: "Rust",
    nodeColor: "#D33847",
    github: "https://github.com/rwf2/Rocket",
    website: "https://rocket.rs"
  },
  {
    name: "Bun",
    category: "Backend",
    icon: "ri-flashlight-fill",
    version: "1.2",
    description: "Fast JavaScript runtime with built-in bundler, package manager, and test runner.",
    company: "Oven",
    language: "Zig",
    nodeColor: "#FBF0DF",
    github: "https://github.com/oven-sh/bun",
    website: "https://bun.sh"
  },

  {
    name: "MongoDB",
    category: "Database",
    icon: "ri-database-2-line",
    version: "8.0",
    description: "NoSQL document database designed for scalability, flexibility, and high-performance applications.",
    company: "MongoDB Inc.",
    language: "C++",
    nodeColor: "#47A248",
    github: "https://github.com/mongodb/mongo",
    website: "https://www.mongodb.com"
  },
  {
    name: "MySQL",
    category: "Database",
    icon: "ri-database-line",
    version: "9.4",
    description: "Popular relational database management system known for reliability, speed, and ease of use.",
    company: "Oracle",
    language: "C++",
    nodeColor: "#4479A1",
    github: "https://github.com/mysql/mysql-server",
    website: "https://www.mysql.com"
  },
  {
    name: "PostgreSQL",
    category: "Database",
    icon: "ri-database-2-line",
    version: "18",
    description: "Advanced open-source relational database supporting complex queries, JSON, and extensibility.",
    company: "PostgreSQL Global Development Group",
    language: "C",
    nodeColor: "#4169E1",
    github: "https://github.com/postgres/postgres",
    website: "https://www.postgresql.org"
  },
  {
    name: "SQLite",
    category: "Database",
    icon: "ri-hard-drive-2-line",
    version: "3.50",
    description: "Lightweight embedded SQL database requiring no separate server or installation.",
    company: "SQLite Consortium",
    language: "C",
    nodeColor: "#003B57",
    github: "https://github.com/sqlite/sqlite",
    website: "https://www.sqlite.org"
  },
  {
    name: "Redis",
    category: "Database",
    icon: "ri-speed-line",
    version: "8.2",
    description: "In-memory key-value database used for caching, sessions, and real-time applications.",
    company: "Redis Ltd.",
    language: "C",
    nodeColor: "#DC382D",
    github: "https://github.com/redis/redis",
    website: "https://redis.io"
  },
  {
    name: "Firebase Firestore",
    category: "Database",
    icon: "ri-fire-line",
    version: "Latest",
    description: "Cloud-hosted NoSQL database providing real-time synchronization and offline support.",
    company: "Google",
    language: "Multiple",
    nodeColor: "#FFCA28",
    github: "https://github.com/firebase/firebase-js-sdk",
    website: "https://firebase.google.com/products/firestore"
  },
  {
    name: "Supabase",
    category: "Database",
    icon: "ri-cloud-line",
    version: "Latest",
    description: "Open-source Firebase alternative powered by PostgreSQL with built-in authentication.",
    company: "Supabase Inc.",
    language: "TypeScript",
    nodeColor: "#3ECF8E",
    github: "https://github.com/supabase/supabase",
    website: "https://supabase.com"
  },
  {
    name: "MariaDB",
    category: "Database",
    icon: "ri-database-line",
    version: "12",
    description: "Community-developed relational database offering high performance and MySQL compatibility.",
    company: "MariaDB Foundation",
    language: "C++",
    nodeColor: "#003545",
    github: "https://github.com/MariaDB/server",
    website: "https://mariadb.org"
  },
  {
    name: "Oracle Database",
    category: "Database",
    icon: "ri-building-line",
    version: "23ai",
    description: "Enterprise-grade relational database focused on security, scalability, and high availability.",
    company: "Oracle",
    language: "C/C++",
    nodeColor: "#F80000",
    github: "https://github.com/oracle",
    website: "https://www.oracle.com/database/"
  },
  {
    name: "Microsoft SQL Server",
    category: "Database",
    icon: "ri-microsoft-line",
    version: "2025",
    description: "Microsoft relational database platform supporting analytics, transactions, and enterprise workloads.",
    company: "Microsoft",
    language: "C++",
    nodeColor: "#CC2927",
    github: "https://github.com/microsoft/mssql-docs",
    website: "https://www.microsoft.com/sql-server"
  },
  {
    name: "Cassandra",
    category: "Database",
    icon: "ri-global-line",
    version: "5.0",
    description: "Distributed NoSQL database built for fault tolerance and massive scalability.",
    company: "Apache Software Foundation",
    language: "Java",
    nodeColor: "#1287B1",
    github: "https://github.com/apache/cassandra",
    website: "https://cassandra.apache.org"
  },
  {
    name: "Neo4j",
    category: "Database",
    icon: "ri-node-tree",
    version: "2025.06",
    description: "Graph database optimized for storing and querying highly connected data efficiently.",
    company: "Neo4j Inc.",
    language: "Java",
    nodeColor: "#018BFF",
    github: "https://github.com/neo4j/neo4j",
    website: "https://neo4j.com"
  },
  {
    name: "DynamoDB",
    category: "Database",
    icon: "ri-cloud-fill",
    version: "Latest",
    description: "Fully managed AWS NoSQL database delivering single-digit millisecond performance at scale.",
    company: "Amazon",
    language: "Java",
    nodeColor: "#4053D6",
    github: "https://github.com/aws/aws-sdk-js",
    website: "https://aws.amazon.com/dynamodb/"
  },
  {
    name: "CouchDB",
    category: "Database",
    icon: "ri-folder-shield-line",
    version: "3.5",
    description: "Document-oriented NoSQL database supporting replication and offline-first applications.",
    company: "Apache Software Foundation",
    language: "Erlang",
    nodeColor: "#E42528",
    github: "https://github.com/apache/couchdb",
    website: "https://couchdb.apache.org"
  },
  {
    name: "InfluxDB",
    category: "Database",
    icon: "ri-line-chart-line",
    version: "3",
    description: "Time-series database optimized for metrics, monitoring, and IoT data collection.",
    company: "InfluxData",
    language: "Rust",
    nodeColor: "#22ADF6",
    github: "https://github.com/influxdata/influxdb",
    website: "https://www.influxdata.com"
  },
  {
    name: "Elasticsearch",
    category: "Database",
    icon: "ri-search-eye-line",
    version: "9",
    description: "Distributed search and analytics engine enabling fast full-text search capabilities.",
    company: "Elastic",
    language: "Java",
    nodeColor: "#005571",
    github: "https://github.com/elastic/elasticsearch",
    website: "https://www.elastic.co/elasticsearch"
  },
  {
    name: "CockroachDB",
    category: "Database",
    icon: "ri-earth-line",
    version: "25.2",
    description: "Cloud-native distributed SQL database designed for resilience and global scalability.",
    company: "Cockroach Labs",
    language: "Go",
    nodeColor: "#6933FF",
    github: "https://github.com/cockroachdb/cockroach",
    website: "https://www.cockroachlabs.com"
  },
  {
    name: "PlanetScale",
    category: "Database",
    icon: "ri-planet-line",
    version: "Latest",
    description: "Serverless MySQL platform offering automatic scaling, branching, and developer-friendly workflows.",
    company: "PlanetScale Inc.",
    language: "Go",
    nodeColor: "#000000",
    github: "https://github.com/planetscale",
    website: "https://planetscale.com"
  },
  {
    name: "Amazon Aurora",
    category: "Database",
    icon: "ri-amazon-line",
    version: "Latest",
    description: "AWS relational database delivering MySQL and PostgreSQL compatibility with exceptional performance.",
    company: "Amazon",
    language: "C++",
    nodeColor: "#527FFF",
    github: "https://github.com/aws/aws-sdk-js",
    website: "https://aws.amazon.com/rds/aurora/"
  },
  {
    name: "Realm",
    category: "Database",
    icon: "ri-smartphone-line",
    version: "20",
    description: "Mobile-first database enabling offline storage and seamless synchronization across devices.",
    company: "MongoDB Inc.",
    language: "C++",
    nodeColor: "#39477F",
    github: "https://github.com/realm/realm-core",
    website: "https://realm.io"
  },
  {
    name: "Amazon Web Services (AWS)",
    category: "Cloud",
    icon: "ri-amazon-line",
    version: "Latest",
    description: "Leading cloud platform offering computing, storage, networking, databases, and AI services.",
    company: "Amazon",
    language: "Multiple",
    nodeColor: "#FF9900",
    github: "https://github.com/aws",
    website: "https://aws.amazon.com"
  },
  {
    name: "Microsoft Azure",
    category: "Cloud",
    icon: "ri-microsoft-line",
    version: "Latest",
    description: "Enterprise cloud platform providing computing, analytics, AI, networking, and storage solutions.",
    company: "Microsoft",
    language: "Multiple",
    nodeColor: "#0078D4",
    github: "https://github.com/Azure",
    website: "https://azure.microsoft.com"
  },
  {
    name: "Google Cloud Platform",
    category: "Cloud",
    icon: "ri-google-line",
    version: "Latest",
    description: "Cloud platform delivering scalable infrastructure, machine learning, storage, and computing services.",
    company: "Google",
    language: "Multiple",
    nodeColor: "#4285F4",
    github: "https://github.com/GoogleCloudPlatform",
    website: "https://cloud.google.com"
  },
  {
    name: "Firebase",
    category: "Cloud",
    icon: "ri-fire-line",
    version: "Latest",
    description: "Backend-as-a-Service providing authentication, databases, hosting, storage, and cloud functions.",
    company: "Google",
    language: "Multiple",
    nodeColor: "#FFCA28",
    github: "https://github.com/firebase",
    website: "https://firebase.google.com"
  },
  {
    name: "Supabase",
    category: "Cloud",
    icon: "ri-cloud-line",
    version: "Latest",
    description: "Open-source backend platform with PostgreSQL, authentication, storage, and real-time APIs.",
    company: "Supabase Inc.",
    language: "TypeScript",
    nodeColor: "#3ECF8E",
    github: "https://github.com/supabase/supabase",
    website: "https://supabase.com"
  },
  {
    name: "Vercel",
    category: "Cloud",
    icon: "ri-rocket-line",
    version: "Latest",
    description: "Frontend deployment platform optimized for Next.js with global edge infrastructure.",
    company: "Vercel Inc.",
    language: "Multiple",
    nodeColor: "#000000",
    github: "https://github.com/vercel",
    website: "https://vercel.com"
  },
  {
    name: "Netlify",
    category: "Cloud",
    icon: "ri-global-line",
    version: "Latest",
    description: "Cloud platform for deploying modern web applications with serverless functions and hosting.",
    company: "Netlify Inc.",
    language: "Multiple",
    nodeColor: "#00C7B7",
    github: "https://github.com/netlify",
    website: "https://www.netlify.com"
  },
  {
    name: "Cloudflare",
    category: "Cloud",
    icon: "ri-cloud-windy-line",
    version: "Latest",
    description: "Global network providing CDN, DNS, security, serverless computing, and edge services.",
    company: "Cloudflare Inc.",
    language: "Multiple",
    nodeColor: "#F38020",
    github: "https://github.com/cloudflare",
    website: "https://www.cloudflare.com"
  },
  {
    name: "DigitalOcean",
    category: "Cloud",
    icon: "ri-drop-line",
    version: "Latest",
    description: "Simple cloud platform offering virtual machines, databases, storage, and Kubernetes services.",
    company: "DigitalOcean LLC",
    language: "Multiple",
    nodeColor: "#0080FF",
    github: "https://github.com/digitalocean",
    website: "https://www.digitalocean.com"
  },
  {
    name: "Heroku",
    category: "Cloud",
    icon: "ri-server-line",
    version: "Latest",
    description: "Platform-as-a-Service simplifying deployment, scaling, and management of web applications.",
    company: "Salesforce",
    language: "Multiple",
    nodeColor: "#430098",
    github: "https://github.com/heroku",
    website: "https://www.heroku.com"
  },
  {
    name: "Render",
    category: "Cloud",
    icon: "ri-layout-grid-line",
    version: "Latest",
    description: "Modern cloud platform for hosting web applications, APIs, databases, and static websites.",
    company: "Render Inc.",
    language: "Multiple",
    nodeColor: "#46E3B7",
    github: "https://github.com/render-oss",
    website: "https://render.com"
  },
  {
    name: "Railway",
    category: "Cloud",
    icon: "ri-train-line",
    version: "Latest",
    description: "Developer-friendly cloud platform for deploying applications, databases, and backend services quickly.",
    company: "Railway Corp.",
    language: "Multiple",
    nodeColor: "#0B0D0E",
    github: "https://github.com/railwayapp",
    website: "https://railway.app"
  },
  {
    name: "Fly.io",
    category: "Cloud",
    icon: "ri-flight-takeoff-line",
    version: "Latest",
    description: "Edge cloud platform running applications close to users with global infrastructure.",
    company: "Fly.io Inc.",
    language: "Go",
    nodeColor: "#8B5CF6",
    github: "https://github.com/superfly",
    website: "https://fly.io"
  },
  {
    name: "Cloudinary",
    category: "Cloud",
    icon: "ri-image-line",
    version: "Latest",
    description: "Cloud service for image and video storage, optimization, transformation, and delivery.",
    company: "Cloudinary Ltd.",
    language: "Multiple",
    nodeColor: "#3448C5",
    github: "https://github.com/cloudinary",
    website: "https://cloudinary.com"
  },
  {
    name: "MongoDB Atlas",
    category: "Cloud",
    icon: "ri-database-2-line",
    version: "Latest",
    description: "Fully managed MongoDB cloud database with automated scaling, backups, and monitoring.",
    company: "MongoDB Inc.",
    language: "C++",
    nodeColor: "#47A248",
    github: "https://github.com/mongodb/mongo",
    website: "https://www.mongodb.com/atlas"
  },
  {
    name: "PlanetScale",
    category: "Cloud",
    icon: "ri-planet-line",
    version: "Latest",
    description: "Serverless MySQL cloud platform offering automatic scaling, branching, and high availability.",
    company: "PlanetScale Inc.",
    language: "Go",
    nodeColor: "#000000",
    github: "https://github.com/planetscale",
    website: "https://planetscale.com"
  },
  {
    name: "Oracle Cloud",
    category: "Cloud",
    icon: "ri-building-line",
    version: "Latest",
    description: "Enterprise cloud platform providing databases, infrastructure, AI, and business application services.",
    company: "Oracle",
    language: "Multiple",
    nodeColor: "#F80000",
    github: "https://github.com/oracle",
    website: "https://www.oracle.com/cloud/"
  },
  {
    name: "IBM Cloud",
    category: "Cloud",
    icon: "ri-cpu-line",
    version: "Latest",
    description: "Cloud platform delivering AI, containers, virtualization, storage, and enterprise computing services.",
    company: "IBM",
    language: "Multiple",
    nodeColor: "#1261FE",
    github: "https://github.com/IBM",
    website: "https://www.ibm.com/cloud"
  },
  {
    name: "Alibaba Cloud",
    category: "Cloud",
    icon: "ri-cloud-fill",
    version: "Latest",
    description: "Global cloud computing platform offering infrastructure, networking, AI, and security services.",
    company: "Alibaba Group",
    language: "Multiple",
    nodeColor: "#FF6A00",
    github: "https://github.com/aliyun",
    website: "https://www.alibabacloud.com"
  },
  {
    name: "Linode",
    category: "Cloud",
    icon: "ri-hard-drive-2-line",
    version: "Latest",
    description: "Cloud infrastructure provider offering virtual servers, storage, networking, and Kubernetes solutions.",
    company: "Akamai",
    language: "Multiple",
    nodeColor: "#00A95C",
    github: "https://github.com/linode",
    website: "https://www.linode.com"
  },

  {
    name: "OpenAI",
    category: "AI",
    icon: "ri-openai-fill",
    version: "Latest",
    description: "Industry-leading AI platform offering powerful language, vision, and reasoning models through APIs.",
    company: "OpenAI",
    language: "Python",
    nodeColor: "#412991",
    github: "https://github.com/openai",
    website: "https://openai.com"
  },
  {
    name: "Google Gemini",
    category: "AI",
    icon: "ri-google-line",
    version: "2.5",
    description: "Google's multimodal AI model supporting text, images, code generation, and reasoning tasks.",
    company: "Google DeepMind",
    language: "Python",
    nodeColor: "#4285F4",
    github: "https://github.com/google-gemini",
    website: "https://deepmind.google/technologies/gemini/"
  },
  {
    name: "Claude",
    category: "AI",
    icon: "ri-robot-2-line",
    version: "4",
    description: "Anthropic's AI assistant designed for reasoning, coding, analysis, and safe conversations.",
    company: "Anthropic",
    language: "Python",
    nodeColor: "#D97757",
    github: "https://github.com/anthropics",
    website: "https://claude.ai"
  },
  {
    name: "Llama",
    category: "AI",
    icon: "ri-meta-line",
    version: "4",
    description: "Meta's open-weight language model family for building customizable AI-powered applications.",
    company: "Meta",
    language: "Python",
    nodeColor: "#0668E1",
    github: "https://github.com/meta-llama",
    website: "https://llama.meta.com"
  },
  {
    name: "Mistral AI",
    category: "AI",
    icon: "ri-brain-line",
    version: "Latest",
    description: "Efficient open-weight language models optimized for high performance and enterprise AI workloads.",
    company: "Mistral AI",
    language: "Python",
    nodeColor: "#FF7000",
    github: "https://github.com/mistralai",
    website: "https://mistral.ai"
  },
  {
    name: "DeepSeek",
    category: "AI",
    icon: "ri-search-eye-line",
    version: "Latest",
    description: "Advanced reasoning and coding models delivering strong performance across programming tasks.",
    company: "DeepSeek AI",
    language: "Python",
    nodeColor: "#4D6BFE",
    github: "https://github.com/deepseek-ai",
    website: "https://www.deepseek.com"
  },
  {
    name: "Grok",
    category: "AI",
    icon: "ri-flashlight-line",
    version: "4",
    description: "AI assistant from xAI designed for coding, reasoning, and real-time information access.",
    company: "xAI",
    language: "Python",
    nodeColor: "#000000",
    github: "https://github.com/xai-org",
    website: "https://x.ai"
  },
  {
    name: "Hugging Face",
    category: "AI",
    icon: "ri-community-line",
    version: "Latest",
    description: "Open AI platform providing thousands of pretrained models, datasets, and machine learning tools.",
    company: "Hugging Face Inc.",
    language: "Python",
    nodeColor: "#FFD21E",
    github: "https://github.com/huggingface",
    website: "https://huggingface.co"
  },
  {
    name: "LangChain",
    category: "AI",
    icon: "ri-links-line",
    version: "1.0",
    description: "Framework for building AI applications using prompts, tools, memory, and language models.",
    company: "LangChain Inc.",
    language: "Python",
    nodeColor: "#1C3C3C",
    github: "https://github.com/langchain-ai/langchain",
    website: "https://www.langchain.com"
  },
  {
    name: "LlamaIndex",
    category: "AI",
    icon: "ri-node-tree",
    version: "0.12",
    description: "Framework connecting language models with external data for intelligent retrieval applications.",
    company: "LlamaIndex Inc.",
    language: "Python",
    nodeColor: "#3D0FA3",
    github: "https://github.com/run-llama/llama_index",
    website: "https://www.llamaindex.ai"
  },
  {
    name: "CrewAI",
    category: "AI",
    icon: "ri-team-line",
    version: "Latest",
    description: "Framework for orchestrating collaborative AI agents working together on complex tasks.",
    company: "CrewAI Inc.",
    language: "Python",
    nodeColor: "#FF5A1F",
    github: "https://github.com/crewAIInc/crewAI",
    website: "https://www.crewai.com"
  },
  {
    name: "AutoGen",
    category: "AI",
    icon: "ri-chat-ai-line",
    version: "Latest",
    description: "Microsoft framework enabling multiple AI agents to communicate and solve complex workflows.",
    company: "Microsoft",
    language: "Python",
    nodeColor: "#0078D4",
    github: "https://github.com/microsoft/autogen",
    website: "https://microsoft.github.io/autogen/"
  },
  {
    name: "TensorFlow",
    category: "AI",
    icon: "ri-cpu-line",
    version: "2.19",
    description: "Google's machine learning framework for training and deploying deep learning models efficiently.",
    company: "Google",
    language: "C++/Python",
    nodeColor: "#FF6F00",
    github: "https://github.com/tensorflow/tensorflow",
    website: "https://www.tensorflow.org"
  },
  {
    name: "PyTorch",
    category: "AI",
    icon: "ri-fire-line",
    version: "2.8",
    description: "Popular deep learning framework widely used for AI research and production applications.",
    company: "Meta",
    language: "Python",
    nodeColor: "#EE4C2C",
    github: "https://github.com/pytorch/pytorch",
    website: "https://pytorch.org"
  },
  {
    name: "Keras",
    category: "AI",
    icon: "ri-stack-line",
    version: "3",
    description: "High-level deep learning API simplifying neural network development with TensorFlow backend.",
    company: "Google",
    language: "Python",
    nodeColor: "#D00000",
    github: "https://github.com/keras-team/keras",
    website: "https://keras.io"
  },
  {
    name: "Scikit-learn",
    category: "AI",
    icon: "ri-bar-chart-box-line",
    version: "1.7",
    description: "Machine learning library offering algorithms for classification, regression, clustering, and preprocessing.",
    company: "Scikit-learn Org",
    language: "Python",
    nodeColor: "#F7931E",
    github: "https://github.com/scikit-learn/scikit-learn",
    website: "https://scikit-learn.org"
  },
  {
    name: "PandasAI",
    category: "AI",
    icon: "ri-table-line",
    version: "Latest",
    description: "AI framework enabling natural language conversations with structured data and dataframes.",
    company: "PandasAI Inc.",
    language: "Python",
    nodeColor: "#10B981",
    github: "https://github.com/Sinaptik-AI/pandas-ai",
    website: "https://pandas-ai.com"
  },
  {
    name: "Ollama",
    category: "AI",
    icon: "ri-computer-line",
    version: "Latest",
    description: "Run powerful large language models locally with simple installation and management tools.",
    company: "Ollama Inc.",
    language: "Go",
    nodeColor: "#000000",
    github: "https://github.com/ollama/ollama",
    website: "https://ollama.com"
  },
  {
    name: "Haystack",
    category: "AI",
    icon: "ri-search-line",
    version: "2",
    description: "Framework for building retrieval-augmented generation pipelines and intelligent search applications.",
    company: "deepset",
    language: "Python",
    nodeColor: "#02BE6E",
    github: "https://github.com/deepset-ai/haystack",
    website: "https://haystack.deepset.ai"
  },
  {
    name: "MLflow",
    category: "AI",
    icon: "ri-line-chart-line",
    version: "3",
    description: "Open-source platform for managing machine learning experiments, models, and deployment workflows.",
    company: "Databricks",
    language: "Python",
    nodeColor: "#0194E2",
    github: "https://github.com/mlflow/mlflow",
    website: "https://mlflow.org"
  }

];

let techContainer = document.querySelector(".tech-container");
const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

function renderCards(list) {
  techContainer.innerHTML = "";

  list.forEach(tech => {
    const card = document.createElement("div");
    card.classList.add("tech-card");
    card.dataset.nodeColor = tech.nodeColor || "#3b82f6";
    card.dataset.techIndex = technologies.indexOf(tech);
    card.innerHTML = `
            <i class="${tech.icon}"></i>
            <h2>${tech.name}</h2>
            <h3>${tech.category}</h3>
            <p>${tech.description}</p>
            <h4>${tech.version}</h4>
            <button>Add Node</button>
        `;
    techContainer.appendChild(card);

    if (!isTouchDevice) {
      card.addEventListener("mouseenter", () => {
        card.style.borderColor = "#0b4282";
      });
      card.addEventListener("mouseleave", () => {
        card.style.borderColor = "transparent";
      });
    }
  });
}

renderCards(technologies);

let canvas = document.querySelector(".canvas-inner");
let svg = document.querySelector("#connections");
let selectedNode = null;
let connections = [];
let allNodes = [];
let infoPanel = document.querySelector("#info");
let infoCloseBtn = document.querySelector(".info-close");

// ── INFO PANEL ──
function showInfo(techData) {
  if (!techData || !techData.name) return;

  infoPanel.querySelector(".info-nav h1").textContent = techData.name || "";
  infoPanel.querySelector(".info-nav h2").textContent = techData.category || "";
  infoPanel.querySelector(".version h4").textContent = techData.version || "";
  infoPanel.querySelector(".company h4").textContent = techData.company || "";
  infoPanel.querySelector(".language h4").textContent = techData.language || "";
  infoPanel.querySelector(".description p").textContent = techData.description || "";

  infoPanel.querySelector(".website").onclick = () => {
    if (techData.website) window.open(techData.website, "_blank");
  };
  infoPanel.querySelector(".repository").onclick = () => {
    if (techData.github) window.open(techData.github, "_blank");
  };

  infoPanel.style.opacity = "0";
  infoPanel.style.transform = "translateX(100%)";
  infoPanel.style.display = "block";
  infoPanel.style.transition = "transform 0.4s ease, opacity 0.4s ease";
  infoPanel.classList.add("is-open");

  // trigger animation on next frame
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      infoPanel.style.opacity = "1";
      infoPanel.style.transform = "translateX(0)";
    });
  });
}

function hideInfo() {
  infoPanel.style.opacity = "0";
  infoPanel.style.transform = "translateX(100%)";
  infoPanel.classList.remove("is-open");
}

if (infoCloseBtn) {
  infoCloseBtn.addEventListener("click", (ev) => {
    ev.stopPropagation();
    if (selectedNode) {
      selectedNode.style.outline = "none";
      selectedNode = null;
    }
    hideInfo();
  });
}

// ── SAVE ──
function saveCanvas() {
  const nodeData = allNodes.map(n => ({
    id: n.id,
    name: n.name,
    icon: n.icon,
    nodeColor: n.nodeColor,
    techData: n.techData,
    left: n.el.style.left,
    top: n.el.style.top
  }));
  const connectionData = connections.map(c => ({
    fromId: c.from.dataset.id,
    toId: c.to.dataset.id
  }));
  localStorage.setItem("canvasNodes", JSON.stringify(nodeData));
  localStorage.setItem("canvasConnections", JSON.stringify(connectionData));
}

// ── CREATE NODE ──
function createNode(name, icon, left, top, id, nodeColor = "#3b82f6", techData = {}) {
  let node = document.createElement("div");
  node.classList.add("flow-node");
  node.dataset.id = id;
  node.innerHTML = `
        <button class="node-delete">&times;</button>
        <div class="node-top">
            <i class="${icon}" style="color:${nodeColor}"></i>
            <span class="node-category">${techData.category || "TECH"}</span>
        </div>
        <h3>${name}</h3>
        <div class="node-appearance">
            <span class="appearance-label">NODE APPEARANCE</span>
            <div class="color-select">
                <span class="color-dot" style="background:${nodeColor}"></span>
                <select class="color-picker">
                    <option value="#3b82f6">React Blue</option>
                    <option value="#10b981">Emerald Green</option>
                    <option value="#f59e0b">Amber</option>
                    <option value="#ef4444">Red</option>
                    <option value="#8b5cf6">Purple</option>
                    <option value="#ec4899">Pink</option>
                    <option value="#14b8a6">Teal</option>
                    <option value="#f97316">Orange</option>
                </select>
            </div>
        </div>
        <div class="node-status">
            <p>PORT: 3000</p>
            <span class="status-dot"></span>
        </div>
    `;
  canvas.appendChild(node);

  node.style.position = "absolute";
  node.style.left = left;
  node.style.top = top;
  node.style.cursor = "grab";
  node.style.border = `1px solid ${nodeColor}`;
  node.style.touchAction = "none";

  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;
  let didDrag = false;

  function dragStart(clientX, clientY) {
    isDragging = true;
    didDrag = false;
    offsetX = clientX - node.offsetLeft + canvas.parentElement.scrollLeft;
    offsetY = clientY - node.offsetTop + canvas.parentElement.scrollTop;
    node.style.cursor = "grabbing";
    node.style.zIndex = 1000;
  }

  function dragMove(clientX, clientY) {
    if (!isDragging) return;
    didDrag = true;
    node.style.left = (clientX - offsetX + canvas.parentElement.scrollLeft) + "px";
    node.style.top = (clientY - offsetY + canvas.parentElement.scrollTop) + "px";
    updateAllPaths();
  }

  function dragEnd() {
    if (isDragging && didDrag) saveCanvas();
    isDragging = false;
    node.style.cursor = "grab";
  }

  // Mouse events (desktop)
  node.addEventListener("mousedown", (ev) => {
    dragStart(ev.clientX, ev.clientY);
  });

  document.addEventListener("mousemove", (ev) => {
    dragMove(ev.clientX, ev.clientY);
  });

  document.addEventListener("mouseup", dragEnd);

  // Touch events (mobile/tablet)
  node.addEventListener("touchstart", (ev) => {
    const touch = ev.touches[0];
    dragStart(touch.clientX, touch.clientY);
  }, { passive: true });

  document.addEventListener("touchmove", (ev) => {
    if (!isDragging) return;
    const touch = ev.touches[0];
    dragMove(touch.clientX, touch.clientY);
  }, { passive: true });

  document.addEventListener("touchend", dragEnd);

  // ── CLICK TO SELECT / CONNECT / SHOW INFO ──
  node.addEventListener("click", (ev) => {
    ev.stopPropagation();
    if (didDrag) return;

    if (!selectedNode) {
      selectedNode = node;
      node.style.outline = "2px solid #3b82f6";

      // show info panel
      let entry = allNodes.find(n => n.el === node);
      if (entry) showInfo(entry.techData);

    } else if (selectedNode === node) {
      selectedNode.style.outline = "none";
      selectedNode = null;
      hideInfo();
    } else {
      createConnection(selectedNode, node);
      selectedNode.style.outline = "none";
      selectedNode = null;
      saveCanvas();
    }
  });

  // ── DELETE ──
  node.querySelector(".node-delete").addEventListener("click", (ev) => {
    ev.stopPropagation();

    connections = connections.filter(conn => {
      if (conn.from === node || conn.to === node) {
        conn.path.remove();
        return false;
      }
      return true;
    });

    if (selectedNode === node) {
      selectedNode = null;
      hideInfo();
    }

    allNodes = allNodes.filter(n => n.el !== node);
    node.remove();
    saveCanvas();
  });

  // ── COLOR PICKER ──
  const colorPicker = node.querySelector(".color-picker");
  const colorDot = node.querySelector(".color-dot");

  colorPicker.value = nodeColor;

  colorPicker.addEventListener("change", (ev) => {
    ev.stopPropagation();
    let newColor = colorPicker.value;
    node.style.borderColor = newColor;
    node.querySelector(".node-top i").style.color = newColor;
    colorDot.style.background = newColor;

    let entry = allNodes.find(n => n.el === node);
    if (entry) entry.nodeColor = newColor;
    saveCanvas();
  });

  allNodes.push({ id, name, icon, nodeColor, techData, el: node });

  return node;
}

// ── CONNECTIONS ──
function createConnection(nodeA, nodeB) {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("stroke", "#3b82f6");
  path.setAttribute("stroke-width", "2");
  path.setAttribute("fill", "none");
  svg.appendChild(path);

  connections.push({ from: nodeA, to: nodeB, path: path });
  updatePath(nodeA, nodeB, path);
}

function updatePath(nodeA, nodeB, path) {
  let x1 = nodeA.offsetLeft + nodeA.offsetWidth;
  let y1 = nodeA.offsetTop + nodeA.offsetHeight / 2;
  let x2 = nodeB.offsetLeft;
  let y2 = nodeB.offsetTop + nodeB.offsetHeight / 2;
  let midX = (x1 + x2) / 2;
  let d = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
  path.setAttribute("d", d);
}

function updateAllPaths() {
  connections.forEach(conn => updatePath(conn.from, conn.to, conn.path));
}

// ── ADD NODE CLICK ──
document.querySelector(".tech-container").addEventListener("click", function (e) {
  if (e.target.tagName === "BUTTON") {
    let card = e.target.closest(".tech-card");
    let name = card.querySelector("h2").textContent;
    let icon = card.querySelector("i").className;
    let nodeColor = card.dataset.nodeColor;
    let techIndex = card.dataset.techIndex;
    let techData = technologies[techIndex];

    let id = "node-" + Date.now();
    let left = (100 + Math.random() * 600) + "px";
    let top = (100 + Math.random() * 400) + "px";

    createNode(name, icon, left, top, id, nodeColor, techData);
    saveCanvas();
  }
});

// ── LOAD SAVED CANVAS ON PAGE LOAD ──
window.addEventListener("DOMContentLoaded", () => {
  const savedNodes = JSON.parse(localStorage.getItem("canvasNodes") || "[]");
  const savedConnections = JSON.parse(localStorage.getItem("canvasConnections") || "[]");

  savedNodes.forEach(n => {
    createNode(n.name, n.icon, n.left, n.top, n.id, n.nodeColor, n.techData);
  });

  savedConnections.forEach(c => {
    let fromNode = allNodes.find(n => n.id === c.fromId)?.el;
    let toNode = allNodes.find(n => n.id === c.toId)?.el;
    if (fromNode && toNode) {
      createConnection(fromNode, toNode);
    }
  });
});

// ── FILTER BUTTONS ──
document.querySelector(".tech-buttons").addEventListener("click", function (e) {
  if (e.target.tagName !== "BUTTON") return;

  let selected = e.target.textContent.trim();

  if (selected === "All Assets") {
    renderCards(technologies);
  } else {
    let filtered = technologies.filter(
      tech => tech.category.toLowerCase() === selected.toLowerCase()
    );
    renderCards(filtered);
  }
});

// ── CLICK CANVAS TO DESELECT ──
canvas.addEventListener("click", () => {
  if (selectedNode) {
    selectedNode.style.outline = "none";
    selectedNode = null;
    hideInfo();
  }
});

if (window.gsap) {
  gsap.from("#info", {
    opacity: 0,
    duration: 2,
    x: 100,
    delay: 1,
  });
}

let deployBtn = document.querySelector(".deploy");
let isDeploying = false;

deployBtn.addEventListener("click", function () {
  if (isDeploying) {
    exitPresentation();
    return;
  }
  enterPresentation();
});

function enterPresentation() {
  isDeploying = true;

  // hide navbar and search page
  document.querySelector(".navbar").style.opacity = "0";
  document.querySelector(".navbar").style.pointerEvents = "none";
  document.querySelector("#search-page").style.display = "none";
  document.querySelector("#info").style.display = "none";

  // make canvas fullscreen
  document.querySelector("#page1").style.position = "fixed";
  document.querySelector("#page1").style.top = "0";
  document.querySelector("#page1").style.left = "0";
  document.querySelector("#page1").style.width = "100vw";
  document.querySelector("#page1").style.height = "100vh";
  document.querySelector("#page1").style.zIndex = "9999";
  document.querySelector("#page1").style.background = "#000";

  // show exit hint
  let hint = document.createElement("div");
  hint.id = "present-hint";
  hint.textContent = isTouchDevice ? "Tap Exit to leave presentation" : "Press ESC or click Deploy to exit";
  hint.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        background: #1a1a1a;
        color: #6b7280;
        padding: 10px 24px;
        border-radius: 30px;
        font-size: 0.85rem;
        letter-spacing: 1px;
        z-index: 99999;
        border: 1px solid #2a2a2a;
        opacity: 1;
        transition: opacity 1s ease;
        max-width: 90vw;
        text-align: center;
        white-space: nowrap;
    `;
  document.body.appendChild(hint);

  // fade hint out after 3 seconds
  setTimeout(() => { hint.style.opacity = "0"; }, 3000);

  deployBtn.classList.add("active");
  deployBtn.textContent = "Exit";
}

function exitPresentation() {
  isDeploying = false;

  document.querySelector(".navbar").style.opacity = "1";
  document.querySelector(".navbar").style.pointerEvents = "auto";
  document.querySelector("#search-page").style.display = "block";

  document.querySelector("#page1").style.position = "";
  document.querySelector("#page1").style.top = "";
  document.querySelector("#page1").style.left = "";
  document.querySelector("#page1").style.width = "";
  document.querySelector("#page1").style.height = "";
  document.querySelector("#page1").style.zIndex = "";
  document.querySelector("#page1").style.background = "";

  let hint = document.querySelector("#present-hint");
  if (hint) hint.remove();

  deployBtn.classList.remove("active");
  deployBtn.textContent = "Deploy";
}

// ESC key to exit
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && isDeploying) {
    exitPresentation();
  }
});
