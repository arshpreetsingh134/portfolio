export const TECH = {
  "Java (8–17)":               { p: "java/java-original" },
  "Python":                    { p: "python/python-original" },
  "JavaScript":                { p: "javascript/javascript-original" },
  "TypeScript":                { p: "typescript/typescript-original" },
  "Spring Boot":               { p: "spring/spring-original" },
  "Spring MVC":                { p: "spring/spring-original" },
  "Spring Batch":              { p: "spring/spring-original" },
  "Hibernate / JPA":           { p: "hibernate/hibernate-original" },
  "FastAPI":                   { p: "fastapi/fastapi-original" },
  "React.js":                  { p: "react/react-original" },
  "Redux":                     { p: "redux/redux-original" },
  "Angular":                   { p: "angularjs/angularjs-original" },
  "Next.js":                   { p: "nextjs/nextjs-original", invert: true },
  "PostgreSQL":                { p: "postgresql/postgresql-original" },
  "MySQL":                     { p: "mysql/mysql-original" },
  "MongoDB":                   { p: "mongodb/mongodb-original" },
  "Redis":                     { p: "redis/redis-original" },
  "Apache Kafka":              { p: "apachekafka/apachekafka-original" },
  "AWS (EC2 · S3 · RDS · EKS)":{ p: "amazonwebservices/amazonwebservices-original-wordmark", wide: true, invert: true },
  "Docker":                    { p: "docker/docker-original" },
  "Kubernetes":                { p: "kubernetes/kubernetes-plain" },
  "Jenkins":                   { p: "jenkins/jenkins-original" },
  "Argo CD":                   { p: "argocd/argocd-original" },
  "JUnit":                     { p: "junit/junit-original" },
  "JMeter":                    { p: "jmeter/jmeter-original" },
};

export const WALL_LABEL = {
  "Java (8–17)": "Java",
  "AWS (EC2 · S3 · RDS · EKS)": "AWS",
  "React.js": "React",
  "Hibernate / JPA": "Hibernate",
  "Apache Kafka": "Kafka",
};

export const techLogoURL = (p) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${p}.svg`;
