
"use client"

// import types
import { type FC, type ReactNode } from "react";
import { type Project } from "../utils/ProjectsData";

// import modules
import PageTitle from "../components/PageTitle";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { useState, useEffect } from "react";
import projectsData from "../utils/ProjectsData";
import SearchTipBar from "../components/projects/SearchTipBar";
import ProjectCard from "../components/projects/ProjectCard";

// TS types
type Props = {};

// filter logic
const filter = (project: Project, searchString: string): boolean => {
  if (searchString.length === 0) return true;

  if (searchString.startsWith("#")) {
    return project.tags.some((tag) =>
      tag.toLowerCase().includes(searchString.substring(1).toLowerCase())
    );
  }

  return project.name.toLowerCase().includes(searchString.toLowerCase());
};

// main component
const ProjectsPage: FC<Props> = ({}) => {

  const [search, setSearch] = useState("");

  const [projects, setProjects] = useState<ReactNode[]>([]);

  useEffect(() => {
    const filtered = projectsData()
      .filter((obj) => filter(obj, search))
      .map((obj, index) => (
        <ProjectCard
          key={index}
          onChooseTag={(value: string) => setSearch(value)}
          projectName={obj.name}
          simpleDescription={obj.simpleDescription}
          tags={obj.tags}
          tagsColors={obj.tagsColors}
          image={obj.image}
          completed={obj.completed}
        />
      ));

    setProjects(filtered);
  }, [search]);

  return (
    <>
      <section className="m-2 p-2 flex flex-col text-white">
        <PageTitle
          title="Projects"
          subtitle="So find out about the most important - my projects"
        />
        <section className="my-10 relative z-10">
          <h1 className="text-3xl font-extrabold">Search Projects</h1>

          <section className="flex items-center mt-5 p-2 bg-zinc-800 text-2xl rounded-2xl">
            <label htmlFor="search-input">
              <FontAwesomeIcon icon={faMagnifyingGlass} />
            </label>

            <input
              type="text"
              id="search-input"
              className="w-full font-bold ml-3 focus:outline-none focus:ring-0"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </section>

          <SearchTipBar
            search={search}
            onSelect={(value) => setSearch(value)}
          />
        </section>

        <section className="my-10">
          <h1 className="text-3xl font-extrabold">Found projects</h1>
          <h1 className="text-2xl font-extrabold text-zinc-700 mt-2">
            {projects.length} results
          </h1>
          <section className="h-2.5 bg-red-800 my-5 rounded-2xl w-1/2"></section>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-2 gap-20">
          {projects}
        </section>
      </section>
    </>
  );
};

export default ProjectsPage;
