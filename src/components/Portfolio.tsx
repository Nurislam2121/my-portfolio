"use client";
import { useEffect, useMemo, useState } from "react";
import {
    contacts,
    skills,
    projects,
    services,
    process,
    timeline,
    type L,
    type Project,
} from "@/data/content";

type Lang = "ru" | "en";
const ui = {
    ru: {
        nav: ["Проекты", "Навыки", "Опыт", "Услуги", "Контакты"],
        role: "Frontend-разработчик",
        lead: "Делаю адаптивные интерфейсы на React, Next.js и TypeScript. Знаю Node.js и Django, поэтому могу довести проект до работающего продукта.",
        open: "Открыт к работе: Junior+ Frontend или фриланс. Алматы, удалённо",
        work: "Смотреть проекты",
        write: "Написать мне",
        cv: "Скачать резюме",
        projects: "Проекты",
        about: "Обо мне",
        aboutText:
            "Выпускник Innovative Technical College в Алматы. Сфокусирован на веб-разработке: уверенно работаю с JavaScript и React, углубляю TypeScript и Next.js, параллельно осваиваю Node.js и Express для серверной части. Ценю дедлайны и командную работу, быстро учусь.",
        all: "Все",
        demo: "Демо",
        code: "Код",
        task: "Задача",
        did: "Что сделал",
        res: "Результат",
        close: "Закрыть",
        skills: "Навыки",
        exp: "Опыт и образование",
        services: "Услуги",
        how: "Как я работаю",
        contact: "Напишите мне",
        name: "Имя",
        email: "Email",
        msg: "Сообщение",
        send: "Отправить сообщение",
        sending: "Отправляю...",
        ok: "Сообщение отправлено, отвечу в ближайшее время.",
        err: "Не удалось отправить. Напишите в Telegram или на почту.",
    },
    en: {
        nav: ["Projects", "Skills", "Experience", "Services", "Contact"],
        role: "Frontend developer",
        lead: "I build responsive interfaces with React, Next.js and TypeScript. I also know Node.js and Django, so I can take a project to a working product.",
        open: "Open to work: Junior+ Frontend or freelance. Almaty, remote",
        work: "View projects",
        write: "Contact me",
        cv: "Download CV",
        projects: "Projects",
        about: "About me",
        aboutText:
            "Graduate of Innovative Technical College in Almaty. Focused on web development: confident with JavaScript and React, deepening TypeScript and Next.js, and learning Node.js and Express for the server side. I value deadlines and teamwork, and learn fast.",
        all: "All",
        demo: "Demo",
        code: "Code",
        task: "Task",
        did: "What I did",
        res: "Result",
        close: "Close",
        skills: "Skills",
        exp: "Experience & education",
        services: "Services",
        how: "How I work",
        contact: "Get in touch",
        name: "Name",
        email: "Email",
        msg: "Message",
        send: "Send message",
        sending: "Sending...",
        ok: "Message sent. I will reply soon.",
        err: "Could not send. Please use Telegram or email.",
    },
};
const ids = ["projects", "skills", "experience", "services", "contact"];
const inp =
    "w-full rounded-lg border border-line bg-card px-4 py-3 text-sm outline-none focus:border-accent";
const btn =
    "rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5";

