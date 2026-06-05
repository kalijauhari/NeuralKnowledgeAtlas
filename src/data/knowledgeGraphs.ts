export interface TechNode {
  id: string;
  label: string;
  category: 'prerequisite' | 'core' | 'related' | 'advanced' | 'alternative';
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  description: string;
  whyItMatters: string;
  prerequisites: string[];
  relatedTools: string[];
  nextTopics: string[];
}

export interface KnowledgeGraph {
  id: string;
  name: string;
  description: string;
  nodes: TechNode[];
  edges: Array<{ from: string; to: string; type: string }>;
}

export const knowledgeGraphs: Record<string, KnowledgeGraph> = {
  kubernetes: {
    id: 'kubernetes',
    name: 'Kubernetes',
    description: 'Container orchestration platform for automating deployment, scaling, and management of containerized applications.',
    nodes: [
      {
        id: 'linux',
        label: 'Linux',
        category: 'prerequisite',
        difficulty: 'beginner',
        description: 'Open-source operating system and foundation for containerization',
        whyItMatters: 'Understanding Linux is essential as containers run on Linux kernels',
        prerequisites: [],
        relatedTools: ['Ubuntu', 'CentOS', 'RHEL'],
        nextTopics: ['containers', 'bash-scripting']
      },
      {
        id: 'containers',
        label: 'Containers',
        category: 'prerequisite',
        difficulty: 'intermediate',
        description: 'Lightweight, standalone executable packages that include everything needed to run software',
        whyItMatters: 'Containers are the fundamental unit that Kubernetes orchestrates',
        prerequisites: ['linux'],
        relatedTools: ['Docker', 'Podman', 'containerd'],
        nextTopics: ['docker']
      },
      {
        id: 'docker',
        label: 'Docker',
        category: 'prerequisite',
        difficulty: 'intermediate',
        description: 'Platform for developing, shipping, and running applications in containers',
        whyItMatters: 'Docker is the most popular containerization tool and a prerequisite for Kubernetes',
        prerequisites: ['containers', 'linux'],
        relatedTools: ['Docker Compose', 'Docker Swarm', 'Podman'],
        nextTopics: ['kubernetes']
      },
      {
        id: 'kubernetes',
        label: 'Kubernetes',
        category: 'core',
        difficulty: 'advanced',
        description: 'Production-grade container orchestration system for automating deployment, scaling, and management',
        whyItMatters: 'Industry standard for container orchestration in cloud-native applications',
        prerequisites: ['docker', 'containers', 'linux'],
        relatedTools: ['kubectl', 'Helm', 'Kustomize'],
        nextTopics: ['openshift', 'service-mesh', 'helm']
      },
      {
        id: 'helm',
        label: 'Helm',
        category: 'related',
        difficulty: 'advanced',
        description: 'Package manager for Kubernetes applications',
        whyItMatters: 'Simplifies deployment and management of complex Kubernetes applications',
        prerequisites: ['kubernetes'],
        relatedTools: ['Kustomize', 'ArgoCD'],
        nextTopics: ['gitops']
      },
      {
        id: 'openshift',
        label: 'OpenShift',
        category: 'advanced',
        difficulty: 'advanced',
        description: 'Enterprise Kubernetes platform with additional developer and operational tools',
        whyItMatters: 'Adds enterprise features, security, and developer experience on top of Kubernetes',
        prerequisites: ['kubernetes'],
        relatedTools: ['Red Hat OpenShift', 'OKD'],
        nextTopics: ['service-mesh']
      },
      {
        id: 'service-mesh',
        label: 'Service Mesh',
        category: 'advanced',
        difficulty: 'expert',
        description: 'Infrastructure layer for handling service-to-service communication',
        whyItMatters: 'Provides observability, security, and traffic management for microservices',
        prerequisites: ['kubernetes', 'microservices'],
        relatedTools: ['Istio', 'Linkerd', 'Consul'],
        nextTopics: ['istio']
      },
      {
        id: 'istio',
        label: 'Istio',
        category: 'advanced',
        difficulty: 'expert',
        description: 'Open-source service mesh platform',
        whyItMatters: 'Industry-leading service mesh for complex microservices architectures',
        prerequisites: ['service-mesh', 'kubernetes'],
        relatedTools: ['Envoy', 'Linkerd'],
        nextTopics: ['multi-cluster']
      },
      {
        id: 'multi-cluster',
        label: 'Multi-Cluster Architecture',
        category: 'advanced',
        difficulty: 'expert',
        description: 'Managing multiple Kubernetes clusters across regions and clouds',
        whyItMatters: 'Essential for high availability, disaster recovery, and global deployments',
        prerequisites: ['kubernetes', 'istio'],
        relatedTools: ['Rancher', 'KubeFed', 'Anthos'],
        nextTopics: []
      },
      {
        id: 'docker-swarm',
        label: 'Docker Swarm',
        category: 'alternative',
        difficulty: 'intermediate',
        description: 'Docker\'s native clustering and orchestration solution',
        whyItMatters: 'Simpler alternative to Kubernetes for smaller deployments',
        prerequisites: ['docker'],
        relatedTools: ['Docker', 'Portainer'],
        nextTopics: []
      }
    ],
    edges: [
      { from: 'linux', to: 'containers', type: 'prerequisite' },
      { from: 'containers', to: 'docker', type: 'prerequisite' },
      { from: 'docker', to: 'kubernetes', type: 'prerequisite' },
      { from: 'kubernetes', to: 'helm', type: 'related' },
      { from: 'kubernetes', to: 'openshift', type: 'advanced' },
      { from: 'kubernetes', to: 'service-mesh', type: 'advanced' },
      { from: 'service-mesh', to: 'istio', type: 'advanced' },
      { from: 'istio', to: 'multi-cluster', type: 'advanced' },
      { from: 'docker', to: 'docker-swarm', type: 'alternative' }
    ]
  },
  react: {
    id: 'react',
    name: 'React',
    description: 'A JavaScript library for building user interfaces with component-based architecture.',
    nodes: [
      {
        id: 'html-css',
        label: 'HTML & CSS',
        category: 'prerequisite',
        difficulty: 'beginner',
        description: 'Fundamental web technologies for structure and styling',
        whyItMatters: 'Essential foundation for any web development',
        prerequisites: [],
        relatedTools: ['HTML5', 'CSS3', 'Sass'],
        nextTopics: ['javascript']
      },
      {
        id: 'javascript',
        label: 'JavaScript',
        category: 'prerequisite',
        difficulty: 'intermediate',
        description: 'Programming language for web interactivity',
        whyItMatters: 'React is built on JavaScript - you need strong JS fundamentals',
        prerequisites: ['html-css'],
        relatedTools: ['ES6+', 'TypeScript'],
        nextTopics: ['react']
      },
      {
        id: 'react',
        label: 'React',
        category: 'core',
        difficulty: 'intermediate',
        description: 'Component-based library for building user interfaces',
        whyItMatters: 'Most popular frontend library, used by Facebook, Netflix, Airbnb',
        prerequisites: ['javascript', 'html-css'],
        relatedTools: ['Create React App', 'Vite'],
        nextTopics: ['react-hooks', 'react-router', 'state-management']
      },
      {
        id: 'react-hooks',
        label: 'React Hooks',
        category: 'related',
        difficulty: 'intermediate',
        description: 'Functions that let you use state and lifecycle features in functional components',
        whyItMatters: 'Modern way to write React components with cleaner code',
        prerequisites: ['react'],
        relatedTools: ['useState', 'useEffect', 'useContext'],
        nextTopics: ['custom-hooks']
      },
      {
        id: 'react-router',
        label: 'React Router',
        category: 'related',
        difficulty: 'intermediate',
        description: 'Declarative routing for React applications',
        whyItMatters: 'Essential for building multi-page React applications',
        prerequisites: ['react'],
        relatedTools: ['React Router DOM', 'TanStack Router'],
        nextTopics: ['spa']
      },
      {
        id: 'state-management',
        label: 'State Management',
        category: 'related',
        difficulty: 'advanced',
        description: 'Managing application state across components',
        whyItMatters: 'Critical for complex applications with shared state',
        prerequisites: ['react', 'react-hooks'],
        relatedTools: ['Redux', 'Zustand', 'Jotai', 'Context API'],
        nextTopics: ['redux']
      },
      {
        id: 'redux',
        label: 'Redux',
        category: 'advanced',
        difficulty: 'advanced',
        description: 'Predictable state container for JavaScript apps',
        whyItMatters: 'Industry standard for complex state management',
        prerequisites: ['state-management', 'react'],
        relatedTools: ['Redux Toolkit', 'Redux Saga', 'Redux Thunk'],
        nextTopics: []
      },
      {
        id: 'nextjs',
        label: 'Next.js',
        category: 'advanced',
        difficulty: 'advanced',
        description: 'React framework with server-side rendering and static generation',
        whyItMatters: 'Production-ready framework with built-in optimization and routing',
        prerequisites: ['react', 'react-router'],
        relatedTools: ['Vercel', 'App Router', 'API Routes'],
        nextTopics: ['ssr', 'ssg']
      },
      {
        id: 'vue',
        label: 'Vue.js',
        category: 'alternative',
        difficulty: 'intermediate',
        description: 'Progressive JavaScript framework for building UIs',
        whyItMatters: 'Popular alternative to React with simpler learning curve',
        prerequisites: ['javascript', 'html-css'],
        relatedTools: ['Vuex', 'Vue Router', 'Nuxt.js'],
        nextTopics: []
      },
      {
        id: 'angular',
        label: 'Angular',
        category: 'alternative',
        difficulty: 'advanced',
        description: 'Full-featured TypeScript framework by Google',
        whyItMatters: 'Enterprise-grade framework with comprehensive tooling',
        prerequisites: ['javascript', 'typescript'],
        relatedTools: ['RxJS', 'Angular CLI', 'NgRx'],
        nextTopics: []
      }
    ],
    edges: [
      { from: 'html-css', to: 'javascript', type: 'prerequisite' },
      { from: 'javascript', to: 'react', type: 'prerequisite' },
      { from: 'react', to: 'react-hooks', type: 'related' },
      { from: 'react', to: 'react-router', type: 'related' },
      { from: 'react', to: 'state-management', type: 'related' },
      { from: 'state-management', to: 'redux', type: 'advanced' },
      { from: 'react', to: 'nextjs', type: 'advanced' },
      { from: 'javascript', to: 'vue', type: 'alternative' },
      { from: 'javascript', to: 'angular', type: 'alternative' }
    ]
  },
  aws: {
    id: 'aws',
    name: 'AWS',
    description: 'Amazon Web Services - comprehensive cloud computing platform offering 200+ services.',
    nodes: [
      {
        id: 'cloud-basics',
        label: 'Cloud Computing Basics',
        category: 'prerequisite',
        difficulty: 'beginner',
        description: 'Understanding cloud computing concepts and models',
        whyItMatters: 'Foundation for understanding cloud services and architecture',
        prerequisites: [],
        relatedTools: ['IaaS', 'PaaS', 'SaaS'],
        nextTopics: ['aws']
      },
      {
        id: 'networking',
        label: 'Networking Fundamentals',
        category: 'prerequisite',
        difficulty: 'intermediate',
        description: 'TCP/IP, DNS, HTTP, and network security basics',
        whyItMatters: 'Essential for configuring cloud infrastructure and security',
        prerequisites: [],
        relatedTools: ['VPC', 'Subnets', 'Load Balancers'],
        nextTopics: ['aws']
      },
      {
        id: 'aws',
        label: 'AWS',
        category: 'core',
        difficulty: 'intermediate',
        description: 'Amazon Web Services cloud platform',
        whyItMatters: 'Market leader in cloud computing with 32% market share',
        prerequisites: ['cloud-basics', 'networking'],
        relatedTools: ['AWS Console', 'AWS CLI', 'CloudFormation'],
        nextTopics: ['ec2', 's3', 'lambda']
      },
      {
        id: 'ec2',
        label: 'EC2',
        category: 'related',
        difficulty: 'intermediate',
        description: 'Elastic Compute Cloud - virtual servers in the cloud',
        whyItMatters: 'Core compute service for running applications',
        prerequisites: ['aws'],
        relatedTools: ['Auto Scaling', 'ELB', 'AMI'],
        nextTopics: ['ecs', 'eks']
      },
      {
        id: 's3',
        label: 'S3',
        category: 'related',
        difficulty: 'intermediate',
        description: 'Simple Storage Service - object storage',
        whyItMatters: 'Industry-standard object storage with 99.999999999% durability',
        prerequisites: ['aws'],
        relatedTools: ['CloudFront', 'Glacier', 'Storage Gateway'],
        nextTopics: ['cloudfront']
      },
      {
        id: 'lambda',
        label: 'Lambda',
        category: 'related',
        difficulty: 'intermediate',
        description: 'Serverless compute service',
        whyItMatters: 'Run code without managing servers, pay only for compute time',
        prerequisites: ['aws'],
        relatedTools: ['API Gateway', 'Step Functions', 'EventBridge'],
        nextTopics: ['serverless']
      },
      {
        id: 'rds',
        label: 'RDS',
        category: 'related',
        difficulty: 'intermediate',
        description: 'Relational Database Service',
        whyItMatters: 'Managed database service supporting multiple engines',
        prerequisites: ['aws'],
        relatedTools: ['Aurora', 'PostgreSQL', 'MySQL'],
        nextTopics: ['dynamodb']
      },
      {
        id: 'eks',
        label: 'EKS',
        category: 'advanced',
        difficulty: 'advanced',
        description: 'Elastic Kubernetes Service',
        whyItMatters: 'Managed Kubernetes service for container orchestration',
        prerequisites: ['aws', 'kubernetes'],
        relatedTools: ['kubectl', 'Helm', 'Fargate'],
        nextTopics: []
      },
      {
        id: 'azure',
        label: 'Azure',
        category: 'alternative',
        difficulty: 'intermediate',
        description: 'Microsoft\'s cloud computing platform',
        whyItMatters: 'Second largest cloud provider, strong enterprise integration',
        prerequisites: ['cloud-basics'],
        relatedTools: ['Azure Portal', 'Azure CLI', 'ARM Templates'],
        nextTopics: []
      },
      {
        id: 'gcp',
        label: 'Google Cloud',
        category: 'alternative',
        difficulty: 'intermediate',
        description: 'Google\'s cloud computing platform',
        whyItMatters: 'Strong in data analytics and machine learning',
        prerequisites: ['cloud-basics'],
        relatedTools: ['GCP Console', 'gcloud', 'BigQuery'],
        nextTopics: []
      }
    ],
    edges: [
      { from: 'cloud-basics', to: 'aws', type: 'prerequisite' },
      { from: 'networking', to: 'aws', type: 'prerequisite' },
      { from: 'aws', to: 'ec2', type: 'related' },
      { from: 'aws', to: 's3', type: 'related' },
      { from: 'aws', to: 'lambda', type: 'related' },
      { from: 'aws', to: 'rds', type: 'related' },
      { from: 'ec2', to: 'eks', type: 'advanced' },
      { from: 'cloud-basics', to: 'azure', type: 'alternative' },
      { from: 'cloud-basics', to: 'gcp', type: 'alternative' }
    ]
  },
  'machine-learning': {
    id: 'machine-learning',
    name: 'Machine Learning',
    description: 'Field of AI that enables computers to learn from data without explicit programming.',
    nodes: [
      {
        id: 'python',
        label: 'Python',
        category: 'prerequisite',
        difficulty: 'beginner',
        description: 'High-level programming language',
        whyItMatters: 'Primary language for ML with rich ecosystem of libraries',
        prerequisites: [],
        relatedTools: ['Jupyter', 'IPython', 'pip'],
        nextTopics: ['numpy', 'pandas']
      },
      {
        id: 'math',
        label: 'Mathematics',
        category: 'prerequisite',
        difficulty: 'intermediate',
        description: 'Linear algebra, calculus, statistics, and probability',
        whyItMatters: 'Foundation for understanding ML algorithms',
        prerequisites: [],
        relatedTools: ['Linear Algebra', 'Calculus', 'Statistics'],
        nextTopics: ['machine-learning']
      },
      {
        id: 'numpy',
        label: 'NumPy',
        category: 'prerequisite',
        difficulty: 'intermediate',
        description: 'Numerical computing library for Python',
        whyItMatters: 'Foundation for scientific computing and data manipulation',
        prerequisites: ['python'],
        relatedTools: ['SciPy', 'Matplotlib'],
        nextTopics: ['pandas']
      },
      {
        id: 'pandas',
        label: 'Pandas',
        category: 'prerequisite',
        difficulty: 'intermediate',
        description: 'Data manipulation and analysis library',
        whyItMatters: 'Essential for data preprocessing and exploration',
        prerequisites: ['numpy', 'python'],
        relatedTools: ['Polars', 'Dask'],
        nextTopics: ['machine-learning']
      },
      {
        id: 'machine-learning',
        label: 'Machine Learning',
        category: 'core',
        difficulty: 'advanced',
        description: 'Algorithms that learn patterns from data',
        whyItMatters: 'Core technology behind AI applications',
        prerequisites: ['python', 'math', 'pandas'],
        relatedTools: ['scikit-learn', 'XGBoost', 'LightGBM'],
        nextTopics: ['deep-learning', 'nlp', 'computer-vision']
      },
      {
        id: 'deep-learning',
        label: 'Deep Learning',
        category: 'advanced',
        difficulty: 'expert',
        description: 'Neural networks with multiple layers',
        whyItMatters: 'State-of-the-art for complex pattern recognition',
        prerequisites: ['machine-learning', 'math'],
        relatedTools: ['TensorFlow', 'PyTorch', 'Keras'],
        nextTopics: ['transformers', 'cnn', 'rnn']
      },
      {
        id: 'nlp',
        label: 'Natural Language Processing',
        category: 'advanced',
        difficulty: 'expert',
        description: 'Processing and understanding human language',
        whyItMatters: 'Powers chatbots, translation, and text analysis',
        prerequisites: ['machine-learning', 'deep-learning'],
        relatedTools: ['NLTK', 'spaCy', 'Hugging Face'],
        nextTopics: ['transformers']
      },
      {
        id: 'computer-vision',
        label: 'Computer Vision',
        category: 'advanced',
        difficulty: 'expert',
        description: 'Teaching computers to interpret visual information',
        whyItMatters: 'Enables image recognition, object detection, and autonomous systems',
        prerequisites: ['machine-learning', 'deep-learning'],
        relatedTools: ['OpenCV', 'YOLO', 'ResNet'],
        nextTopics: ['cnn']
      },
      {
        id: 'transformers',
        label: 'Transformers',
        category: 'advanced',
        difficulty: 'expert',
        description: 'Attention-based neural network architecture',
        whyItMatters: 'Powers GPT, BERT, and modern LLMs',
        prerequisites: ['deep-learning', 'nlp'],
        relatedTools: ['GPT', 'BERT', 'T5'],
        nextTopics: ['llm']
      },
      {
        id: 'llm',
        label: 'Large Language Models',
        category: 'advanced',
        difficulty: 'expert',
        description: 'Massive neural networks trained on vast text data',
        whyItMatters: 'Foundation of ChatGPT and modern AI assistants',
        prerequisites: ['transformers', 'nlp'],
        relatedTools: ['GPT-4', 'Claude', 'Llama'],
        nextTopics: []
      }
    ],
    edges: [
      { from: 'python', to: 'numpy', type: 'prerequisite' },
      { from: 'numpy', to: 'pandas', type: 'prerequisite' },
      { from: 'pandas', to: 'machine-learning', type: 'prerequisite' },
      { from: 'math', to: 'machine-learning', type: 'prerequisite' },
      { from: 'machine-learning', to: 'deep-learning', type: 'advanced' },
      { from: 'machine-learning', to: 'nlp', type: 'advanced' },
      { from: 'machine-learning', to: 'computer-vision', type: 'advanced' },
      { from: 'deep-learning', to: 'transformers', type: 'advanced' },
      { from: 'nlp', to: 'transformers', type: 'advanced' },
      { from: 'transformers', to: 'llm', type: 'advanced' }
    ]
  },
  'spring-boot': {
    id: 'spring-boot',
    name: 'Spring Boot',
    description: 'Java framework for building production-ready applications with minimal configuration.',
    nodes: [
      {
        id: 'java',
        label: 'Java',
        category: 'prerequisite',
        difficulty: 'intermediate',
        description: 'Object-oriented programming language',
        whyItMatters: 'Spring Boot is built on Java',
        prerequisites: [],
        relatedTools: ['JDK', 'Maven', 'Gradle'],
        nextTopics: ['spring']
      },
      {
        id: 'oop',
        label: 'OOP Concepts',
        category: 'prerequisite',
        difficulty: 'intermediate',
        description: 'Object-oriented programming principles',
        whyItMatters: 'Essential for understanding Spring\'s design patterns',
        prerequisites: [],
        relatedTools: ['Inheritance', 'Polymorphism', 'Encapsulation'],
        nextTopics: ['spring']
      },
      {
        id: 'spring',
        label: 'Spring Framework',
        category: 'prerequisite',
        difficulty: 'advanced',
        description: 'Comprehensive framework for Java applications',
        whyItMatters: 'Foundation of Spring Boot with dependency injection',
        prerequisites: ['java', 'oop'],
        relatedTools: ['Spring Core', 'Spring MVC', 'Spring Data'],
        nextTopics: ['spring-boot']
      },
      {
        id: 'spring-boot',
        label: 'Spring Boot',
        category: 'core',
        difficulty: 'advanced',
        description: 'Opinionated framework for rapid Spring application development',
        whyItMatters: 'Industry standard for Java microservices',
        prerequisites: ['spring', 'java'],
        relatedTools: ['Spring Initializr', 'Spring Boot Actuator'],
        nextTopics: ['spring-data', 'spring-security', 'microservices']
      },
      {
        id: 'spring-data',
        label: 'Spring Data JPA',
        category: 'related',
        difficulty: 'advanced',
        description: 'Data access abstraction for databases',
        whyItMatters: 'Simplifies database operations with repositories',
        prerequisites: ['spring-boot'],
        relatedTools: ['Hibernate', 'JPA', 'JDBC'],
        nextTopics: []
      },
      {
        id: 'spring-security',
        label: 'Spring Security',
        category: 'related',
        difficulty: 'advanced',
        description: 'Authentication and authorization framework',
        whyItMatters: 'Enterprise-grade security for Spring applications',
        prerequisites: ['spring-boot'],
        relatedTools: ['OAuth2', 'JWT', 'LDAP'],
        nextTopics: []
      },
      {
        id: 'microservices',
        label: 'Microservices',
        category: 'advanced',
        difficulty: 'expert',
        description: 'Architectural style with loosely coupled services',
        whyItMatters: 'Modern approach to building scalable applications',
        prerequisites: ['spring-boot'],
        relatedTools: ['Spring Cloud', 'Eureka', 'Config Server'],
        nextTopics: ['spring-cloud']
      },
      {
        id: 'spring-cloud',
        label: 'Spring Cloud',
        category: 'advanced',
        difficulty: 'expert',
        description: 'Tools for building distributed systems',
        whyItMatters: 'Provides patterns for microservices architecture',
        prerequisites: ['microservices', 'spring-boot'],
        relatedTools: ['Netflix OSS', 'Consul', 'Zipkin'],
        nextTopics: []
      },
      {
        id: 'quarkus',
        label: 'Quarkus',
        category: 'alternative',
        difficulty: 'advanced',
        description: 'Kubernetes-native Java framework',
        whyItMatters: 'Faster startup and lower memory footprint than Spring Boot',
        prerequisites: ['java'],
        relatedTools: ['GraalVM', 'Hibernate', 'RESTEasy'],
        nextTopics: []
      },
      {
        id: 'micronaut',
        label: 'Micronaut',
        category: 'alternative',
        difficulty: 'advanced',
        description: 'Modern JVM framework for microservices',
        whyItMatters: 'Compile-time dependency injection for better performance',
        prerequisites: ['java'],
        relatedTools: ['GraalVM', 'Netty'],
        nextTopics: []
      }
    ],
    edges: [
      { from: 'java', to: 'spring', type: 'prerequisite' },
      { from: 'oop', to: 'spring', type: 'prerequisite' },
      { from: 'spring', to: 'spring-boot', type: 'prerequisite' },
      { from: 'spring-boot', to: 'spring-data', type: 'related' },
      { from: 'spring-boot', to: 'spring-security', type: 'related' },
      { from: 'spring-boot', to: 'microservices', type: 'advanced' },
      { from: 'microservices', to: 'spring-cloud', type: 'advanced' },
      { from: 'java', to: 'quarkus', type: 'alternative' },
      { from: 'java', to: 'micronaut', type: 'alternative' }
    ]
  },
  openshift: {
    id: 'openshift',
    name: 'OpenShift',
    description: 'Enterprise Kubernetes platform with enhanced security, developer tools, and operational features.',
    nodes: [
      {
        id: 'linux',
        label: 'Linux',
        category: 'prerequisite',
        difficulty: 'beginner',
        description: 'Open-source operating system',
        whyItMatters: 'Foundation for container and Kubernetes knowledge',
        prerequisites: [],
        relatedTools: ['RHEL', 'Ubuntu', 'CentOS'],
        nextTopics: ['containers']
      },
      {
        id: 'containers',
        label: 'Containers',
        category: 'prerequisite',
        difficulty: 'intermediate',
        description: 'Lightweight application packaging',
        whyItMatters: 'Core technology for cloud-native applications',
        prerequisites: ['linux'],
        relatedTools: ['Docker', 'Podman', 'CRI-O'],
        nextTopics: ['kubernetes']
      },
      {
        id: 'kubernetes',
        label: 'Kubernetes',
        category: 'prerequisite',
        difficulty: 'advanced',
        description: 'Container orchestration platform',
        whyItMatters: 'OpenShift is built on Kubernetes',
        prerequisites: ['containers'],
        relatedTools: ['kubectl', 'Helm', 'Kustomize'],
        nextTopics: ['openshift']
      },
      {
        id: 'openshift',
        label: 'OpenShift',
        category: 'core',
        difficulty: 'advanced',
        description: 'Enterprise Kubernetes with developer and ops tools',
        whyItMatters: 'Adds security, CI/CD, and developer experience to Kubernetes',
        prerequisites: ['kubernetes'],
        relatedTools: ['oc CLI', 'OpenShift Console', 'Operators'],
        nextTopics: ['openshift-pipelines', 'openshift-gitops', 'service-mesh']
      },
      {
        id: 'openshift-pipelines',
        label: 'OpenShift Pipelines',
        category: 'related',
        difficulty: 'advanced',
        description: 'Kubernetes-native CI/CD based on Tekton',
        whyItMatters: 'Cloud-native continuous integration and delivery',
        prerequisites: ['openshift'],
        relatedTools: ['Tekton', 'Jenkins', 'ArgoCD'],
        nextTopics: []
      },
      {
        id: 'openshift-gitops',
        label: 'OpenShift GitOps',
        category: 'related',
        difficulty: 'advanced',
        description: 'GitOps workflow based on ArgoCD',
        whyItMatters: 'Declarative continuous delivery using Git',
        prerequisites: ['openshift'],
        relatedTools: ['ArgoCD', 'Flux', 'Git'],
        nextTopics: []
      },
      {
        id: 'service-mesh',
        label: 'Service Mesh',
        category: 'advanced',
        difficulty: 'expert',
        description: 'Infrastructure layer for microservices communication',
        whyItMatters: 'Provides observability, security, and traffic management',
        prerequisites: ['openshift', 'kubernetes'],
        relatedTools: ['Istio', 'Linkerd', 'Kiali'],
        nextTopics: []
      },
      {
        id: 'operators',
        label: 'Operators',
        category: 'advanced',
        difficulty: 'expert',
        description: 'Kubernetes extensions for managing applications',
        whyItMatters: 'Automates complex application lifecycle management',
        prerequisites: ['openshift', 'kubernetes'],
        relatedTools: ['Operator SDK', 'OLM', 'OperatorHub'],
        nextTopics: []
      },
      {
        id: 'rancher',
        label: 'Rancher',
        category: 'alternative',
        difficulty: 'advanced',
        description: 'Multi-cluster Kubernetes management platform',
        whyItMatters: 'Alternative for managing multiple Kubernetes clusters',
        prerequisites: ['kubernetes'],
        relatedTools: ['RKE', 'K3s', 'Longhorn'],
        nextTopics: []
      },
      {
        id: 'tanzu',
        label: 'VMware Tanzu',
        category: 'alternative',
        difficulty: 'advanced',
        description: 'Enterprise Kubernetes platform by VMware',
        whyItMatters: 'Alternative enterprise Kubernetes solution',
        prerequisites: ['kubernetes'],
        relatedTools: ['TKG', 'TAP', 'Harbor'],
        nextTopics: []
      }
    ],
    edges: [
      { from: 'linux', to: 'containers', type: 'prerequisite' },
      { from: 'containers', to: 'kubernetes', type: 'prerequisite' },
      { from: 'kubernetes', to: 'openshift', type: 'prerequisite' },
      { from: 'openshift', to: 'openshift-pipelines', type: 'related' },
      { from: 'openshift', to: 'openshift-gitops', type: 'related' },
      { from: 'openshift', to: 'service-mesh', type: 'advanced' },
      { from: 'openshift', to: 'operators', type: 'advanced' },
      { from: 'kubernetes', to: 'rancher', type: 'alternative' },
      { from: 'kubernetes', to: 'tanzu', type: 'alternative' }
    ]
  }
};

export const searchTechnologies = (query: string): string[] => {
  const lowerQuery = query.toLowerCase();
  return Object.keys(knowledgeGraphs).filter(key =>
    key.toLowerCase().includes(lowerQuery) ||
    knowledgeGraphs[key].name.toLowerCase().includes(lowerQuery)
  );
};


