
"use client"

// import types
import { type FC } from "react";
import { type Project } from "../utils/ProjectTypes";

// import modules
import { useEffect, useState} from "react";
import ProjectsData from "../utils/ProjectsData";
import PageTitle from "../components/PageTitle";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import AnimatedBar from "../components/AnimatedBar";
import ProjectTechnology from "../components/projects/ProjectTechnology";
import { useRouter } from "next/navigation";



// TS types
type Props = {
    id:string
}

// main component
const ProjectPage : FC<Props> = ({id}) => {

    const data : Project[] = ProjectsData();
    const router = useRouter();
    const [project, setProject] = useState<Project>(data[0]);

    useEffect(() => {
        if(data.length <= Number(id)) {
            router.push("/projects");
        } else {
            setProject(data[Number(id)]);
        }
    }, [id]);


    return (
        <section className="m-2 p-2 flex flex-col text-white">
            <PageTitle title={`Project #${Number(id) + 1} - ${project.name}`} subtitle={project.simpleDescription}/>
            <section className="my-5">
                <h1 className="text-3xl font-extrabold">Project Sources</h1>
                <section className="h-2.5 bg-red-800 my-5 rounded-2xl w-1/2"></section>
            </section>
            <section className="flex flex-col md:flex-row justify-start gap-10">
                {
                    project.sources?.map((obj, index) =>
                    <a href={obj.href} key={index} className={`${obj.buttonColor} p-2 hover:scale-105 text-white text-2xl font-bold cursor-pointer rounded-md transition-all duration-100 ease-in-out`}><FontAwesomeIcon icon={obj.icon}/> {obj.text}</a>
                )
                }
            </section>
            <section className="my-10">
                <h1 className="text-3xl font-extrabold">Used Technologies</h1>
                <section className="h-2.5 bg-red-800 my-5 rounded-2xl w-1/2"></section>
            </section>
            <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-20 mb-10">
                {
                    project.technologies?.map((obj, index) => <ProjectTechnology key={index} obj={obj}/>)
                }
            </section>
            <section className="my-10">
                <AnimatedBar
                    animationDuration={Math.random() * 1000 + 1000}
                    className="bg-red-900 m-0!"
                    borders={["20%", "60%"]}
                />
                <AnimatedBar
                    animationDuration={Math.random() * 1000 + 1000}
                    className="bg-red-800 m-0!"
                    borders={["20%", "60%"]}
                />
                <AnimatedBar
                    animationDuration={Math.random() * 1000 + 1000}
                    className="bg-red-700 m-0!"
                    borders={["20%", "60%"]}
                />
            </section>
            {
                project.text?.map((obj, index) =>
                <React.Fragment key={index}>
                    <section className="mt-10 mb-5">
                        <h1 className="text-3xl font-extrabold">{obj.title}</h1>
                        <section className={`h-2.5 ${obj.barColor} my-5 rounded-2xl w-1/2`}></section>
                    </section>
                    <p className="font-bold text-2xl text-zinc-600 mt-2">{obj.content}</p>
                </React.Fragment>
                )
            }
            <section className="my-10">
                <AnimatedBar
                    animationDuration={Math.random() * 1000 + 1000}
                    className="bg-red-900 m-0!"
                    borders={["20%", "60%"]}
                />
                <AnimatedBar
                    animationDuration={Math.random() * 1000 + 1000}
                    className="bg-red-800 m-0!"
                    borders={["20%", "60%"]}
                />
                <AnimatedBar
                    animationDuration={Math.random() * 1000 + 1000}
                    className="bg-red-700 m-0!"
                    borders={["20%", "60%"]}
                />
            </section>
            {
                (project.images?.length ?? 0) > 0 &&
                <section className="mb-10 mt-20">
                    <h1 className="text-3xl font-extrabold">Screens from project</h1>
                    <section className="h-2.5 bg-red-800 my-5 rounded-2xl w-1/2"></section>
                </section>
            }
            <section className="grid grid-cols-1 md:grid-cols-2 gap-20">
                {
                    project.images?.map((obj, index) => 
                        <section key={index} className={`flex flex-col justify-start items-center rounded-b-lg p-5 hover:scale-105 transition-transform duration-75 ease-in-out`}>
                            <img src={obj.image.src} alt={obj.alt} />
                            <p className="p-2 font-bold text-xl">{obj.title}</p>
                        </section>
                    )
                }
            </section>
        </section>
    )
}

// export components
export default ProjectPage;