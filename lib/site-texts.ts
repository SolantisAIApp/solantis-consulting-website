export interface AboutContent {
  id: number;
  title: string;
  imageUrl: string;
  shortDescription: string;
  cta: string;
}

export interface ServiceContent {
  id: number;
  title: string;
  shortDescription: string;
  description: string;
  cta: string;
  ctaLink: string;
  icon: string;
  additionalInfo: { index: number; group: 'main' | 'other' };
}

export interface ProjectLink {
  name: string;
  link: string | null;
}

export interface ProjectContent {
  id: number;
  title: string;
  shortDescription: string;
  description: string;
  cta: string;
  additionalInfo: {
    sectionTitle?: [string, string];
    projectModal: { bulletPoints: string[]; modalCta: ProjectLink[] };
  };
}

export interface FaqContent {
  id: number;
  title: string;
  shortDescription: string;
  description: string;
  cta: string;
  ctaLink: string;
}

export const aboutContent: AboutContent[] = [
  {
    id: 1,
    title: `Hi, I'm Alex`,
    imageUrl: '/avatar-blue-circle.png',
    shortDescription:
      'I specialize in data solutions such as machine learning and data insights, along with development work including custom web app development and prototyping. My mission is to optimize both data understanding and user interfaces to help businesses connect deeply with their customers and drive sustainable growth.',
    cta: 'About Me',
  },
];

