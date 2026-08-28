"use client";
import React from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const ContactSection = () => {
  return (
    <SectionWrapper id="contact" className="min-h-screen max-w-7xl mx-auto px-4 sm:px-6">
      <SectionHeader
        id="contact"
        className="relative mb-10 md:mb-14"
        title={
          <>
            LET&apos;S WORK <br />
            TOGETHER
          </>
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-2 z-[9999] items-center gap-8 md:gap-4">
        <div className="flex flex-col items-center md:hidden">
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 overflow-hidden rounded-full shadow-2xl">
            <Image
              src="/assets/contact-portrait.jpg"
              alt={config.author}
              fill
              sizes="160px"
              className="object-cover"
            />
          </div>
        </div>

        <Card className="w-full max-w-full bg-white/70 dark:bg-black/70 backdrop-blur-sm rounded-xl mt-2 md:mt-20">
          <CardHeader>
            <CardTitle className="text-2xl sm:text-3xl md:text-4xl">
              Contact Form
            </CardTitle>
            <CardDescription className="text-sm sm:text-base">
              Please contact me directly at{" "}
              <a
                target="_blank"
                href={`mailto:${config.email}`}
                className="text-gray-200 cursor-can-hover rounded-lg break-all"
              >
                {config.email.replace(/@/g, "(at)")}
              </a>{" "}
              or drop your info here.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>

        <div className="relative hidden md:flex items-center justify-center pointer-events-none select-none">
          <div className="relative w-full max-w-[300px] lg:max-w-[360px] aspect-square mx-auto -mt-4 overflow-hidden rounded-full shadow-2xl">
            <Image
              src="/assets/contact-portrait.jpg"
              alt={config.author}
              fill
              sizes="(max-width: 1024px) 300px, 360px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
export default ContactSection;
