// Course facts shown on course cards and at the top of each course page.
// The syllabus details live in the course pages under src/routes/courses/.
const coursesData = {
	"data": [
		{
			title: 'Java Spring Microservices Course',
			slug: 'java-spring-microservices',
			type: 'Development',
			tags: ['Java', 'Spring Boot', 'Microservices'],
			articleUrl: '/courses/java-spring-microservices',
			creationDate: "25 Aug 2025",
			duration: '12 weeks',
			level: 'Beginner to job-ready',
			format: '3 phases + final project',
			shortDescription: "Go from Java fundamentals to building scalable microservices in 12 weeks.",
			longDescription: "This hands-on course teaches you core Java, RESTful APIs with Spring Boot, database integration with JPA, application security, and modern microservices architecture with Spring Cloud and Docker. Build real-world projects like a Blog Management System and a Mini E-commerce platform, and gain the skills to design, develop, and deploy backend systems used in professional software development. Perfect for aspiring backend or full-stack developers looking to launch their career.",
			outcomes: [
				'Write solid core Java: OOP, collections, Java 8 features and concurrency basics',
				'Build secure REST APIs with Spring Boot, JPA/Hibernate and Spring Security',
				'Design microservices with service discovery, an API gateway and resilience patterns',
				'Containerize and run a multi-service backend with Docker'
			],
			prerequisites: 'Basic programming and object-oriented concepts, Java 11+, a Java IDE and Git.'
		},
		{
			title: 'Mastering Spring Boot',
			slug: 'mastering-spring-boot',
			type: 'Development',
			tags: ['Java', 'Spring Boot', 'Microservices'],
			articleUrl: '/courses/mastering-spring-boot',
			creationDate: "26 Aug 2025",
			duration: '5 weeks',
			level: 'Beginner to advanced',
			format: 'Weekly modules + project',
			shortDescription: "A beginner to advanced crash course on Spring Boot.",
			longDescription: "This hands-on course teaches you Java Web Development using Spring Boot. It is planned to be completed in 5 weeks and includes a hands on project to learn.",
			outcomes: [
				'Understand the Spring Framework, dependency injection and the bean lifecycle',
				'Build RESTful services with Spring Boot',
				'Apply advanced Spring Boot concepts in a real application',
				'Ship a Task Management System as the course project'
			],
			prerequisites: 'Basic programming and object-oriented concepts, Java 11+, a Java IDE and Git.'
		},
	]
}


export default coursesData;