export const servicesContent: ServiceContent[] = [
  {
    id: 2,
    title: 'Web App Development',
    shortDescription:
      'I develop data-driven applications that grow sustainably, evolve with their users’ needs, and remain intuitive throughout their entire lifecycle. I build, launch, and maintain custom web apps, that create value for customers and increase the efficiency of business operations.',
    description:
      'I build apps that learn and grow, driven by scalable design, data insights, engaging experiences, and high performance. My process includes consultation, prototyping, backend- and frontend development, integration of data-driven features, and performance optimization.',
    cta: 'Find Out More',
    ctaLink: '/services/web_app_development',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="6rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
    additionalInfo: { index: 3, group: 'main' },
  },
  {
    id: 3,
    title: 'Machine Learning Solutions',
    shortDescription:
      'I create and apply machine learning models to solve diverse data problems. Whether you need a one-time prediction based on your data or a custom application that automates the prediction process for ongoing use, my solutions are designed to help you make faster, data-driven decisions. Learn more about what I do and the tech I use!',
    description:
      'I develop comprehensive machine learning solutions, from problem analysis to deployment. Using Python and its libraries, I adapt pre-trained models or develop custom models tailored to specific data, including training and tuning. I use Jupyter Notebooks for development and visualization. When needed, I automate model predictions and integrate them with web applications or dashboards. I handle large-scale data processing using distributed computing frameworks and use Google Cloud Platform (GCP) tools and Python to analyze big data across different cloud platforms for projects that require it.',
    cta: 'Learn More',
    ctaLink: '/services/machine_learning_solutions',
    icon: '<svg fill="currentColor" width="6rem" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 465 465" xml:space="preserve">\n  <path d="M464.944 378.17c-.009-.073-.022-.144-.033-.216a7.465 7.465 0 0 0-.134-.688c-.018-.072-.035-.143-.055-.215a7.3 7.3 0 0 0-.26-.777l-.025-.069a7.542 7.542 0 0 0-.406-.833c-.008-.014-.013-.03-.021-.044L268.158 33.188c-.034-.059-.073-.111-.108-.169a6.784 6.784 0 0 0-.253-.395c-.066-.094-.136-.184-.205-.275a7.428 7.428 0 0 0-.232-.292 6.944 6.944 0 0 0-.27-.297c-.073-.077-.145-.153-.22-.226a8.268 8.268 0 0 0-.311-.283c-.078-.067-.155-.134-.235-.198a7.49 7.49 0 0 0-.322-.241 7.692 7.692 0 0 0-.28-.192 7.276 7.276 0 0 0-.305-.185 7.035 7.035 0 0 0-.341-.188c-.091-.047-.184-.09-.276-.133a6.988 6.988 0 0 0-1.086-.405c-.091-.026-.183-.048-.275-.071a8.364 8.364 0 0 0-.423-.094c-.11-.021-.221-.035-.332-.051-.125-.017-.25-.035-.378-.046a7.38 7.38 0 0 0-.42-.021c-.079-.002-.156-.012-.236-.012h-56.616c-.035 0-.069.006-.104.007a7.617 7.617 0 0 0-.77.051c-.066.008-.131.014-.196.023a7.5 7.5 0 0 0-2.582.876c-.047.026-.095.05-.141.077a7.406 7.406 0 0 0-1.435 1.096c-.049.048-.096.098-.144.147a7.445 7.445 0 0 0-.468.532c-.049.061-.1.121-.147.184a7.671 7.671 0 0 0-.497.742l-.01.015-.002.005L1.005 375.3a7.499 7.499 0 0 0 0 7.5l28.306 49.034c.009.016.021.03.031.046.158.269.33.531.522.781l.002.002a7.4 7.4 0 0 0 .728.805c.178.172.366.336.563.492.047.038.093.077.141.113.241.181.49.353.758.508.265.153.536.281.81.398.021.009.041.021.062.03a7.457 7.457 0 0 0 2.872.577l.045-.003h393.347a7.5 7.5 0 0 0 6.495-3.75l28.309-49.031c.01-.018.017-.038.028-.056a7.46 7.46 0 0 0 .407-.827c.005-.013.009-.027.015-.04.106-.26.194-.528.271-.802.021-.073.038-.146.057-.22.055-.221.099-.445.133-.673.012-.078.026-.155.036-.233.033-.279.054-.561.056-.848l.002-.042v-.009a7.776 7.776 0 0 0-.057-.882zM35.807 413.084 16.16 379.05 205.032 51.913 361.266 322.52H321.97L211.527 131.229c-.014-.024-.03-.045-.044-.068a7.396 7.396 0 0 0-.259-.401c-.052-.076-.101-.155-.156-.228-.085-.116-.178-.226-.27-.338-.069-.083-.135-.168-.207-.247-.079-.088-.166-.17-.25-.255-.094-.094-.186-.19-.284-.278-.071-.064-.146-.123-.22-.184-.12-.1-.239-.2-.364-.292-.068-.05-.14-.095-.21-.143a6.982 6.982 0 0 0-.415-.268c-.023-.014-.043-.03-.067-.043-.06-.035-.122-.061-.183-.094a7.486 7.486 0 0 0-.399-.204 6.925 6.925 0 0 0-.322-.138c-.113-.046-.225-.092-.34-.133-.128-.046-.258-.085-.387-.124-.099-.029-.197-.058-.296-.083a7.992 7.992 0 0 0-1.131-.192 6.49 6.49 0 0 0-.702-.032 6.968 6.968 0 0 0-1.088.08 7.605 7.605 0 0 0-.713.141 7.469 7.469 0 0 0-.325.091 7.53 7.53 0 0 0-.36.115 7.706 7.706 0 0 0-.366.143 7.03 7.03 0 0 0-.298.128c-.143.066-.283.14-.422.216-.055.03-.112.054-.166.085-.021.012-.04.027-.061.039a7.481 7.481 0 0 0-.435.281c-.064.044-.13.086-.193.132-.13.095-.254.198-.377.302-.069.058-.141.114-.208.174-.1.091-.195.189-.291.286-.082.082-.166.163-.243.248-.073.081-.141.167-.21.252-.091.11-.183.219-.267.334-.054.074-.104.153-.156.229-.089.132-.178.263-.259.4-.014.023-.03.044-.044.068L35.807 413.084zm268.842-90.563H162.031l71.309-123.51 71.309 123.51zm120.212 98.063H48.797l156.235-270.606 19.648 34.032L114.239 375.3a7.499 7.499 0 0 0 6.495 11.253h49.636c4.143 0 7.5-3.357 7.5-7.5s-3.357-7.5-7.5-7.5h-36.647l19.649-34.032h164.26l.015.001.015-.001h52.265l19.648 34.032H200.37c-4.143 0-7.5 3.357-7.5 7.5s3.357 7.5 7.5 7.5h202.187l.015.001.015-.001h41.922l-19.648 34.031zm-17.965-49.031L218.022 44.413H257.3l187.264 327.14h-37.668z"/>\n</svg>',
    additionalInfo: { index: 2, group: 'other' },
  },
  {
    id: 4,
    title: 'Prototyping',
    shortDescription: `An impactful prototype doesn't just work - it makes early adopters fall in love with it and then smoothly evolves into a full app as your audience grows.  I'm building prototypes that captivate early enthusiasts and seamlessly scale to meet the demands of a wider audience.  Ready to give your vision an interface?`,
    description:
      'I create minimal, scalable versions of web apps and dashboards for early testing and feedback. I either develop both the backend and the interface or only the interface if the logic is already set up. These prototypes are designed to satisfy early users and can be easily adjusted as needed.',
    cta: 'Find Out More',
    ctaLink: '/services/prototyping',
    icon: '<svg width="4rem" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" xml:space="preserve">\n  <path d="M48.139 0H7.861C3.526 0 0 3.526 0 7.861v40.278C0 52.474 3.526 56 7.861 56h40.278C52.474 56 56 52.474 56 48.139V7.861C56 3.526 52.474 0 48.139 0zM54 48.139A5.867 5.867 0 0 1 48.139 54H7.861A5.867 5.867 0 0 1 2 48.139V7.861A5.867 5.867 0 0 1 7.861 2h40.278A5.867 5.867 0 0 1 54 7.861v40.278z"/>\n  <path d="M48.139 4H7.861A3.865 3.865 0 0 0 4 7.861v40.278A3.865 3.865 0 0 0 7.861 52h40.278A3.865 3.865 0 0 0 52 48.139V7.861A3.865 3.865 0 0 0 48.139 4zM50 7.861V27H29V6h19.139C49.165 6 50 6.835 50 7.861zM7.861 6H27v21H6V7.861C6 6.835 6.835 6 7.861 6zM6 48.139V29h21v21H7.861A1.863 1.863 0 0 1 6 48.139zM48.139 50H29V29h21v19.139A1.863 1.863 0 0 1 48.139 50z"/>\n  <path d="M16.5 25c4.687 0 8.5-3.813 8.5-8.5S21.187 8 16.5 8 8 11.813 8 16.5s3.813 8.5 8.5 8.5zm0-15c3.584 0 6.5 2.916 6.5 6.5S20.084 23 16.5 23 10 20.084 10 16.5s2.916-6.5 6.5-6.5zM32.293 16.707l7 7a.997.997 0 0 0 1.414 0l7-7a.999.999 0 0 0 0-1.414l-7-7a.999.999 0 0 0-1.414 0l-7 7a.999.999 0 0 0 0 1.414zM40 10.414 45.586 16 40 21.586 34.414 16 40 10.414zM24.895 45.553l-7-14c-.339-.678-1.45-.678-1.789 0l-7 14A1 1 0 0 0 10 47h14c.347 0 .668-.18.851-.474.182-.295.198-.663.044-.973zM11.618 45 17 34.236 22.382 45H11.618zM48.158 37.013l-4.962-.796-2.3-4.659c-.337-.683-1.456-.683-1.793 0l-2.3 4.659-4.962.796a1 1 0 0 0-.55 1.693l3.545 3.566-.878 5.122a1 1 0 0 0 1.451 1.054L40 46.033l4.591 2.414a.997.997 0 0 0 1.053-.076 1 1 0 0 0 .398-.978l-.878-5.122 3.545-3.566a1 1 0 0 0-.551-1.692zm-4.776 4.214a.996.996 0 0 0-.277.874l.623 3.633-3.263-1.715a.99.99 0 0 0-.93-.001l-3.263 1.715.623-3.633a.996.996 0 0 0-.277-.874l-2.533-2.548 3.545-.568a.997.997 0 0 0 .738-.545L40 34.259l1.632 3.306a.997.997 0 0 0 .738.545l3.545.568-2.533 2.549z"/>\n</svg>',
    additionalInfo: { index: 4, group: 'other' },
  },
  {
    id: 5,
    title: 'Data Insights',
    shortDescription:
      'I help collect, analyze, and interpret your business data, presenting key findings through clear visualizations and offering actionable recommendations. This empowers you to fully understand your data, revealing powerful insights that can transform your decision-making and business strategy. Discover the problems I can solve!',
    description:
      'I create reports and dashboards that turn your data into clear, actionable insights, helping you answer key questions and measure progress and performance. I start by gathering and assessing your data, analyze it to address specific business questions, and then provide recommendations through detailed reports or interactive dashboards, based on your needs.',
    cta: 'Discover More ',
    ctaLink: '/services/data_insights',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="6rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-droplet"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>',
    additionalInfo: { index: 1, group: 'main' },
  },
  {
    id: 6,
    title: 'Consultation',
    shortDescription:
      'Develop the strategic insight and technical knowledge needed to make informed decisions and drive your idea to success. I offer consultations focused on data strategy, web performance, and product development. Together, we’ll explore strategies, tools, and possibilities to help you leverage technology for accelerated success. Discover how I can support you in achieving your objectives.',
    description: `In a consultation we'll explore strategies, tools, and possibilities that give you a good understanding of how you can use technology to accelerate your success. While consultations are valuable throughout the product's entire journey, they're essential when conceptualizing a new product, developing a data strategy, or seeking a performance boost for your app.`,
    cta: 'Learn More',
    ctaLink: '/services/consultation',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="4rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle"><circle cx="12" cy="12" r="10"/></svg>',
    additionalInfo: { index: 5, group: 'other' },
  },
];

