/* eslint-disable @next/next/no-img-element */
"use client";
import { Tooltip } from "react-tooltip";
import styles from "./skills.module.css";

interface Props {
  skill: {
    url: string;
    name: string;
  };
}

const Skill = ({ skill: s }: Props) => {
  return (
    <div>
      <div
        data-aos="fade-right"
        key={s.name}
        className={`relative flex justify-center shadow-lg dark:bg-zinc-950 bg-opacity-45 rounded-full border-2 dark:border-zinc-800 w-[3.7rem] p-2 md:hover:scale-[1.125] transition-transform ease-in-out duration-300`}
        data-tooltip-id={`tooltip-${s.name}`}
      >
        <img
          className={`rounded-full pointer-events-none ${
            s.name === "React" ? `${styles.rotateInfinite}` : ""
          }`}
          alt={s.name}
          src={s.url}
        />
      </div>

      <Tooltip 
        id={`tooltip-${s.name}`}
        className="z-[999] bg-zinc-800 text-white px-3 py-2 rounded-lg shadow-lg border border-zinc-700" 
        place="bottom"
        delayShow={300}
        delayHide={100}
      >
        {s.name}
      </Tooltip>
    </div>
  );
};

export default Skill;