export function Portfolio() {
    const [lang, setLang] = useState<Lang>("ru");
    const [theme, setTheme] = useState<"dark" | "light">("dark");
    const [filter, setFilter] = useState("all");
    const [open, setOpen] = useState<Project | null>(null);
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">(
        "idle",
    );
    const u = ui[lang];
    const tr = (l: L) => l[lang];

    useEffect(() => {
        try {
            const s = localStorage.getItem("theme");
            if (s === "light" || s === "dark") setTheme(s);
            const l = localStorage.getItem("lang");
            if (l === "en" || l === "ru") setLang(l);
        } catch {}
    }, []);
    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        document.documentElement.lang = lang;
        try {
            localStorage.setItem("theme", theme);
            localStorage.setItem("lang", lang);
        } catch {}
    }, [theme, lang]);
    useEffect(() => {
        const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
        window.addEventListener("keydown", k);
        return () => window.removeEventListener("keydown", k);
    }, []);

    const techs = useMemo(
        () => Array.from(new Set(projects.flatMap((p) => p.stack))),
        [],
    );
    const shown = projects.filter(
        (p) => filter === "all" || p.stack.includes(filter),
    );

    async function submit(e: React.FormEvent) {
        e.preventDefault();
        setStatus("sending");
        try {
            const r = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            if (r.ok) {
                setStatus("ok");
                setForm({ name: "", email: "", message: "" });
            } else setStatus("err");
        } catch {
            setStatus("err");
        }
    }
    const h2 = "font-display text-2xl font-bold sm:text-3xl";

    return (
        <>
            <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
                    <a href="#top" className="font-display text-sm font-bold">
                        NM
                    </a>
                    <nav className="hidden gap-7 text-sm text-muted md:flex">
                        {ids.map((id, i) => (
                            <a
                                key={id}
                                href={`#${id}`}
                                className="hover:text-fg"
                            >
                                {u.nav[i]}
                            </a>
                        ))}
                    </nav>
                    <div className="flex gap-2 text-xs font-semibold">
                        <button
                            onClick={() => setLang(lang === "ru" ? "en" : "ru")}
                            className="rounded-full border border-line px-3 py-1.5"
                            aria-label="Language"
                        >
                            {lang === "ru" ? "EN" : "RU"}
                        </button>
                        <button
                            onClick={() =>
                                setTheme(theme === "dark" ? "light" : "dark")
                            }
                            className="rounded-full border border-line px-3 py-1.5"
                            aria-label="Theme"
                        >
                            {theme === "dark" ? "☀" : "☾"}
                        </button>
                    </div>
                </div>
            </header>

            <main id="top">
                <section className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:pt-24">
                    <div className="hero-in">
                        <p className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs text-muted">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-hot" />
                            {u.open}
                        </p>
                        <h1 className="mt-8 font-display text-[clamp(2.5rem,9vw,7rem)] font-extrabold leading-[0.95] tracking-tight">
                            {lang === "ru" ? "Нурислам" : "Nurislam"}
                            <br />
                            <span className="outline-text">
                                {lang === "ru" ? "Миванчин" : "Mivanchin"}
                            </span>
                        </h1>
                        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
                            <b className="text-fg">{u.role}.</b> {u.lead}
                        </p>
                        <div className="mt-10 flex flex-wrap gap-3">
                            <a
                                href="#projects"
                                className={`${btn} bg-accent text-bg`}
                            >
                                {u.work}
                            </a>
                            <a
                                href="#contact"
                                className={`${btn} border border-line`}
                            >
                                {u.write}
                            </a>
                            <a
                                href={contacts.resume}
                                download
                                className={`${btn} border border-line`}
                            >
                                {u.cv}
                            </a>
                        </div>
                    </div>
                </section>

                <section
                    id="about"
                    className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16"
                >
                    <div className="grid items-center gap-10 md:grid-cols-[220px_1fr]">
                        <div className="relative flex h-56 w-56 items-center justify-center overflow-hidden rounded-2xl border border-line bg-card font-display text-4xl text-accent">
                            НМ
                            <img
                                src="/photo1.jpg"
                                alt={
                                    lang === "ru"
                                        ? "Нурислам Миванчин"
                                        : "Nurislam Mivanchin"
                                }
                                onError={(e) =>
                                    (e.currentTarget.style.display = "none")
                                }
                                className="absolute inset-0 h-full w-full object-cover"
                            />
                        </div>
                        <div>
                            <h2 className={h2}>{u.about}</h2>
                            <p className="mt-5 max-w-xl leading-relaxed text-muted">
                                {u.aboutText}
                            </p>
                        </div>
                    </div>
                </section>

                <section
                    id="projects"
                    className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16"
                >
                    <h2 className={h2}>{u.projects}</h2>
                    <div className="mt-6 flex flex-wrap gap-2">
                        {["all", ...techs].map((t) => (
                            <button
                                key={t}
                                onClick={() => setFilter(t)}
                                aria-pressed={filter === t}
                                className={`rounded-full border px-4 py-1.5 text-xs font-medium ${filter === t ? "border-accent bg-accent text-bg" : "border-line text-muted hover:text-fg"}`}
                            >
                                {t === "all" ? u.all : t}
                            </button>
                        ))}
                    </div>
                    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {shown.map((p) => (
                            <button
                                key={p.id}
                                onClick={() => setOpen(p)}
                                className="flex flex-col rounded-2xl border border-line bg-card p-6 text-left hover:border-accent"
                            >
                                <img
                                    src={`/projects/${p.id}.png`}
                                    alt=""
                                    onError={(e) =>
                                        (e.currentTarget.style.display = "none")
                                    }
                                    className="mb-5 aspect-video w-full rounded-lg border border-line object-cover"
                                />
                                <span className="font-display text-xl font-bold">
                                    {p.name}
                                </span>
                                <span className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                                    {tr(p.desc)}
                                </span>
                                <span className="mt-5 flex flex-wrap gap-1.5">
                                    {p.stack.map((s) => (
                                        <span
                                            key={s}
                                            className="rounded-md bg-bg px-2 py-1 text-xs text-muted"
                                        >
                                            {s}
                                        </span>
                                    ))}
                                </span>
                            </button>
                        ))}
                    </div>
                </section>

                <section
                    id="skills"
                    className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16"
                >
                    <h2 className={h2}>{u.skills}</h2>
                    <div className="mt-8 grid gap-8 md:grid-cols-3">
                        {skills.map((g) => (
                            <div key={g.group.en}>
                                <h3 className="font-semibold text-accent">
                                    {tr(g.group)}
                                </h3>
                                <ul className="mt-3 space-y-2 text-sm text-muted">
                                    {g.items.map((i) => (
                                        <li key={i}>{i}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                <section
                    id="experience"
                    className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16"
                >
                    <h2 className={h2}>{u.exp}</h2>
                    <ol className="mt-8 border-l border-line">
                        {timeline.map((t) => (
                            <li
                                key={t.when}
                                className="relative pb-8 pl-6 last:pb-0"
                            >
                                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
                                <p className="text-xs text-muted">{t.when}</p>
                                <p className="font-semibold">{tr(t.t)}</p>
                                <p className="text-sm text-muted">{tr(t.d)}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                <section
                    id="services"
                    className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16"
                >
                    <h2 className={h2}>{u.services}</h2>
                    <div className="mt-8 grid gap-5 md:grid-cols-3">
                        {services.map((s) => (
                            <div
                                key={s.t.en}
                                className="rounded-2xl border border-line p-6"
                            >
                                <h3 className="font-semibold">{tr(s.t)}</h3>
                                <p className="mt-2 text-sm text-muted">
                                    {tr(s.d)}
                                </p>
                            </div>
                        ))}
                    </div>
                    <h3 className="mt-14 font-display text-xl font-bold">
                        {u.how}
                    </h3>
                    <ol className="mt-6 grid gap-4 md:grid-cols-4">
                        {process.map((s, i) => (
                            <li
                                key={i}
                                className="rounded-2xl bg-card p-5 text-sm"
                            >
                                <span className="font-display text-hot">
                                    {i + 1}
                                </span>
                                <p className="mt-2 text-muted">{tr(s)}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                <section
                    id="contact"
                    className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16"
                >
                    <h2 className={h2}>{u.contact}</h2>
                    <div className="mt-8 grid gap-10 md:grid-cols-2">
                        <form onSubmit={submit} className="space-y-4">
                            <input
                                className={inp}
                                required
                                placeholder={u.name}
                                aria-label={u.name}
                                value={form.name}
                                onChange={(e) =>
                                    setForm({ ...form, name: e.target.value })
                                }
                            />
                            <input
                                className={inp}
                                required
                                type="email"
                                placeholder={u.email}
                                aria-label={u.email}
                                value={form.email}
                                onChange={(e) =>
                                    setForm({ ...form, email: e.target.value })
                                }
                            />
                            <textarea
                                className={inp}
                                required
                                rows={5}
                                placeholder={u.msg}
                                aria-label={u.msg}
                                value={form.message}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        message: e.target.value,
                                    })
                                }
                            />
                            <button
                                disabled={status === "sending"}
                                className={`${btn} bg-accent text-bg disabled:opacity-60`}
                            >
                                {status === "sending" ? u.sending : u.send}
                            </button>
                            <p
                                role="status"
                                className={`text-sm ${status === "err" ? "text-hot" : "text-muted"}`}
                            >
                                {status === "ok"
                                    ? u.ok
                                    : status === "err"
                                      ? u.err
                                      : ""}
                            </p>
                        </form>
                        <ul className="space-y-4 text-lg">
                            {[
                                [
                                    "Telegram",
                                    contacts.telegram,
                                    "@nurislam210306",
                                ],
                                ["WhatsApp", contacts.whatsapp, "WhatsApp"],
                                [
                                    "Email",
                                    `mailto:${contacts.email}`,
                                    contacts.email,
                                ],
                                ["GitHub", contacts.github, "Nurislam2121"],
                            ].map(([k, h, v]) => (
                                <li key={k}>
                                    <span className="block text-xs text-muted">
                                        {k}
                                    </span>
                                    <a
                                        href={h}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:text-accent"
                                    >
                                        {v}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            </main>

            <footer className="border-t border-line py-8 text-center text-xs text-muted">
                © {new Date().getFullYear()}{" "}
                {lang === "ru" ? "Нурислам Миванчин" : "Nurislam Mivanchin"}
            </footer>

            {open && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={open.name}
                    className="fixed inset-0 z-40 flex items-end justify-center bg-black/60 p-4 sm:items-center"
                    onClick={() => setOpen(null)}
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-line bg-bg p-7"
                    >
                        <img
                            src={`/projects/${open.id}.png`}
                            alt={open.name}
                            onError={(e) =>
                                (e.currentTarget.style.display = "none")
                            }
                            className="mb-5 w-full rounded-lg border border-line"
                        />
                        <h3 className="font-display text-2xl font-bold">
                            {open.name}
                        </h3>
                        {(
                            [
                                [u.task, open.task],
                                [u.did, open.did],
                                [u.res, open.result],
                            ] as [string, L][]
                        ).map(([k, v]) => (
                            <div key={k} className="mt-5">
                                <p className="text-sm font-semibold text-accent">
                                    {k}
                                </p>
                                <p className="mt-1 text-sm leading-relaxed text-muted">
                                    {tr(v)}
                                </p>
                            </div>
                        ))}
                        <div className="mt-7 flex flex-wrap gap-3">
                            {open.demo && (
                                <a
                                    href={open.demo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`${btn} bg-accent text-bg`}
                                >
                                    {u.demo}
                                </a>
                            )}
                            <a
                                href={open.repo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${btn} border border-line`}
                            >
                                {u.code}
                            </a>
                            <button
                                onClick={() => setOpen(null)}
                                className={`${btn} border border-line`}
                            >
                                {u.close}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