export const projectsContent: ProjectContent[] = [
  {
    id: 15,
    title: 'Startup Viability Analysis',
    shortDescription: `Python-driven analysis to define a startup's ideal prototype, target audience, and market potential. `,
    description: `This Python project, utilizing Google Colab, aims to identify the ideal target audience and market potential for an AI gardening robot, ensuring a user-centric prototype that minimizes waste and maximizes the startup's chances of success.`,
    cta: 'Quick Summary',
    additionalInfo: {
      projectModal: {
        bulletPoints: [
          ' End-to-end data analysis project, from data collection to visualization.',
          ' Utilizes Python (Pandas, etc.) in Colab, with Google Cloud Storage integration.',
          ' Market analysis project including customer segmentation and TAM estimation.',
          ' First-stage report of customer analysis project available on GitHub.',
        ],
        modalCta: [
          {
            name: 'Read Case Study',
            link: '/projects/startup-viability-analysis',
          },
          {
            name: 'See on GitHub',
            link: 'https://github.com/alexhosp/startup-viability-analysis/tree/main',
          },
        ],
      },
    },
  },
  {
    id: 7,
    title: 'Dev Portfolio',
    shortDescription: 'Website showcasing my values and work, built to scale.',
    description: `Welcome to the gateway to my work and a window into my journey as a developer!\n\n It's a website showcasing my values and work, built to scale. I’ve combined a range of innovative technologies into a site with the potential to evolve with my work.`,
    cta: 'Quick Summary',
    additionalInfo: {
      sectionTitle: [
        'Custom Creations, Evolving Apps.',
        'Access Innovation, Grow Ideas Sustainably.',
      ],
      projectModal: {
        bulletPoints: [
          'window into my journey as a developer ',
          'robust design system and branding',
          'modular architecture for scalability',
          'optimized for mobile and screen readers',
          'built to evolve based on user data ',
        ],
        modalCta: [
          { name: 'Read Case Study', link: '/projects/portfolio' },
          { name: 'See it Live', link: null },
        ],
      },
    },
  },
];

