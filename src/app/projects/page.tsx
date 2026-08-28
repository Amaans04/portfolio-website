"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import projects from "@/data/projects";

function Page() {
  return (
    <div className="container mx-auto md:px-[50px] xl:px-[150px] text-zinc-300 h-full pb-20">
      <h1 className="text-4xl mt-[100px] mb-[50px]">Projects</h1>
      <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 place-content-around">
        {projects.map((project) => (
          <li
            className="w-full max-w-[360px] border-[.5px] rounded-md border-zinc-600 overflow-hidden"
            key={project.id}
            style={{ backdropFilter: "blur(2px)" }}
          >
            <Link href={project.live} target="_blank" rel="noopener noreferrer">
              <div className="h-[200px] relative">
                <Image
                  src={project.src}
                  alt={`screenshot of ${project.title}`}
                  className="w-full h-[200px] object-cover object-top bg-zinc-900"
                  width={360}
                  height={200}
                />
              </div>
              <div className="p-4 text-zinc-300">
                <h2 className="text-xl">{project.title}</h2>
                <p className="mt-1 text-xs text-zinc-500">{project.category}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Page;
