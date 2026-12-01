export const RESUME_FIELDS = ['jd', 'name', 'title', 'email', 'phone', 'location', 'links', 'summary', 'skills', 'experience', 'projects', 'education', 'certs']

export const EMPTY_RESUME = Object.fromEntries(RESUME_FIELDS.map(k => [k, '']))

/* Fictional sample shown on first visit. */
export const SAMPLE_RESUME = {
  jd: 'We are looking for a Software Engineer (SDE-2) with strong Java and Spring Boot skills to build scalable microservices on AWS. Experience with Kafka, Redis, PostgreSQL, Docker and Kubernetes is required. You will own system design for high-traffic APIs, improve performance and mentor junior engineers. Knowledge of CI/CD, REST and distributed systems preferred.',
  name: 'Ananya Sharma',
  title: 'Software Engineer — Backend',
  email: 'ananya.sharma@example.com',
  phone: '+91 98765 43210',
  location: 'Bengaluru, India',
  links: 'linkedin.com/in/ananya-sample, github.com/ananya-sample',
  summary: 'Backend engineer with 3+ years building high-throughput Java and Spring Boot microservices for fintech. Shipped payment and ledger services handling 2M+ daily transactions on AWS, with a focus on reliability, performance and clean design.',
  skills: 'Java, Spring Boot, Microservices, REST, Kafka, Redis, PostgreSQL, MySQL, AWS, Docker, Kubernetes, CI/CD, System Design, Data Structures, Git',
  experience: 'Software Engineer | Fintech Startup Pvt Ltd | Jul 2022 – Present\n- Built a Kafka-based ledger service processing 2M+ transactions/day with 99.98% uptime\n- Reduced p95 API latency by 42% by adding Redis caching and query optimisation\n- Led migration of 6 services to Kubernetes, cutting infra cost by ₹18L/year\n- Mentored 3 junior engineers through code reviews and design sessions\n\nSoftware Engineer Intern | IT Services Co. | Jan 2022 – Jun 2022\n- Developed 12 REST APIs in Spring Boot for an internal HR portal used by 5,000 employees\n- Wrote unit tests that raised coverage from 48% to 81%',
  projects: 'URL Shortener at Scale | Java, Redis, PostgreSQL | 2023\n- Designed a base62 shortener serving 1,500 req/s in load tests with consistent hashing\n- Automated deploys with GitHub Actions and Docker',
  education: 'B.Tech, Computer Science | National Institute of Technology | 2022',
  certs: 'AWS Certified Developer – Associate\nSolved 600+ problems on LeetCode (Knight badge)',
}
