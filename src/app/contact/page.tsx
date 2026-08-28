import React from "react";
import ContactForm from "@/components/ContactForm";
import { config } from "@/data/config";

function Page() {
  return (
    <section>
      <div className="py-8 lg:py-16 px-4 mx-auto max-w-screen-md">
        <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-center text-zinc-200">
          Contact Me
        </h2>
        <p className="mb-8 text-center text-zinc-400">
          Reach me at{" "}
          <a
            href={`mailto:${config.email}`}
            className="underline text-zinc-200"
          >
            {config.email}
          </a>{" "}
          or use the form below.
        </p>
        <ContactForm />
      </div>
    </section>
  );
}

export default Page;
