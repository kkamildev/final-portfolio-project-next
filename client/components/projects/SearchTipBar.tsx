"use client";

import type { FC } from "react";
import { type Project } from "../../utils/ProjectsData";
import projectsData from "../../utils/ProjectsData";

type Props = {
  search: string;
  onSelect: (value: string) => void;
};

const SearchTipBar: FC<Props> = ({ search, onSelect }) => {
  const namesFilter = (obj: Project): boolean => {
    if (search.length === 0) return false;
    if (obj.name.toLowerCase() === search.toLowerCase()) return false;
    return obj.name.toLowerCase().startsWith(search.toLowerCase());
  };

  const tagsFilter = (tag: string): boolean => {
    if (search.length === 0) return false;

    let s = search.toLowerCase();
    if ("#" + tag.toLowerCase() === s) return false;
    if (s.startsWith("#")) s = s.substring(1);

    return tag.toLowerCase().startsWith(s);
  };

  return (
    <ul className="absolute top-[110%] w-full max-h-60 overflow-y-auto bg-zinc-800 z-0 rounded-lg text-white">
      {projectsData()
        .filter((obj) => namesFilter(obj))
        .map((obj, index) => (
          <li
            key={index}
            className="font-extrabold text-xl p-3 m-2 cursor-pointer hover:bg-zinc-900 transition-colors duration-100 ease-in-out rounded-xl"
            onClick={() => onSelect(obj.name)}
          >
            {obj.name}
          </li>
        ))}

      {projectsData()
        .reduce<string[]>((acc, project) => [...acc, ...project.tags], [])
        .filter((tag) => tagsFilter(tag))
        .filter((item, index, arr) => arr.indexOf(item) === index)
        .map((tag, index) => (
          <li
            key={index}
            className="font-extrabold text-xl p-3 m-2 cursor-pointer hover:bg-zinc-900 transition-colors duration-100 ease-in-out rounded-xl"
            onClick={() => onSelect("#" + tag)}
          >
            #{tag}
          </li>
        ))}
    </ul>
  );
};

export default SearchTipBar;
