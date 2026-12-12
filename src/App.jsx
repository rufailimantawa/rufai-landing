import { createSignal } from "solid-js";
import ThemeToggle from "./ThemeToggle.jsx";

const course = {
  name: "Cloud Engineering",
  assignment: "Hosting A First Website on AWS Amplify",
};

const contact = {
  name: "Rufai Tukur Limantawa",
  email: "rufailimantawa@gmail.com",
  phone: "08062569538",
  whatsapp: "07082999349",
};

// Nigerian local format -> international format for wa.me / tel links
const intl = (n) => "234" + n.replace(/^0/, "");

const btn =
  "cursor-pointer rounded-xl border border-stone-200 px-3.5 py-2 text-sm transition-colors hover:border-blue-600 dark:border-neutral-800 dark:hover:border-blue-400";

function CopyButton(props) {
  const [copied, setCopied] = createSignal(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(props.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };
  return (
    <button type="button" class={btn} onClick={copy} aria-label={`Copy ${props.label}`}>
      {copied() ? "Copied" : "Copy"}
    </button>
  );
}

function Card(props) {
  const ext = props.external ? { target: "_blank", rel: "noopener" } : {};
  return (
    <div class="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white px-5 py-4 dark:border-neutral-800 dark:bg-neutral-900">
      <div class="flex min-w-0 flex-col">
        <span class="text-xs font-medium uppercase tracking-wider text-stone-500 dark:text-neutral-400">
          {props.label}
        </span>
        <a class="text-lg font-semibold break-all" href={props.href} {...ext}>
          {props.value}
        </a>
      </div>
      <div class="flex gap-2">
        <a class={btn} href={props.href} {...ext}>
          {props.cta}
        </a>
        <CopyButton value={props.value} label={props.label} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <header class="mx-auto flex max-w-3xl justify-end px-6 pt-6">
        <ThemeToggle />
      </header>

      <main class="mx-auto max-w-3xl px-6 pt-16 pb-14 text-center">
        <p class="mb-2 text-sm tracking-widest text-stone-500 uppercase dark:text-neutral-400">Hello, I'm</p>
        <h1 class="mb-4 text-4xl leading-tight font-bold sm:text-6xl">{contact.name}</h1>
        <p class="mx-auto mb-4 inline-block rounded-full border border-stone-200 bg-white px-4 py-1.5 text-sm font-medium dark:border-neutral-800 dark:bg-neutral-900">
          {course.name} student
        </p>
        <p class="mx-auto mb-8 max-w-lg text-lg text-stone-500 dark:text-neutral-400">
          Let's talk. Reach me by email, phone call or WhatsApp — whichever is easiest for you.
        </p>
        <a
          class="inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-400 dark:text-neutral-950 dark:hover:bg-blue-300"
          href={`https://wa.me/${intl(contact.whatsapp)}`}
          target="_blank"
          rel="noopener"
        >
          Message me on WhatsApp
        </a>
      </main>

      <section class="mx-auto max-w-3xl px-6 py-6" id="course">
        <h2 class="mb-4 text-2xl font-semibold">Course project</h2>
        <div class="grid gap-3 rounded-2xl border border-stone-200 bg-white px-5 py-4 dark:border-neutral-800 dark:bg-neutral-900">
          <div class="flex flex-col">
            <span class="text-xs font-medium uppercase tracking-wider text-stone-500 dark:text-neutral-400">
              Course
            </span>
            <span class="text-lg font-semibold">{course.name}</span>
          </div>
          <div class="flex flex-col">
            <span class="text-xs font-medium uppercase tracking-wider text-stone-500 dark:text-neutral-400">
              Assignment
            </span>
            <span class="text-lg font-semibold">{course.assignment}</span>
          </div>
          <p class="text-sm text-stone-500 dark:text-neutral-400">
            This page is the deliverable: a website hosted on AWS Amplify.
          </p>
        </div>
      </section>

      <section class="mx-auto max-w-3xl px-6 py-6" id="contact">
        <h2 class="mb-4 text-2xl font-semibold">Get in touch</h2>
        <div class="grid gap-3">
          <Card label="Email" value={contact.email} href={`mailto:${contact.email}`} cta="Send email" />
          <Card label="Phone" value={contact.phone} href={`tel:+${intl(contact.phone)}`} cta="Call" />
          <Card
            label="WhatsApp"
            value={contact.whatsapp}
            href={`https://wa.me/${intl(contact.whatsapp)}`}
            cta="Chat"
            external
          />
        </div>
      </section>

      <footer class="px-6 py-10 text-center text-sm text-stone-500 dark:text-neutral-400">
        <p>
          © {new Date().getFullYear()} {contact.name}
        </p>
      </footer>
    </>
  );
}