export const faqContent: FaqContent[] = [
  {
    id: 11,
    title:
      'How can I optimize my efficiency using data analysis and machine learning?',
    shortDescription:
      'Data analysis and machine learning give you confidence in your decisions & help you discover and do things more accurately and quickly.',
    description:
      'Data analysis reveals hidden patterns in your data, while machine learning learns from those patterns and automates the discovery of new results. Data analysis results provide a clearer picture of what’s happening, and automating their discovery with ML saves significant time and effort. By transforming raw data into actionable insights and automating key processes, data analysis, and machine learning become powerful tools for optimizing efficiency and achieving goals.',
    cta: 'Learn More',
    ctaLink: '/services',
  },
  {
    id: 12,
    title: 'How long will it take to build my custom website or app?',
    shortDescription:
      'It depends on the core objectives and time constraints of a project.',
    description:
      'Development time for custom websites or apps ranges from as little as two weeks for simple projects to several months for more complex platforms. In order to continuously meet deadlines it’s crucial to align the project scope to its core objectives, emphasizing ongoing optimization post-launch.',
    cta: 'Get a Quote',
    ctaLink: '/contact',
  },
  {
    id: 13,
    title: 'What does it take to make great ideas grow?',
    shortDescription:
      'It takes a clear vision, strategic planning and a dedication to evolve based on user feedback.',
    description: `Great ideas start as initial sparks and evolve into testable hypotheses with web products. A clear vision and measurable success criteria guide an app's creation, while using user data to effectively develop new features drives its evolution. This process ensures that the app continuously stays aligned with the core vision and achieves sustained growth.`,
    cta: 'Discover More',
    ctaLink: '/contact',
  },
  {
    id: 14,
    title: 'Do you want to know a fun fact about me?',
    shortDescription: 'Here it is…',
    description:
      'It’s my dream to use machine learning to interact with the planet we’re on more intelligently. Having a closer look at at my houseplant, it became clear to me that my plant is just one part of a vast network of unexplored data that I believe holds the solutions for many of the environmental challenges we’re facing. Discovering these solutions starts with a more efficient communication with the plants and animals around us, that’s what I’m working on in my spare time. Get in touch if you’re interested in joining me on this project.',
    cta: 'About Me',
    ctaLink: '/about',
  },
];
