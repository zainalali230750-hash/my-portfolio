import { ArrowRight, ExternalLink, GitBranch } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Bootstarp Project",
    description:
      "A beautiful design using Bootstrap. The purpose of design is practice and development.",
    image: "/projects/project1.png",
    tags: ["HTML", "Bootstrap", "JavaScript"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 2,
    title: "Coffee Project",
    description: "A beautiful coffee site using HTML, CSS and JavaScript.",
    image: "/projects/project2.png",
    tags: ["HTML", "CSS", "JavaScript"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 3,
    title: "Hangman Game",
    description:
      "A simple game using HTML, CSS and JavaScript, also it contains sounds for win and fail.",
    image: "/projects/project3.png",
    tags: ["HTML", "CSS", "JavaScript"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 4,
    title: "Moon Animation",
    description: "A beautiful shape of moon with animation. It is very simple.",
    image: "/projects/project4.png",
    tags: ["HTML", "CSS", "JavaScript"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 5,
    title: "Design Number One With Osama Alzero",
    description: "A beautiful website using HTML and CSS.",
    image: "/projects/project5.png",
    tags: ["HTML", "CSS"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 6,
    title: "Design Number Two With Osama Alzero",
    description: "A beautiful website using HTML and CSS.",
    image: "/projects/project6.png",
    tags: ["HTML", "CSS"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 7,
    title: "Loan Interface",
    description: "A beautiful interface using React with Tarmeez Academy.",
    image: "/projects/project7.png",
    tags: ["React"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 8,
    title: "Todo List",
    description: "A great todo list using React with Tarmeez Academy.",
    image: "/projects/project8.png",
    tags: ["React"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 9,
    title: "Travel Project",
    description: "A amazing website using React, Sass and Aos Library.",
    image: "/projects/project9.png",
    tags: ["React", "Sass", "Aos Library"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 10,
    title: "Weather API",
    description:
      "A beautiful interface for checking weather using React and Axios API.",
    image: "/projects/project10.png",
    tags: ["React", "Axios API"],
    demoUrl: "#",
    githubUrl: "#",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects">
      <div className="py-24 px-4 relative">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            {" "}
            Featured <span className="text-primary"> Projects</span>
          </h2>

          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Here are some of my recent projects. Each project was carefully
            crafted with attention to detail, performance, and user experience.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, key) => (
              <div
                key={key}
                className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
              >
                <div className="h-35 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, key) => (
                      <span key={key} className="px-2 py-1 text-xs font-medium border rounded-full text-secondary-foreground bg-primary/20">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-xl font-semibold mb-1">
                    {" "}
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {" "}
                    {project.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <div className="flex space-x-3">
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        className="text-foreground/80 hover:text-primary transition-colors duration-300"
                      >
                        <ExternalLink size={20} />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        className="text-foreground/80 hover:text-primary transition-colors duration-300"
                      >
                        <GitBranch size={20} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="https://github.com/zainalali230750-hash"
              target="_blank"
              className="cosmic-button w-fit flex items-center mx-auto gap-2"
            >
              Check My Github <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
