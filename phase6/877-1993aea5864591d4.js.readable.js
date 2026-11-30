(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [877], {
        23965: e => {
            e.exports = {
                shell: "ui_shell__Sx7sb",
                skip: "ui_skip__wAHCk",
                section: "ui_section__ysr2l",
                wrap: "ui_wrap__4ofPq",
                pageTop: "ui_pageTop__ALzT0",
                mono: "ui_mono__m5sMh",
                zoneTag: "ui_zoneTag__LUcCh",
                title: "ui_title__RGWiX",
                lead: "ui_lead__AtbYv",
                btn: "ui_btn__p_I8C",
                btnPrimary: "ui_btnPrimary__JzcgM",
                flipRtl: "ui_flipRtl__JKZ1k",
                header: "ui_header__nQ8Yk",
                brand: "ui_brand__dQu1Z",
                brandName: "ui_brandName__TKInT",
                nav: "ui_nav__nNthT",
                navLink: "ui_navLink__7iXAa",
                headerRight: "ui_headerRight__VlglZ",
                langs: "ui_langs__kN1jr",
                lang: "ui_lang__8a4Je",
                langsMenu: "ui_langsMenu__4a__g",
                headerCv: "ui_headerCv__2Fbtg",
                menuBtn: "ui_menuBtn__N8ZYO",
                menu: "ui_menu__dZZzT",
                menuList: "ui_menuList__ioz6J",
                menuLink: "ui_menuLink__nrVrx",
                menuClose: "ui_menuClose___Yr2C",
                menuFoot: "ui_menuFoot__OmGe9",
                footer: "ui_footer__CCdWi",
                footerGrid: "ui_footerGrid__Xhmaf",
                footerMark: "ui_footerMark__Y8HXD",
                footerRole: "ui_footerRole__sPnI_",
                footerList: "ui_footerList__in6yg",
                footerLink: "ui_footerLink__0M_VW",
                footerBase: "ui_footerBase__6SSYI",
                visuallyHidden: "ui_visuallyHidden__i6Ipl"
            }
        },
        23995: (e, a, i) => {
            "use strict";
            i.d(a, {
                CC: () => r,
                MF: () => n,
                Wy: () => s
            });
            var t = i(31947);
            let o = RegExp(`^${t.o2}/(fr|es|ar)(?=/|$)`);

            function r(e) {
                let a = e?.match(o);
                return a ? a[1] : null
            }
            let n = (e, a = "") => `${t.o2}${"en"===e?"":`/${e}`}${a?`/${a}`:""}/`;

            function s(e, a) {
                let i = e === t.o2 || e.startsWith(`${t.o2}/`) ? e.replace(o, t.o2).slice(t.o2.length).replace(/^\/+|\/+$/g, "") : null;
                return null === i ? null : n(a, i)
            }
        },
        31947: (e, a, i) => {
            "use strict";
            i.d(a, {
                qJ: () => u,
                o2: () => o,
                Be: () => n,
                Lt: () => f,
                oF: () => s,
                _w: () => v,
                Yx: () => g,
                BM: () => b,
                Pi: () => p,
                qx: () => C,
                aK: () => A,
                HX: () => r,
                W_: () => l,
                BX: () => h,
                Qx: () => d
            });
            var t = i(79044);
            let o = "/mohamedandaloussi",
                r = (e = "") => `${o}${e?`/${e}`:""}/`,
                n = "/images/salman/Salman-Khan-CV.pdf",
                s = "/images/mohamedandaloussi/profile",
                l = (e, a = 1280) => `/images/mohamedandaloussi/posts/${e}-${a}.webp`,
                c = {
                    nexus: "about",
                    museum: "artworks",
                    broadcast: "work",
                    corridor: "experience",
                    vault: "education",
                    forge: "lab",
                    tower: "contact"
                },
                d = ["nexus", "museum", "broadcast", "corridor", "vault", "forge", "tower"].map((e, a) => ({
                    id: e,
                    code: String(a).padStart(2, "0"),
                    path: c[e],
                    href: r(c[e]),
                    x: t.fA[a][0],
                    z: t.fA[a][1]
                })),
                p = [{
                    name: "/work",
                    href: r("work")
                }, {
                    name: "/art",
                    href: r("artworks")
                }, {
                    name: "/cv",
                    href: r("cv")
                }, {
                    name: "/about",
                    href: r("about")
                }, {
                    name: "/skills",
                    href: r("lab")
                }, {
                    name: "/experience",
                    href: r("experience")
                }, {
                    name: "/education",
                    href: r("education")
                }, {
                    name: "/contact",
                    href: r("contact")
                }, {
                    name: "/world",
                    href: r("world")
                }, {
                    name: "/home",
                    href: r()
                }],
                u = ["port", "education", "sport", "leisure", "brands"],
                m = {
                    "1": {
                        "title": "Airdrop at sunset — generated theme artwork",
                        "sector": "leisure"
                    },
                    "2": {
                        "title": "Field equipment — generated theme artwork",
                        "sector": "brands"
                    },
                    "3": {
                        "title": "Watchtower horizon — generated theme artwork",
                        "sector": "brands"
                    },
                    "4": {
                        "title": "Supply convoy — generated theme artwork",
                        "sector": "education"
                    },
                    "5": {
                        "title": "Operations room — generated theme artwork",
                        "sector": "brands"
                    },
                    "6": {
                        "title": "Dossier archive — generated theme artwork",
                        "sector": "sport"
                    },
                    "7": {
                        "title": "Communications bunker — generated theme artwork",
                        "sector": "sport"
                    },
                    "8": {
                        "title": "Hangar study — generated theme artwork",
                        "sector": "brands"
                    },
                    "9": {
                        "title": "Engineering workshop — generated theme artwork",
                        "sector": "port"
                    },
                    "10": {
                        "title": "Time corridor — generated theme artwork",
                        "sector": "port"
                    },
                    "11": {
                        "title": "Signal outpost — generated theme artwork",
                        "sector": "port"
                    },
                    "12": {
                        "title": "Field briefing — generated theme artwork",
                        "sector": "port"
                    },
                    "13": {
                        "title": "Training archive — generated theme artwork",
                        "sector": "port"
                    },
                    "14": {
                        "title": "Tactical terrain — generated theme artwork",
                        "sector": "port"
                    },
                    "15": {
                        "title": "Airdrop at sunset — generated theme artwork",
                        "sector": "port"
                    },
                    "16": {
                        "title": "Field equipment — generated theme artwork",
                        "sector": "port"
                    },
                    "17": {
                        "title": "Watchtower horizon — generated theme artwork",
                        "sector": "port"
                    },
                    "18": {
                        "title": "Supply convoy — generated theme artwork",
                        "sector": "port"
                    },
                    "19": {
                        "title": "Operations room — generated theme artwork",
                        "sector": "port"
                    },
                    "20": {
                        "title": "Dossier archive — generated theme artwork",
                        "sector": "port"
                    },
                    "21": {
                        "title": "Communications bunker — generated theme artwork",
                        "sector": "port"
                    },
                    "22": {
                        "title": "Hangar study — generated theme artwork",
                        "sector": "brands"
                    },
                    "23": {
                        "title": "Engineering workshop — generated theme artwork",
                        "sector": "brands"
                    },
                    "24": {
                        "title": "Time corridor — generated theme artwork",
                        "sector": "education"
                    },
                    "25": {
                        "title": "Signal outpost — generated theme artwork",
                        "sector": "education"
                    },
                    "26": {
                        "title": "Field briefing — generated theme artwork",
                        "sector": "education"
                    },
                    "27": {
                        "title": "Training archive — generated theme artwork",
                        "sector": "education"
                    },
                    "28": {
                        "title": "Tactical terrain — generated theme artwork",
                        "sector": "leisure"
                    },
                    "29": {
                        "title": "Airdrop at sunset — generated theme artwork",
                        "sector": "leisure"
                    },
                    "30": {
                        "title": "Field equipment — generated theme artwork",
                        "sector": "sport"
                    },
                    "31": {
                        "title": "Watchtower horizon — generated theme artwork",
                        "sector": "sport"
                    },
                    "32": {
                        "title": "Supply convoy — generated theme artwork",
                        "sector": "education"
                    },
                    "33": {
                        "title": "Operations room — generated theme artwork",
                        "sector": "leisure"
                    },
                    "34": {
                        "title": "Dossier archive — generated theme artwork",
                        "sector": "leisure"
                    }
                },
                g = [{
                    id: 1,
                    image: "/images/salman/theme/art-airdrop-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 2,
                    image: "/images/salman/theme/art-helmet-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 3,
                    image: "/images/salman/theme/art-watchtower-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 4,
                    image: "/images/salman/theme/art-convoy-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 5,
                    image: "/images/salman/theme/command-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 6,
                    image: "/images/salman/theme/archive-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 7,
                    image: "/images/salman/theme/communications-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 8,
                    image: "/images/salman/theme/gallery-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 9,
                    image: "/images/salman/theme/workbench-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 10,
                    image: "/images/salman/theme/corridor-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 11,
                    image: "/images/salman/theme/signal-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 12,
                    image: "/images/salman/theme/briefing-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 13,
                    image: "/images/salman/theme/vault-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 14,
                    image: "/images/salman/theme/terrain-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 15,
                    image: "/images/salman/theme/art-airdrop-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 16,
                    image: "/images/salman/theme/art-helmet-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 17,
                    image: "/images/salman/theme/art-watchtower-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 18,
                    image: "/images/salman/theme/art-convoy-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 19,
                    image: "/images/salman/theme/command-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 20,
                    image: "/images/salman/theme/archive-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 21,
                    image: "/images/salman/theme/communications-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 22,
                    image: "/images/salman/theme/gallery-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 23,
                    image: "/images/salman/theme/workbench-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 24,
                    image: "/images/salman/theme/corridor-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 25,
                    image: "/images/salman/theme/signal-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 26,
                    image: "/images/salman/theme/briefing-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 27,
                    image: "/images/salman/theme/vault-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 28,
                    image: "/images/salman/theme/terrain-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 29,
                    image: "/images/salman/theme/art-airdrop-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 30,
                    image: "/images/salman/theme/art-helmet-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 31,
                    image: "/images/salman/theme/art-watchtower-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 32,
                    image: "/images/salman/theme/art-convoy-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 33,
                    image: "/images/salman/theme/command-800.webp",
                    title: "",
                    category: "Graphic design"
                }, {
                    id: 34,
                    image: "/images/salman/theme/archive-800.webp",
                    title: "",
                    category: "Graphic design"
                }].map(e => ({
                    id: e.id,
                    image: e.image,
                    ...m[e.id]
                }));
            [12, 21, 9, 6, 24, 23, 13, 28, 31, 19, 22, 1, 7, 16].map(e => g.find(a => a.id === e));
            let v = (e, a) => e.replace(/-(480|800|1280)\.webp$/, `-${a}.webp`),
                h = [{
                    id: "1.jpg",
                    title: "Dicoaching",
                    image: "/images/services/optimized/1.webp",
                    original: "/images/services/1.jpg"
                }, {
                    id: "2.jpg",
                    title: "Gestion des ressources humaines",
                    image: "/images/services/optimized/2.webp",
                    original: "/images/services/2.jpg"
                }, {
                    id: "3.jpg",
                    title: "Gestion commerciale",
                    image: "/images/services/optimized/3.webp",
                    original: "/images/services/3.jpg"
                }, {
                    id: "4.jpg",
                    title: "Identit\xe9 visuelle",
                    image: "/images/services/optimized/4.webp",
                    original: "/images/services/4.jpg"
                }, {
                    id: "5.jpg",
                    title: "Formation linguistique",
                    image: "/images/services/optimized/5.webp",
                    original: "/images/services/5.jpg"
                }, {
                    id: "6.jpg",
                    title: "Impression et supports",
                    image: "/images/services/optimized/6.webp",
                    original: "/images/services/6.jpg"
                }, {
                    id: "7.jpg",
                    title: "Communication digitale",
                    image: "/images/services/optimized/7.webp",
                    original: "/images/services/7.jpg"
                }, {
                    id: "8.jpg",
                    title: "R\xe9f\xe9rences cr\xe9atives",
                    image: "/images/services/optimized/8.webp",
                    original: "/images/services/8.jpg"
                }].map((e, a) => ({
                    key: String(a + 1),
                    image: e.image
                })),
                b = [{
                    "id": "development",
                    "code": "CH 01",
                    "video": "IT.mp4",
                    "poster": "post-4",
                    "projectIds": ["salman-hridoy", "salman-brand", "salman-furqan", "postnexa", "toolhubpro", "prompt-library", "tech-with-salman", "salman-creative"],
                    "services": [],
                    "artIds": []
                }, {
                    "id": "branding",
                    "code": "CH 02",
                    "video": "Graphic_designer.mp4",
                    "poster": "post-1",
                    "projectIds": ["salman-hridoy", "salman-brand", "salman-furqan", "salman-creative"],
                    "services": [],
                    "artIds": []
                }, {
                    "id": "motion",
                    "code": "CH 03",
                    "video": "editing.mp4",
                    "poster": "post-12",
                    "projectIds": ["salman-furqan", "tech-with-salman"],
                    "services": [],
                    "artIds": []
                }, {
                    "id": "campaigns",
                    "code": "CH 04",
                    "video": "meta.mp4",
                    "poster": "post-10",
                    "projectIds": ["postnexa", "prompt-library"],
                    "services": [],
                    "artIds": []
                }, {
                    "id": "uiux",
                    "code": "CH 05",
                    "video": null,
                    "poster": "post-4",
                    "projectIds": ["salman-hridoy", "salman-brand", "salman-furqan", "postnexa", "toolhubpro", "prompt-library", "tech-with-salman", "salman-creative"],
                    "services": [],
                    "artIds": []
                }, {
                    "id": "photo",
                    "code": "CH 06",
                    "video": "photog.mp4",
                    "poster": "post-14",
                    "projectIds": ["salman-hridoy", "tech-with-salman", "salman-creative"],
                    "services": [],
                    "artIds": []
                }],
                f = "/images/mohamedandaloussi/laptop",
                E = (e, a, i, t, o = null) => ({
                    id: e,
                    project: o,
                    url: a,
                    video: `${f}/case-${e}.mp4`,
                    poster: `${f}/case-${e}.webp`,
                    href: i,
                    accent: t
                }),
                A = [{
                    "id": "salman-hridoy",
                    "project": "salman-hridoy",
                    "url": "https://salman-hridoy-portfolio.netlify.app/",
                    "video": null,
                    "poster": "/images/salman/projects/salman-hridoy-1191.webp",
                    "href": "/mohamedandaloussi/work/salman-hridoy/",
                    "accent": "#2f80ed"
                }, {
                    "id": "salman-brand",
                    "project": "salman-brand",
                    "url": "https://salman-brand-portfolio.netlify.app/",
                    "video": null,
                    "poster": "/images/salman/projects/salman-brand-1191.webp",
                    "href": "/mohamedandaloussi/work/salman-brand/",
                    "accent": "#38bdf8"
                }, {
                    "id": "salman-furqan",
                    "project": "salman-furqan",
                    "url": "https://salman-furqan-style-portfolio.netlify.app/",
                    "video": null,
                    "poster": "/images/salman/projects/salman-furqan-1191.webp",
                    "href": "/mohamedandaloussi/work/salman-furqan/",
                    "accent": "#f97316"
                }, {
                    "id": "postnexa",
                    "project": "postnexa",
                    "url": "https://postnexa.world/",
                    "video": null,
                    "poster": "/images/salman/projects/postnexa-1191.webp",
                    "href": "/mohamedandaloussi/work/postnexa/",
                    "accent": "#3b82f6"
                }, {
                    "id": "toolhubpro",
                    "project": "toolhubpro",
                    "url": "https://tool-hub-pro-01.netlify.app/",
                    "video": null,
                    "poster": "/images/salman/projects/toolhubpro-1191.webp",
                    "href": "/mohamedandaloussi/work/toolhubpro/",
                    "accent": "#2ec4b6"
                }, {
                    "id": "prompt-library",
                    "project": "prompt-library",
                    "url": "https://prompt-library01.netlify.app/",
                    "video": null,
                    "poster": "/images/salman/projects/prompt-library-1191.webp",
                    "href": "/mohamedandaloussi/work/prompt-library/",
                    "accent": "#a8754a"
                }, {
                    "id": "tech-with-salman",
                    "project": "tech-with-salman",
                    "url": "https://techwithsalman.netlify.app/",
                    "video": null,
                    "poster": "/images/salman/projects/tech-with-salman-1191.webp",
                    "href": "/mohamedandaloussi/work/tech-with-salman/",
                    "accent": "#c9a45c"
                }, {
                    "id": "salman-creative",
                    "project": "salman-creative",
                    "url": "https://salmandesigner24.wixstudio.com/my-site-8",
                    "video": null,
                    "poster": "/images/salman/projects/salman-creative-1191.webp",
                    "href": "/mohamedandaloussi/work/salman-creative/",
                    "accent": "#2f80ed"
                }],
                C = {
                    "baccalaureate": "2014–2016",
                    "fullstackDiploma": "In progress"
                }
        },
        40177: (e, a, i) => {
            "use strict";
            i.d(a, {
                default: () => f,
                o: () => b
            });
            var t = i(95155),
                o = i(12115),
                r = i(73321),
                n = i(89870),
                s = i(23995);
            let l = "portfolio-language",
                c = n.q,
                d = !1,
                p = new Set;

            function u(e) {
                return p.add(e), () => p.delete(e)
            }

            function m() {
                if (!d) {
                    d = !0;
                    try {
                        let e = window.localStorage.getItem(l);
                        e && n.IB.some(a => a.code === e) && (c = e)
                    } catch {}
                }
                return c
            }

            function g() {
                return n.q
            }

            function v(e) {
                if (e !== c) {
                    c = e;
                    try {
                        window.localStorage.setItem(l, e)
                    } catch {}
                    p.forEach(e => e())
                }
            }
            let h = (0, o.createContext)(null);

            function b() {
                let e = (0, o.useContext)(h);
                if (!e) throw Error("useLanguage must be used within LanguageProvider");
                return e
            }

            function f({
                children: e,
                className: a
            }) {
                let i = (0, r.usePathname)(),
                    l = (0, r.useRouter)(),
                    c = (0, s.CC)(i),
                    d = (0, o.useSyncExternalStore)(u, m, g),
                    p = c ?? d,
                    b = n.IB.find(e => e.code === p)?.dir ?? "ltr",
                    f = n.P9[p];
                (0, o.useEffect)(() => {
                    c && v(c)
                }, [c]), (0, o.useEffect)(() => {
                    document.documentElement.lang = p
                }, [p]);
                let E = (0, o.useCallback)(e => {
                        v(e);
                        let a = (0, s.Wy)(window.location.pathname, e);
                        a && a !== window.location.pathname && l.push(`${a}${window.location.hash}`, {
                            scroll: !1
                        })
                    }, [l]),
                    A = (0, o.useMemo)(() => ({
                        locale: p,
                        setLocale: E,
                        t: f,
                        dir: b
                    }), [p, E, f, b]);
                return (0, t.jsx)(h.Provider, {
                    value: A,
                    children: (0, t.jsx)("div", {
                        id: "portfolio-page",
                        dir: b,
                        lang: p,
                        className: a,
                        children: e
                    })
                })
            }
        },
        42481: (e, a, i) => {
            "use strict";
            i.d(a, {
                ProjectsProvider: () => c,
                GS: () => m,
                Wx: () => v,
                j5: () => u,
                Fj: () => p,
                YK: () => d,
                Ib: () => g
            });
            var t = i(95155),
                o = i(12115),
                r = i(40177);
            let n = {
                "en": {
                    "nav": {
                        "home": "Home",
                        "work": "Work",
                        "art": "Art",
                        "career": "Career",
                        "education": "Education",
                        "lab": "Lab",
                        "about": "About",
                        "contact": "Contact",
                        "world": "3D World",
                        "cv": "CV",
                        "menu": "Open menu",
                        "closeMenu": "Close menu",
                        "skip": "Skip to content",
                        "main": "Main navigation",
                        "language": "Language"
                    },
                    "nexus": {
                        "status": "TECH WITH SALMAN · Available for work",
                        "welcome": "Welcome to the creative universe of",
                        "tagline": "I design. I code. I create worlds.",
                        "roles": "Designer & Developer · UI/UX · Web Development · Graphic Design · Software & SaaS · AI Automation",
                        "enter": "Enter my universe",
                        "view": "View my work",
                        "cv": "Open my CV",
                        "scroll": "Scroll to pass through"
                    },
                    "directory": {
                        "label": "SK//VERSE · World directory",
                        "title": "Seven zones. One connected world.",
                        "lead": "Fly through them in 3D, or go straight to what you need. Both routes lead to the same real work.",
                        "explore": "Explore in 3D",
                        "zones": {
                            "nexus": {
                                "name": "The Nexus",
                                "role": "Identity & home"
                            },
                            "museum": {
                                "name": "Art Museum",
                                "role": "Graphic design & artwork"
                            },
                            "broadcast": {
                                "name": "Broadcast Station",
                                "role": "Projects on cinematic screens"
                            },
                            "corridor": {
                                "name": "Time Corridor",
                                "role": "Career & experience"
                            },
                            "vault": {
                                "name": "Knowledge Vault",
                                "role": "Education & documents"
                            },
                            "forge": {
                                "name": "Creative Forge",
                                "role": "Skills & experiments"
                            },
                            "tower": {
                                "name": "Signal Tower",
                                "role": "Contact & collaboration"
                            }
                        }
                    },
                    "identity": {
                        "label": "Zone 00 · The Nexus",
                        "languages": "Languages",
                        "softSkills": "Working style",
                        "soft": ["Effective communication", "Teamwork", "Time management", "Problem-solving", "Adaptability and flexibility"]
                    },
                    "museum": {
                        "label": "Zone 01 · Art Museum",
                        "title": "The infinite wall.",
                        "lead": "Generated tactical theme artwork. Decorative visuals, not client portfolio work.",
                        "allTitle": "Every artwork in the collection.",
                        "allLead": "Generated tactical theme artwork. Decorative visuals, not client portfolio work.",
                        "seeAll": "See all {count} artworks",
                        "filterLabel": "Filter generated artwork",
                        "filterAll": "All",
                        "sectors": {
                            "port": "Terrain & outposts",
                            "education": "Archives & briefing",
                            "sport": "Field equipment",
                            "leisure": "Cinematic studies",
                            "brands": "Operations & signals"
                        },
                        "open": "Open artwork: {title}",
                        "viewer": "Artwork viewer",
                        "close": "Close viewer",
                        "previous": "Previous artwork",
                        "next": "Next artwork",
                        "sector": "Sector",
                        "discipline": "Discipline",
                        "disciplineValue": "Generated environment art",
                        "designer": "Generated theme artwork"
                    },
                    "broadcast": {
                        "label": "Zone 02 · Broadcast Station",
                        "title": "Change the channel. See the work.",
                        "lead": "Explore the project channels. Legacy showreels remain pending replacement.",
                        "select": "Channel select",
                        "onAir": "On air",
                        "muted": "Muted preview",
                        "noVideo": "Live site captures",
                        "enter": "Enter project",
                        "all": "All projects",
                        "onScreen": "On this channel",
                        "channels": {
                            "development": {
                                "name": "Development",
                                "line": "Code becomes experience.",
                                "text": "Websites, applications, interfaces and development projects."
                            },
                            "branding": {
                                "name": "Branding",
                                "line": "Ideas made visual.",
                                "text": "Brand identities, social media creatives, print and digital visual communication."
                            },
                            "motion": {
                                "name": "Motion",
                                "line": "Stories that move.",
                                "text": "Creative editing, motion content and visual storytelling for brands."
                            },
                            "campaigns": {
                                "name": "Campaigns",
                                "line": "Messages that travel.",
                                "text": "Campaigns, digital communication and Meta advertising."
                            },
                            "uiux": {
                                "name": "UI/UX",
                                "line": "Interfaces people understand.",
                                "text": "Interfaces and product screens designed for clarity and everyday use."
                            },
                            "photo": {
                                "name": "Photography",
                                "line": "Light, image, identity.",
                                "text": "Visual storytelling, personal image building and branded content creation."
                            }
                        },
                        "services": {
                            "1": "Dicoaching",
                            "2": "HR management",
                            "3": "Sales management",
                            "4": "Visual identity",
                            "5": "Language training",
                            "6": "Print and materials",
                            "7": "Digital communication",
                            "8": "Creative references"
                        },
                        "workTitle": "Selected projects, on every channel.",
                        "workLead": "Eight real projects by Salman Khan: portfolios, digital tools and software platforms.",
                        "grid": "Selected projects",
                        "clients": "Project brands"
                    },
                    "project": {
                        "back": "All projects",
                        "facts": "Project facts",
                        "type": "Type",
                        "sector": "Sector",
                        "studio": "Studio",
                        "site": "Live site",
                        "visit": "Visit the live site",
                        "next": "Next project",
                        "newTab": "opens in a new tab",
                        "overview": "Overview"
                    },
                    "corridor": {
                        "label": "Zone 03 · Time Corridor",
                        "title": "From 2019 to today, one corridor.",
                        "lead": "Professional experience verified against my published portfolio and CV.",
                        "stop": "Stop"
                    },
                    "vault": {
                        "label": "Zone 04 · Knowledge Vault",
                        "title": "What I studied, on display.",
                        "lead": "Verified education and the CV published on my portfolio.",
                        "period": "Period",
                        "institution": "Institution",
                        "qualification": "Qualification",
                        "open": "Open case",
                        "opened": "Open",
                        "documents": "Documents"
                    },
                    "forge": {
                        "label": "Zone 05 · Creative Forge",
                        "title": "Proof, not percentages.",
                        "lead": "Four workstations you can actually use. Each one shows how I work, with real material.",
                        "tabs": "Workstations",
                        "tools": "Tools on the bench",
                        "design": {
                            "name": "Design",
                            "title": "Read a layout in values",
                            "text": "Slide to strip the colour from a real campaign. What remains is the hierarchy that makes it work.",
                            "before": "Value study",
                            "after": "Final design",
                            "slider": "Comparison position"
                        },
                        "code": {
                            "name": "Code",
                            "title": "Change the interface, read the CSS",
                            "text": "A live component. Move a control and the interface and its code change together.",
                            "radius": "Corners",
                            "weight": "Weight",
                            "accent": "Accent",
                            "lime": "Lime",
                            "cyan": "Cyan",
                            "demoTitle": "Start a project",
                            "demoText": "A short brief is enough.",
                            "demoCta": "Let's talk"
                        },
                        "motion": {
                            "name": "Motion",
                            "title": "Scrub the edit",
                            "text": "Drag through a real video edit and stop on any frame.",
                            "scrub": "Timeline position",
                            "play": "Play",
                            "pause": "Pause"
                        },
                        "marketing": {
                            "name": "Marketing",
                            "title": "Walk through a campaign",
                            "text": "Real creatives from a real campaign, shown the way people meet them in the feed.",
                            "prev": "Previous creative",
                            "next": "Next creative",
                            "sponsored": "Campaign creative"
                        }
                    },
                    "tower": {
                        "label": "Zone 06 · Signal Tower",
                        "title": "You've explored my universe. Now let's build yours.",
                        "lead": "Write a short brief. This opens your email app; review and send it there.",
                        "name": "Your name",
                        "email": "Your email",
                        "message": "Your project",
                        "send": "Open email draft",
                        "sending": "Opening email app…",
                        "ok": "Your email application was requested. Nothing has been sent.",
                        "failed": "Your email application could not be opened. Please use the email link.",
                        "badName": "Please enter your name.",
                        "badEmail": "Please enter a valid email address.",
                        "badMessage": "Please describe your project in a few words.",
                        "direct": "Direct channels",
                        "mail": "Email",
                        "whatsapp": "WhatsApp",
                        "finale": "Seven zones. One signature."
                    },
                    "footer": {
                        "explore": "Explore",
                        "connect": "Connect",
                        "top": "Back to top",
                        "role": "Designer & Developer"
                    },
                    "cv": {
                        "label": "Digital CV",
                        "title": "Curriculum vitae",
                        "role": "Designer & Developer",
                        "summary": "Designer & Developer based in Karachi, Pakistan, working across UI/UX Design, Web Development, Graphic Design, Software & SaaS, and AI Automation. Available for work · Remote worldwide.",
                        "experience": "Professional experience",
                        "education": "Education",
                        "skills": "Technical skills",
                        "languages": "Languages · details on request",
                        "soft": "Soft skills",
                        "contact": "Contact",
                        "download": "Download PDF",
                        "print": "Print this page"
                    },
                    "os": {
                        "open": "Open SK//OS",
                        "subtitle": "Personal creative system",
                        "search": "Search projects, CV, skills, artworks…",
                        "searchLabel": "Search the portfolio",
                        "empty": "Nothing found. Try /work, /art or /cv.",
                        "close": "Close SK//OS",
                        "closeWindow": "Close {name}",
                        "shortcut": "Ctrl K",
                        "moveHint": "Drag the title bar, or focus it and use the arrow keys.",
                        "apps": {
                            "projects": "Projects",
                            "gallery": "Gallery",
                            "cv": "My CV",
                            "diplomas": "Diplomas",
                            "terminal": "Terminal",
                            "cinema": "Cinema",
                            "world": "World",
                            "contact": "Contact",
                            "settings": "Settings"
                        },
                        "groups": {
                            "commands": "Commands",
                            "zones": "Zones",
                            "projects": "Projects",
                            "art": "Artworks",
                            "career": "Career"
                        },
                        "terminal": {
                            "intro": "SK//OS terminal. Type help to see the commands.",
                            "help": "Available commands:",
                            "unknown": "Unknown command:",
                            "label": "Terminal command"
                        },
                        "settings": {
                            "quality": "Visual quality",
                            "high": "High",
                            "balanced": "Balanced",
                            "lite": "Lite",
                            "language": "Language",
                            "motion": "Reduced motion follows your device setting."
                        },
                        "cinema": "Sound stays off until you turn it on in the player.",
                        "openPage": "Open full page",
                        "backToGallery": "Back to gallery"
                    },
                    "dive": {
                        "studio": "my studio",
                        "portfolio": "portfolio",
                        "contacts": "contacts",
                        "discuss": "discuss a project",
                        "script": "design & code",
                        "hint": "scroll into the work",
                        "skip": "Skip the cases",
                        "prevLines": ["previous", "case"],
                        "nextLines": ["next", "case"],
                        "continue": "continue",
                        "open": "Open the case",
                        "roles": "Designer & Developer based in Karachi, Pakistan, working across UI/UX Design, Web Development, Graphic Design, Software & SaaS, and AI Automation. Available for work · Remote worldwide.",
                        "screen": "Case on the laptop screen",
                        "campaign": "CAMPAIGN DESIGN",
                        "city": "KARACHI",
                        "tanja": "Social campaign creatives for the marina: open days, berths, kiosks and the Copa del Estrecho.",
                        "motionTitle": "MOTION REEL",
                        "motionRow": "VIDEO EDITING",
                        "sites": {
                            "tangierport": {
                                "title": "KARACHI CITY PORT",
                                "kind": "PORT WEBSITE",
                                "text": "At the foot of the medina: Morocco's largest cruise port, Tanja Marina Bay, fast ferries to Tarifa, heritage and events."
                            },
                            "crafters": {
                                "title": "TECH WITH SALMAN",
                                "kind": "WEB AGENCY",
                                "text": "Tech With Salman is a web agency in Karachi, Pakistan: website design, SaaS, mobile apps, branding and video."
                            },
                            "portazur": {
                                "title": "PORT AZUR",
                                "kind": "MARINA & PORT",
                                "text": "Salt air in a browser: tap a free berth on the live pontoon map, price your stay and check the tides before you sail in."
                            },
                            "atlasnest": {
                                "title": "ATLAS NEST",
                                "kind": "REAL ESTATE",
                                "text": "Architecture-magazine storytelling meets a precise property search across Morocco’s most coveted addresses."
                            }
                        },
                        "concept": "CONCEPT",
                        "robot": {
                            "hi": "Hi!",
                            "note": "We're here for you."
                        }
                    },
                    "reach": {
                        "open": "Call or message Salman",
                        "title": "Let's talk",
                        "call": "Call",
                        "whatsapp": "WhatsApp",
                        "email": "Email",
                        "contactPage": "Contact page",
                        "close": "Close",
                        "website": "Website",
                        "socials": "Social networks",
                        "dark": "Dark mode",
                        "language": "Language"
                    },
                    "menu": {
                        "label": "Menu",
                        "display": "Display",
                        "light": "Light",
                        "dark": "Dark",
                        "search": "Search everything",
                        "follow": "Follow"
                    },
                    "gallery": {
                        "label": "Gallery of posts and media",
                        "kicker": "GENERATED TACTICAL ART",
                        "title": "Posts & media",
                        "enter": "See all posts",
                        "hint": ["Scroll or drag to walk round", "Click a post to look closer"],
                        "focusHint": ["Click the post to open it", "Esc or click away to step back"],
                        "open": "Open the post",
                        "look": "Click to see the post",
                        "gallery": "Gallery",
                        "list": "List",
                        "listTitle": "All posts"
                    },
                    "drive": {
                        "kicker": "Curriculum vitae · Salman Khan",
                        "schooling": "Diplomas & schooling",
                        "experience": "Experience.",
                        "education": "Education.",
                        "skills": "Skills.",
                        "download": "Download my CV"
                    },
                    "home": {
                        "label": "CV control panel",
                        "tabs": {
                            "experience": "Experience",
                            "diplomas": "Diplomas",
                            "skills": "Skills",
                            "soft": "Soft skills",
                            "languages": "Languages"
                        },
                        "live": "Live",
                        "timeline": "Timeline",
                        "tools": "tools",
                        "level": "Level",
                        "speaking": "Now speaking",
                        "showing": "Showing",
                        "count": {
                            "experience": "roles",
                            "diplomas": "diplomas",
                            "skills": "skill families",
                            "soft": "soft skills",
                            "languages": "languages"
                        },
                        "previous": "Previous",
                        "next": "Next",
                        "actions": "Quick actions"
                    },
                    "alt": {
                        "art": "{title}, generated decorative theme artwork",
                        "project": "{title}, a project by Salman Khan",
                        "portrait": "Salman Khan — supplied character image"
                    },
                    "offline": {
                        "kicker": "End of transmission",
                        "title": "Thanks for watching.",
                        "text": "Before you log off: let's make the next one together.",
                        "off": "Signed off · see you soon",
                        "standby": "Please stand by",
                        "channel": "SK//TV · CH 02",
                        "label": "An old television on a hill that switches off as you scroll",
                        "email": "Email",
                        "whatsapp": "WhatsApp"
                    },
                    "world": {
                        "title": "Explore the universe",
                        "lead": "Seven connected zones. The restored 3D architecture is preserved.",
                        "fastTravel": "Fast travel",
                        "controls": "WASD or arrows: fly · Drag: orbit · E: enter · M: map",
                        "touch": "Tap a destination and the drone flies there.",
                        "enter": "Enter {zone}",
                        "pressE": "Press E",
                        "exit": "Professional mode",
                        "hub": "Return to hub",
                        "map": "World map",
                        "visited": "Visited",
                        "loading": "Starting the world…",
                        "lite": "Lite mode shows the map instead of real-time 3D.",
                        "start3d": "Start the 3D world",
                        "failed": "3D couldn't start on this device. The map works just the same.",
                        "near": "Nearby"
                    }
                },
                "fr": {
                    "nav": {
                        "home": "Accueil",
                        "work": "Travaux",
                        "art": "Art",
                        "career": "Parcours",
                        "education": "Formation",
                        "lab": "Labo",
                        "about": "À propos",
                        "contact": "Contact",
                        "world": "Monde 3D",
                        "cv": "CV",
                        "menu": "Ouvrir le menu",
                        "closeMenu": "Fermer le menu",
                        "skip": "Aller au contenu",
                        "main": "Navigation principale",
                        "language": "Langue"
                    },
                    "nexus": {
                        "status": "TECH WITH SALMAN · Available for work",
                        "welcome": "Bienvenue dans l'univers créatif de",
                        "tagline": "Je conçois. Je code. Je crée des mondes.",
                        "roles": "Designer & Developer · UI/UX · Web Development · Graphic Design · Software & SaaS · AI Automation",
                        "enter": "Entrer dans mon univers",
                        "view": "Voir mes travaux",
                        "cv": "Ouvrir mon CV",
                        "scroll": "Faites défiler pour traverser"
                    },
                    "directory": {
                        "label": "SK//VERSE · Plan du monde",
                        "title": "Sept zones. Un seul monde connecté.",
                        "lead": "Survolez-les en 3D, ou allez droit à l'essentiel. Les deux chemins mènent au même travail réel.",
                        "explore": "Explorer en 3D",
                        "zones": {
                            "nexus": {
                                "name": "Le Nexus",
                                "role": "Identité et accueil"
                            },
                            "museum": {
                                "name": "Musée d'art",
                                "role": "Design graphique et créations"
                            },
                            "broadcast": {
                                "name": "Station de diffusion",
                                "role": "Projets sur écrans cinéma"
                            },
                            "corridor": {
                                "name": "Couloir du temps",
                                "role": "Parcours et expérience"
                            },
                            "vault": {
                                "name": "Coffre du savoir",
                                "role": "Formation et documents"
                            },
                            "forge": {
                                "name": "Forge créative",
                                "role": "Compétences et expériences"
                            },
                            "tower": {
                                "name": "Tour du signal",
                                "role": "Contact et collaboration"
                            }
                        }
                    },
                    "identity": {
                        "label": "Zone 00 · Le Nexus",
                        "languages": "Langues",
                        "softSkills": "Manière de travailler",
                        "soft": ["Communication efficace", "Travail d'équipe", "Gestion du temps", "Résolution de problèmes", "Adaptabilité et flexibilité"]
                    },
                    "museum": {
                        "label": "Zone 01 · Musée d'art",
                        "title": "Le mur infini.",
                        "lead": "Generated tactical theme artwork. Decorative visuals, not client portfolio work.",
                        "allTitle": "Toutes les créations de la collection.",
                        "allLead": "Generated tactical theme artwork. Decorative visuals, not client portfolio work.",
                        "seeAll": "Voir les {count} créations",
                        "filterLabel": "Filter generated artwork",
                        "filterAll": "Toutes",
                        "sectors": {
                            "port": "Terrain & outposts",
                            "education": "Archives & briefing",
                            "sport": "Field equipment",
                            "leisure": "Cinematic studies",
                            "brands": "Operations & signals"
                        },
                        "open": "Ouvrir la création : {title}",
                        "viewer": "Visionneuse",
                        "close": "Fermer la visionneuse",
                        "previous": "Création précédente",
                        "next": "Création suivante",
                        "sector": "Secteur",
                        "discipline": "Discipline",
                        "disciplineValue": "Generated environment art",
                        "designer": "Generated theme artwork"
                    },
                    "broadcast": {
                        "label": "Zone 02 · Station de diffusion",
                        "title": "Changez de chaîne. Découvrez le travail.",
                        "lead": "Explore the project channels. Legacy showreels remain pending replacement.",
                        "select": "Sélection de la chaîne",
                        "onAir": "À l'antenne",
                        "muted": "Aperçu muet",
                        "noVideo": "Captures de sites en ligne",
                        "enter": "Entrer dans le projet",
                        "all": "Tous les projets",
                        "onScreen": "Sur cette chaîne",
                        "channels": {
                            "development": {
                                "name": "Développement",
                                "line": "Le code devient expérience.",
                                "text": "Sites web, applications, interfaces et projets de développement."
                            },
                            "branding": {
                                "name": "Branding",
                                "line": "Des idées rendues visibles.",
                                "text": "Identités de marque, créations pour les réseaux sociaux, communication visuelle print et digitale."
                            },
                            "motion": {
                                "name": "Motion",
                                "line": "Des histoires en mouvement.",
                                "text": "Montage créatif, contenus motion et storytelling visuel pour les marques."
                            },
                            "campaigns": {
                                "name": "Campagnes",
                                "line": "Des messages qui voyagent.",
                                "text": "Campagnes, communication digitale et publicité Meta."
                            },
                            "uiux": {
                                "name": "UI/UX",
                                "line": "Des interfaces qu'on comprend.",
                                "text": "Interfaces et écrans produit pensés pour la clarté et l'usage quotidien."
                            },
                            "photo": {
                                "name": "Photographie",
                                "line": "Lumière, image, identité.",
                                "text": "Storytelling visuel, image personnelle et création de contenu de marque."
                            }
                        },
                        "services": {
                            "1": "Dicoaching",
                            "2": "Gestion des ressources humaines",
                            "3": "Gestion commerciale",
                            "4": "Identité visuelle",
                            "5": "Formation linguistique",
                            "6": "Impression et supports",
                            "7": "Communication digitale",
                            "8": "Références créatives"
                        },
                        "workTitle": "Projets sélectionnés, sur toutes les chaînes.",
                        "workLead": "Eight real projects by Salman Khan: portfolios, digital tools and software platforms.",
                        "grid": "Selected projects",
                        "clients": "Project brands"
                    },
                    "project": {
                        "back": "Tous les projets",
                        "facts": "Fiche projet",
                        "type": "Type",
                        "sector": "Secteur",
                        "studio": "Studio",
                        "site": "Site en ligne",
                        "visit": "Visiter le site",
                        "next": "Projet suivant",
                        "newTab": "s'ouvre dans un nouvel onglet",
                        "overview": "Présentation"
                    },
                    "corridor": {
                        "label": "Zone 03 · Couloir du temps",
                        "title": "From 2019 to today, one corridor.",
                        "lead": "Professional experience verified against my published portfolio and CV.",
                        "stop": "Étape"
                    },
                    "vault": {
                        "label": "Zone 04 · Coffre du savoir",
                        "title": "Ce que j'ai étudié, exposé ici.",
                        "lead": "Verified education and the CV published on my portfolio.",
                        "period": "Période",
                        "institution": "Établissement",
                        "qualification": "Qualification",
                        "open": "Ouvrir la vitrine",
                        "opened": "Ouverte",
                        "documents": "Documents"
                    },
                    "forge": {
                        "label": "Zone 05 · Forge créative",
                        "title": "Des preuves, pas des pourcentages.",
                        "lead": "Quatre postes de travail à utiliser vraiment. Chacun montre ma façon de travailler, avec de vraies matières.",
                        "tabs": "Postes de travail",
                        "tools": "Les outils sur l'établi",
                        "design": {
                            "name": "Design",
                            "title": "Lire une mise en page en valeurs",
                            "text": "Glissez pour retirer la couleur d'une vraie campagne. Il reste la hiérarchie qui la fait fonctionner.",
                            "before": "Étude de valeurs",
                            "after": "Design final",
                            "slider": "Position de la comparaison"
                        },
                        "code": {
                            "name": "Code",
                            "title": "Modifiez l'interface, lisez le CSS",
                            "text": "Un composant vivant. Déplacez un réglage : l'interface et son code changent ensemble.",
                            "radius": "Angles",
                            "weight": "Graisse",
                            "accent": "Accent",
                            "lime": "Citron vert",
                            "cyan": "Cyan",
                            "demoTitle": "Lancer un projet",
                            "demoText": "Un court brief suffit.",
                            "demoCta": "Discutons"
                        },
                        "motion": {
                            "name": "Motion",
                            "title": "Parcourez le montage",
                            "text": "Faites glisser le curseur dans un vrai montage vidéo et arrêtez-vous sur n'importe quelle image.",
                            "scrub": "Position sur la timeline",
                            "play": "Lecture",
                            "pause": "Pause"
                        },
                        "marketing": {
                            "name": "Marketing",
                            "title": "Parcourez une campagne",
                            "text": "De vraies créations d'une vraie campagne, telles qu'on les rencontre dans le fil.",
                            "prev": "Création précédente",
                            "next": "Création suivante",
                            "sponsored": "Création de campagne"
                        }
                    },
                    "tower": {
                        "label": "Zone 06 · Tour du signal",
                        "title": "Vous avez exploré mon univers. Construisons le vôtre.",
                        "lead": "Write a short brief. This opens your email app; review and send it there.",
                        "name": "Votre nom",
                        "email": "Votre e-mail",
                        "message": "Votre projet",
                        "send": "Open email draft",
                        "sending": "Opening email app…",
                        "ok": "Your email application was requested. Nothing has been sent.",
                        "failed": "Your email application could not be opened. Please use the email link.",
                        "badName": "Veuillez indiquer votre nom.",
                        "badEmail": "Veuillez indiquer une adresse e-mail valide.",
                        "badMessage": "Décrivez votre projet en quelques mots.",
                        "direct": "Contact direct",
                        "mail": "E-mail",
                        "whatsapp": "WhatsApp",
                        "finale": "Sept zones. Une signature."
                    },
                    "footer": {
                        "explore": "Explorer",
                        "connect": "Échanger",
                        "top": "Haut de page",
                        "role": "Designer & Developer"
                    },
                    "cv": {
                        "label": "CV numérique",
                        "title": "Curriculum vitae",
                        "role": "Designer & Developer",
                        "summary": "Designer & Developer based in Karachi, Pakistan, working across UI/UX Design, Web Development, Graphic Design, Software & SaaS, and AI Automation. Available for work · Remote worldwide.",
                        "experience": "Expérience professionnelle",
                        "education": "Formation",
                        "skills": "Compétences techniques",
                        "languages": "Languages · details on request",
                        "soft": "Compétences humaines",
                        "contact": "Contact",
                        "download": "Télécharger le PDF",
                        "print": "Imprimer cette page"
                    },
                    "os": {
                        "open": "Ouvrir SK//OS",
                        "subtitle": "Système créatif personnel",
                        "search": "Rechercher projets, CV, compétences, créations…",
                        "searchLabel": "Rechercher dans le portfolio",
                        "empty": "Aucun résultat. Essayez /work, /art ou /cv.",
                        "close": "Fermer SK//OS",
                        "closeWindow": "Fermer {name}",
                        "shortcut": "Ctrl K",
                        "moveHint": "Faites glisser la barre de titre, ou sélectionnez-la et utilisez les flèches.",
                        "apps": {
                            "projects": "Projets",
                            "gallery": "Galerie",
                            "cv": "Mon CV",
                            "diplomas": "Diplômes",
                            "terminal": "Terminal",
                            "cinema": "Cinéma",
                            "world": "Monde",
                            "contact": "Contact",
                            "settings": "Réglages"
                        },
                        "groups": {
                            "commands": "Commandes",
                            "zones": "Zones",
                            "projects": "Projets",
                            "art": "Créations",
                            "career": "Parcours"
                        },
                        "terminal": {
                            "intro": "Terminal SK//OS. Tapez help pour voir les commandes.",
                            "help": "Commandes disponibles :",
                            "unknown": "Commande inconnue :",
                            "label": "Commande du terminal"
                        },
                        "settings": {
                            "quality": "Qualité visuelle",
                            "high": "Haute",
                            "balanced": "Équilibrée",
                            "lite": "Légère",
                            "language": "Langue",
                            "motion": "La réduction des animations suit le réglage de votre appareil."
                        },
                        "cinema": "Le son reste coupé tant que vous ne l'activez pas dans le lecteur.",
                        "openPage": "Ouvrir la page complète",
                        "backToGallery": "Retour à la galerie"
                    },
                    "dive": {
                        "studio": "mon studio",
                        "portfolio": "portfolio",
                        "contacts": "contacts",
                        "discuss": "parlons projet",
                        "script": "design & code",
                        "hint": "défilez dans le travail",
                        "skip": "Passer les projets",
                        "prevLines": ["projet", "précédent"],
                        "nextLines": ["projet", "suivant"],
                        "continue": "continuer",
                        "open": "Ouvrir le projet",
                        "roles": "Designer & Developer based in Karachi, Pakistan, working across UI/UX Design, Web Development, Graphic Design, Software & SaaS, and AI Automation. Available for work · Remote worldwide.",
                        "screen": "Projet affiché sur l'écran du portable",
                        "campaign": "DESIGN DE CAMPAGNE",
                        "city": "KARACHI",
                        "tanja": "Créations pour les réseaux sociaux de la marina : journées portes ouvertes, anneaux, kiosques et Copa del Estrecho.",
                        "motionTitle": "MONTAGE VIDÉO",
                        "motionRow": "MONTAGE VIDÉO",
                        "sites": {
                            "tangierport": {
                                "title": "KARACHI CITY PORT",
                                "kind": "SITE PORTUAIRE",
                                "text": "Au pied de la médina : le premier port de croisière du Maroc, Tanja Marina Bay, les ferries rapides vers Tarifa, le patrimoine et les événements."
                            },
                            "crafters": {
                                "title": "TECH WITH SALMAN",
                                "kind": "AGENCE WEB",
                                "text": "Tech With Salman, agence web à Tanger : création de sites web, SaaS, applications mobiles, branding et vidéo pour les entreprises au Maroc."
                            },
                            "portazur": {
                                "title": "PORT AZUR",
                                "kind": "MARINA & PORT",
                                "text": "L’air marin dans le navigateur : choisissez un anneau libre sur le plan, calculez votre séjour et consultez les marées."
                            },
                            "atlasnest": {
                                "title": "ATLAS NEST",
                                "kind": "IMMOBILIER",
                                "text": "Le récit d’un magazine d’architecture et une recherche précise parmi les adresses les plus prisées du Maroc."
                            }
                        },
                        "concept": "CONCEPT",
                        "robot": {
                            "hi": "Salut !",
                            "note": "On est là pour toi."
                        }
                    },
                    "reach": {
                        "open": "Call or message Salman",
                        "title": "Parlons-en",
                        "call": "Appeler",
                        "whatsapp": "WhatsApp",
                        "email": "E-mail",
                        "contactPage": "Page contact",
                        "close": "Fermer",
                        "website": "Site web",
                        "socials": "Réseaux sociaux",
                        "dark": "Mode sombre",
                        "language": "Langue"
                    },
                    "menu": {
                        "label": "Menu",
                        "display": "Affichage",
                        "light": "Clair",
                        "dark": "Sombre",
                        "search": "Tout rechercher",
                        "follow": "Suivre"
                    },
                    "gallery": {
                        "label": "Galerie de posts et médias",
                        "kicker": "GENERATED TACTICAL ART",
                        "title": "Posts & médias",
                        "enter": "Voir tous les posts",
                        "hint": ["Faites défiler ou glissez pour avancer", "Cliquez un post pour le voir de près"],
                        "focusHint": ["Cliquez le post pour l'ouvrir", "Échap ou cliquez à côté pour reculer"],
                        "open": "Ouvrir le post",
                        "look": "Cliquez pour voir le post",
                        "gallery": "Galerie",
                        "list": "Liste",
                        "listTitle": "Tous les posts"
                    },
                    "drive": {
                        "kicker": "Curriculum vitae · Salman Khan",
                        "schooling": "Diplômes et études",
                        "experience": "Expérience.",
                        "education": "Formation.",
                        "skills": "Compétences.",
                        "download": "Télécharger mon CV"
                    },
                    "home": {
                        "label": "Panneau de contrôle du CV",
                        "tabs": {
                            "experience": "Expérience",
                            "diplomas": "Diplômes",
                            "skills": "Compétences",
                            "soft": "Savoir-être",
                            "languages": "Langues"
                        },
                        "live": "En direct",
                        "timeline": "Parcours",
                        "tools": "outils",
                        "level": "Niveau",
                        "speaking": "En ce moment",
                        "showing": "Affiché",
                        "count": {
                            "experience": "postes",
                            "diplomas": "diplômes",
                            "skills": "familles de compétences",
                            "soft": "qualités",
                            "languages": "langues"
                        },
                        "previous": "Précédent",
                        "next": "Suivant",
                        "actions": "Actions rapides"
                    },
                    "alt": {
                        "art": "{title}, generated decorative theme artwork",
                        "project": "{title}, a project by Salman Khan",
                        "portrait": "Salman Khan — supplied character image"
                    },
                    "offline": {
                        "kicker": "Fin de l'émission",
                        "title": "Merci de votre visite.",
                        "text": "Avant de vous déconnecter : faisons le prochain ensemble.",
                        "off": "Fin de transmission · à bientôt",
                        "standby": "Veuillez patienter",
                        "channel": "SK//TV · CH 02",
                        "label": "Un vieux téléviseur sur une colline qui s'éteint quand vous défilez",
                        "email": "E-mail",
                        "whatsapp": "WhatsApp"
                    },
                    "world": {
                        "title": "Explorer l'univers",
                        "lead": "Seven connected zones. The restored 3D architecture is preserved.",
                        "fastTravel": "Voyage rapide",
                        "controls": "ZQSD, WASD ou flèches : voler · Glisser : tourner · E : entrer · M : carte",
                        "touch": "Touchez une destination et le drone s'y rend.",
                        "enter": "Entrer : {zone}",
                        "pressE": "Appuyez sur E",
                        "exit": "Mode professionnel",
                        "hub": "Retour au hub",
                        "map": "Carte du monde",
                        "visited": "Visitée",
                        "loading": "Démarrage du monde…",
                        "lite": "Le mode léger affiche la carte plutôt que la 3D en temps réel.",
                        "start3d": "Lancer le monde 3D",
                        "failed": "La 3D n'a pas pu démarrer sur cet appareil. La carte fonctionne tout aussi bien.",
                        "near": "À proximité"
                    }
                },
                "es": {
                    "nav": {
                        "home": "Inicio",
                        "work": "Trabajos",
                        "art": "Arte",
                        "career": "Trayectoria",
                        "education": "Formación",
                        "lab": "Lab",
                        "about": "Sobre mí",
                        "contact": "Contacto",
                        "world": "Mundo 3D",
                        "cv": "CV",
                        "menu": "Abrir menú",
                        "closeMenu": "Cerrar menú",
                        "skip": "Ir al contenido",
                        "main": "Navegación principal",
                        "language": "Idioma"
                    },
                    "nexus": {
                        "status": "TECH WITH SALMAN · Available for work",
                        "welcome": "Bienvenido al universo creativo de",
                        "tagline": "Diseño. Programo. Creo mundos.",
                        "roles": "Designer & Developer · UI/UX · Web Development · Graphic Design · Software & SaaS · AI Automation",
                        "enter": "Entrar en mi universo",
                        "view": "Ver mis trabajos",
                        "cv": "Abrir mi CV",
                        "scroll": "Desplázate para atravesar"
                    },
                    "directory": {
                        "label": "SK//VERSE · Mapa del mundo",
                        "title": "Siete zonas. Un mundo conectado.",
                        "lead": "Vuela por ellas en 3D o ve directo a lo que necesitas. Ambos caminos llevan al mismo trabajo real.",
                        "explore": "Explorar en 3D",
                        "zones": {
                            "nexus": {
                                "name": "El Nexo",
                                "role": "Identidad e inicio"
                            },
                            "museum": {
                                "name": "Museo de arte",
                                "role": "Diseño gráfico y creaciones"
                            },
                            "broadcast": {
                                "name": "Estación de emisión",
                                "role": "Proyectos en pantallas de cine"
                            },
                            "corridor": {
                                "name": "Corredor del tiempo",
                                "role": "Trayectoria y experiencia"
                            },
                            "vault": {
                                "name": "Bóveda del saber",
                                "role": "Formación y documentos"
                            },
                            "forge": {
                                "name": "Forja creativa",
                                "role": "Habilidades y experimentos"
                            },
                            "tower": {
                                "name": "Torre de señal",
                                "role": "Contacto y colaboración"
                            }
                        }
                    },
                    "identity": {
                        "label": "Zona 00 · El Nexo",
                        "languages": "Idiomas",
                        "softSkills": "Forma de trabajar",
                        "soft": ["Comunicación eficaz", "Trabajo en equipo", "Gestión del tiempo", "Resolución de problemas", "Adaptabilidad y flexibilidad"]
                    },
                    "museum": {
                        "label": "Zona 01 · Museo de arte",
                        "title": "El muro infinito.",
                        "lead": "Generated tactical theme artwork. Decorative visuals, not client portfolio work.",
                        "allTitle": "Todas las creaciones de la colección.",
                        "allLead": "Generated tactical theme artwork. Decorative visuals, not client portfolio work.",
                        "seeAll": "Ver las {count} creaciones",
                        "filterLabel": "Filter generated artwork",
                        "filterAll": "Todas",
                        "sectors": {
                            "port": "Terrain & outposts",
                            "education": "Archives & briefing",
                            "sport": "Field equipment",
                            "leisure": "Cinematic studies",
                            "brands": "Operations & signals"
                        },
                        "open": "Abrir creación: {title}",
                        "viewer": "Visor de creaciones",
                        "close": "Cerrar visor",
                        "previous": "Creación anterior",
                        "next": "Creación siguiente",
                        "sector": "Sector",
                        "discipline": "Disciplina",
                        "disciplineValue": "Generated environment art",
                        "designer": "Generated theme artwork"
                    },
                    "broadcast": {
                        "label": "Zona 02 · Estación de emisión",
                        "title": "Cambia de canal. Mira el trabajo.",
                        "lead": "Explore the project channels. Legacy showreels remain pending replacement.",
                        "select": "Selector de canal",
                        "onAir": "En el aire",
                        "muted": "Vista previa sin sonido",
                        "noVideo": "Capturas de sitios en línea",
                        "enter": "Entrar al proyecto",
                        "all": "Todos los proyectos",
                        "onScreen": "En este canal",
                        "channels": {
                            "development": {
                                "name": "Desarrollo",
                                "line": "El código se vuelve experiencia.",
                                "text": "Sitios web, aplicaciones, interfaces y proyectos de desarrollo."
                            },
                            "branding": {
                                "name": "Branding",
                                "line": "Ideas hechas visibles.",
                                "text": "Identidades de marca, creatividades para redes sociales y comunicación visual impresa y digital."
                            },
                            "motion": {
                                "name": "Motion",
                                "line": "Historias en movimiento.",
                                "text": "Edición creativa, contenido motion y narrativa visual para marcas."
                            },
                            "campaigns": {
                                "name": "Campañas",
                                "line": "Mensajes que viajan.",
                                "text": "Campañas, comunicación digital y publicidad en Meta."
                            },
                            "uiux": {
                                "name": "UI/UX",
                                "line": "Interfaces que se entienden.",
                                "text": "Interfaces y pantallas de producto pensadas para la claridad y el uso diario."
                            },
                            "photo": {
                                "name": "Fotografía",
                                "line": "Luz, imagen, identidad.",
                                "text": "Narrativa visual, imagen personal y creación de contenido de marca."
                            }
                        },
                        "services": {
                            "1": "Dicoaching",
                            "2": "Gestión de recursos humanos",
                            "3": "Gestión comercial",
                            "4": "Identidad visual",
                            "5": "Formación lingüística",
                            "6": "Impresión y soportes",
                            "7": "Comunicación digital",
                            "8": "Referencias creativas"
                        },
                        "workTitle": "Proyectos seleccionados, en todos los canales.",
                        "workLead": "Eight real projects by Salman Khan: portfolios, digital tools and software platforms.",
                        "grid": "Selected projects",
                        "clients": "Project brands"
                    },
                    "project": {
                        "back": "Todos los proyectos",
                        "facts": "Ficha del proyecto",
                        "type": "Tipo",
                        "sector": "Sector",
                        "studio": "Estudio",
                        "site": "Sitio en línea",
                        "visit": "Visitar el sitio",
                        "next": "Proyecto siguiente",
                        "newTab": "se abre en una pestaña nueva",
                        "overview": "Presentación"
                    },
                    "corridor": {
                        "label": "Zona 03 · Corredor del tiempo",
                        "title": "From 2019 to today, one corridor.",
                        "lead": "Professional experience verified against my published portfolio and CV.",
                        "stop": "Parada"
                    },
                    "vault": {
                        "label": "Zona 04 · Bóveda del saber",
                        "title": "Lo que he estudiado, a la vista.",
                        "lead": "Verified education and the CV published on my portfolio.",
                        "period": "Período",
                        "institution": "Institución",
                        "qualification": "Titulación",
                        "open": "Abrir vitrina",
                        "opened": "Abierta",
                        "documents": "Documentos"
                    },
                    "forge": {
                        "label": "Zona 05 · Forja creativa",
                        "title": "Pruebas, no porcentajes.",
                        "lead": "Cuatro puestos de trabajo que puedes usar de verdad. Cada uno muestra cómo trabajo, con material real.",
                        "tabs": "Puestos de trabajo",
                        "tools": "Herramientas en el banco",
                        "design": {
                            "name": "Diseño",
                            "title": "Leer un diseño en valores",
                            "text": "Desliza para quitar el color de una campaña real. Queda la jerarquía que la hace funcionar.",
                            "before": "Estudio de valores",
                            "after": "Diseño final",
                            "slider": "Posición de la comparación"
                        },
                        "code": {
                            "name": "Código",
                            "title": "Cambia la interfaz, lee el CSS",
                            "text": "Un componente vivo. Mueve un control y la interfaz y su código cambian a la vez.",
                            "radius": "Esquinas",
                            "weight": "Peso",
                            "accent": "Acento",
                            "lime": "Lima",
                            "cyan": "Cian",
                            "demoTitle": "Empezar un proyecto",
                            "demoText": "Basta con un breve resumen.",
                            "demoCta": "Hablemos"
                        },
                        "motion": {
                            "name": "Motion",
                            "title": "Recorre la edición",
                            "text": "Arrastra por una edición de vídeo real y detente en cualquier fotograma.",
                            "scrub": "Posición en la línea de tiempo",
                            "play": "Reproducir",
                            "pause": "Pausa"
                        },
                        "marketing": {
                            "name": "Marketing",
                            "title": "Recorre una campaña",
                            "text": "Creatividades reales de una campaña real, tal como aparecen en el feed.",
                            "prev": "Creatividad anterior",
                            "next": "Creatividad siguiente",
                            "sponsored": "Creatividad de campaña"
                        }
                    },
                    "tower": {
                        "label": "Zona 06 · Torre de señal",
                        "title": "Has explorado mi universo. Ahora construyamos el tuyo.",
                        "lead": "Write a short brief. This opens your email app; review and send it there.",
                        "name": "Tu nombre",
                        "email": "Tu correo",
                        "message": "Tu proyecto",
                        "send": "Open email draft",
                        "sending": "Opening email app…",
                        "ok": "Your email application was requested. Nothing has been sent.",
                        "failed": "Your email application could not be opened. Please use the email link.",
                        "badName": "Escribe tu nombre.",
                        "badEmail": "Escribe un correo válido.",
                        "badMessage": "Describe tu proyecto en pocas palabras.",
                        "direct": "Canales directos",
                        "mail": "Correo",
                        "whatsapp": "WhatsApp",
                        "finale": "Siete zonas. Una firma."
                    },
                    "footer": {
                        "explore": "Explorar",
                        "connect": "Conectar",
                        "top": "Volver arriba",
                        "role": "Designer & Developer"
                    },
                    "cv": {
                        "label": "CV digital",
                        "title": "Currículum",
                        "role": "Designer & Developer",
                        "summary": "Designer & Developer based in Karachi, Pakistan, working across UI/UX Design, Web Development, Graphic Design, Software & SaaS, and AI Automation. Available for work · Remote worldwide.",
                        "experience": "Experiencia profesional",
                        "education": "Formación",
                        "skills": "Habilidades técnicas",
                        "languages": "Languages · details on request",
                        "soft": "Habilidades personales",
                        "contact": "Contacto",
                        "download": "Descargar PDF",
                        "print": "Imprimir esta página"
                    },
                    "os": {
                        "open": "Abrir SK//OS",
                        "subtitle": "Sistema creativo personal",
                        "search": "Buscar proyectos, CV, habilidades, creaciones…",
                        "searchLabel": "Buscar en el portafolio",
                        "empty": "Sin resultados. Prueba /work, /art o /cv.",
                        "close": "Cerrar SK//OS",
                        "closeWindow": "Cerrar {name}",
                        "shortcut": "Ctrl K",
                        "moveHint": "Arrastra la barra de título, o selecciónala y usa las flechas.",
                        "apps": {
                            "projects": "Proyectos",
                            "gallery": "Galería",
                            "cv": "Mi CV",
                            "diplomas": "Diplomas",
                            "terminal": "Terminal",
                            "cinema": "Cine",
                            "world": "Mundo",
                            "contact": "Contacto",
                            "settings": "Ajustes"
                        },
                        "groups": {
                            "commands": "Comandos",
                            "zones": "Zonas",
                            "projects": "Proyectos",
                            "art": "Creaciones",
                            "career": "Trayectoria"
                        },
                        "terminal": {
                            "intro": "Terminal SK//OS. Escribe help para ver los comandos.",
                            "help": "Comandos disponibles:",
                            "unknown": "Comando desconocido:",
                            "label": "Comando del terminal"
                        },
                        "settings": {
                            "quality": "Calidad visual",
                            "high": "Alta",
                            "balanced": "Equilibrada",
                            "lite": "Ligera",
                            "language": "Idioma",
                            "motion": "La reducción de movimiento sigue el ajuste de tu dispositivo."
                        },
                        "cinema": "El sonido sigue apagado hasta que lo actives en el reproductor.",
                        "openPage": "Abrir página completa",
                        "backToGallery": "Volver a la galería"
                    },
                    "dive": {
                        "studio": "mi estudio",
                        "portfolio": "portafolio",
                        "contacts": "contactos",
                        "discuss": "hablemos de un proyecto",
                        "script": "diseño & código",
                        "hint": "desplázate hacia el trabajo",
                        "skip": "Saltar los proyectos",
                        "prevLines": ["proyecto", "anterior"],
                        "nextLines": ["proyecto", "siguiente"],
                        "continue": "continuar",
                        "open": "Abrir el proyecto",
                        "roles": "Designer & Developer based in Karachi, Pakistan, working across UI/UX Design, Web Development, Graphic Design, Software & SaaS, and AI Automation. Available for work · Remote worldwide.",
                        "screen": "Proyecto en la pantalla del portátil",
                        "campaign": "DISEÑO DE CAMPAÑA",
                        "city": "KARACHI",
                        "tanja": "Creatividades para las redes sociales de la marina: jornadas de puertas abiertas, amarres, quioscos y la Copa del Estrecho.",
                        "motionTitle": "MONTAJE",
                        "motionRow": "EDICIÓN DE VÍDEO",
                        "sites": {
                            "tangierport": {
                                "title": "KARACHI CITY PORT",
                                "kind": "WEB PORTUARIA",
                                "text": "Al pie de la medina: el mayor puerto de cruceros de Marruecos, Tanja Marina Bay, ferris rápidos a Tarifa, patrimonio y eventos."
                            },
                            "crafters": {
                                "title": "TECH WITH SALMAN",
                                "kind": "AGENCIA WEB",
                                "text": "Tech With Salman es una agencia web en Karachi, Pakistan: diseño de sitios web, SaaS, apps móviles, branding y vídeo."
                            },
                            "portazur": {
                                "title": "PORT AZUR",
                                "kind": "PUERTO DEPORTIVO",
                                "text": "Brisa marina en el navegador: elige un amarre libre en el plano, calcula tu estancia y consulta las mareas."
                            },
                            "atlasnest": {
                                "title": "ATLAS NEST",
                                "kind": "INMOBILIARIA",
                                "text": "Narrativa de revista de arquitectura y una búsqueda precisa entre las direcciones más codiciadas de Marruecos."
                            }
                        },
                        "concept": "CONCEPTO",
                        "robot": {
                            "hi": "¡Hola!",
                            "note": "Estamos aquí para ti."
                        }
                    },
                    "reach": {
                        "open": "Call or message Salman",
                        "title": "Hablemos",
                        "call": "Llamar",
                        "whatsapp": "WhatsApp",
                        "email": "Correo",
                        "contactPage": "Página de contacto",
                        "close": "Cerrar",
                        "website": "Sitio web",
                        "socials": "Redes sociales",
                        "dark": "Modo oscuro",
                        "language": "Idioma"
                    },
                    "menu": {
                        "label": "Menú",
                        "display": "Pantalla",
                        "light": "Claro",
                        "dark": "Oscuro",
                        "search": "Buscarlo todo",
                        "follow": "Seguir"
                    },
                    "gallery": {
                        "label": "Galería de posts y medios",
                        "kicker": "GENERATED TACTICAL ART",
                        "title": "Posts y medios",
                        "enter": "Ver todos los posts",
                        "hint": ["Desplázate o arrastra para avanzar", "Haz clic en un post para verlo de cerca"],
                        "focusHint": ["Haz clic en el post para abrirlo", "Esc o clic fuera para retroceder"],
                        "open": "Abrir el post",
                        "look": "Haz clic para ver el post",
                        "gallery": "Galería",
                        "list": "Lista",
                        "listTitle": "Todos los posts"
                    },
                    "drive": {
                        "kicker": "Currículum · Salman Khan",
                        "schooling": "Diplomas y estudios",
                        "experience": "Experiencia.",
                        "education": "Formación.",
                        "skills": "Habilidades.",
                        "download": "Descargar mi CV"
                    },
                    "home": {
                        "label": "Panel de control del CV",
                        "tabs": {
                            "experience": "Experiencia",
                            "diplomas": "Diplomas",
                            "skills": "Habilidades",
                            "soft": "Habilidades blandas",
                            "languages": "Idiomas"
                        },
                        "live": "En vivo",
                        "timeline": "Trayectoria",
                        "tools": "herramientas",
                        "level": "Nivel",
                        "speaking": "Ahora hablando",
                        "showing": "Mostrando",
                        "count": {
                            "experience": "puestos",
                            "diplomas": "diplomas",
                            "skills": "familias de habilidades",
                            "soft": "habilidades",
                            "languages": "idiomas"
                        },
                        "previous": "Anterior",
                        "next": "Siguiente",
                        "actions": "Acciones rápidas"
                    },
                    "alt": {
                        "art": "{title}, generated decorative theme artwork",
                        "project": "{title}, a project by Salman Khan",
                        "portrait": "Salman Khan — supplied character image"
                    },
                    "offline": {
                        "kicker": "Fin de la emisión",
                        "title": "Gracias por mirar.",
                        "text": "Antes de desconectarte: hagamos juntos el próximo.",
                        "off": "Fin de la señal · hasta pronto",
                        "standby": "Por favor, espere",
                        "channel": "SK//TV · CH 02",
                        "label": "Un televisor antiguo en una colina que se apaga al desplazarte",
                        "email": "Correo",
                        "whatsapp": "WhatsApp"
                    },
                    "world": {
                        "title": "Explorar el universo",
                        "lead": "Seven connected zones. The restored 3D architecture is preserved.",
                        "fastTravel": "Viaje rápido",
                        "controls": "WASD o flechas: volar · Arrastrar: girar · E: entrar · M: mapa",
                        "touch": "Toca un destino y el dron vuela hasta allí.",
                        "enter": "Entrar: {zone}",
                        "pressE": "Pulsa E",
                        "exit": "Modo profesional",
                        "hub": "Volver al centro",
                        "map": "Mapa del mundo",
                        "visited": "Visitada",
                        "loading": "Iniciando el mundo…",
                        "lite": "El modo ligero muestra el mapa en lugar de 3D en tiempo real.",
                        "start3d": "Iniciar el mundo 3D",
                        "failed": "El 3D no pudo iniciarse en este dispositivo. El mapa funciona igual.",
                        "near": "Cerca"
                    }
                },
                "ar": {
                    "nav": {
                        "home": "الرئيسية",
                        "work": "الأعمال",
                        "art": "الفن",
                        "career": "المسار",
                        "education": "التكوين",
                        "lab": "المختبر",
                        "about": "نبذة عني",
                        "contact": "تواصل",
                        "world": "العالم ثلاثي الأبعاد",
                        "cv": "السيرة",
                        "menu": "فتح القائمة",
                        "closeMenu": "إغلاق القائمة",
                        "skip": "الانتقال إلى المحتوى",
                        "main": "التنقل الرئيسي",
                        "language": "اللغة"
                    },
                    "nexus": {
                        "status": "TECH WITH SALMAN · Available for work",
                        "welcome": "مرحبًا بك في العالم الإبداعي لـ",
                        "tagline": "أصمّم. أبرمج. أصنع عوالم.",
                        "roles": "Designer & Developer · UI/UX · Web Development · Graphic Design · Software & SaaS · AI Automation",
                        "enter": "ادخل إلى عالمي",
                        "view": "شاهد أعمالي",
                        "cv": "افتح سيرتي الذاتية",
                        "scroll": "مرّر للعبور"
                    },
                    "directory": {
                        "label": "SK//VERSE · دليل العالم",
                        "title": "سبع مناطق. عالم واحد متصل.",
                        "lead": "حلّق بينها بالأبعاد الثلاثية، أو انتقل مباشرة إلى ما تحتاجه. الطريقان يقودان إلى الأعمال الحقيقية نفسها.",
                        "explore": "استكشف بالأبعاد الثلاثية",
                        "zones": {
                            "nexus": {
                                "name": "النواة",
                                "role": "الهوية والبداية"
                            },
                            "museum": {
                                "name": "متحف الفن",
                                "role": "التصميم الجرافيكي والأعمال الفنية"
                            },
                            "broadcast": {
                                "name": "محطة البث",
                                "role": "المشاريع على الشاشات السينمائية"
                            },
                            "corridor": {
                                "name": "ممر الزمن",
                                "role": "المسار والخبرة"
                            },
                            "vault": {
                                "name": "خزانة المعرفة",
                                "role": "التكوين والوثائق"
                            },
                            "forge": {
                                "name": "الورشة الإبداعية",
                                "role": "المهارات والتجارب"
                            },
                            "tower": {
                                "name": "برج الإشارة",
                                "role": "التواصل والتعاون"
                            }
                        }
                    },
                    "identity": {
                        "label": "المنطقة 00 · النواة",
                        "languages": "اللغات",
                        "softSkills": "أسلوب العمل",
                        "soft": ["التواصل الفعّال", "العمل الجماعي", "إدارة الوقت", "حل المشكلات", "القدرة على التكيف والمرونة"]
                    },
                    "museum": {
                        "label": "المنطقة 01 · متحف الفن",
                        "title": "الجدار اللانهائي.",
                        "lead": "Generated tactical theme artwork. Decorative visuals, not client portfolio work.",
                        "allTitle": "جميع أعمال المجموعة.",
                        "allLead": "Generated tactical theme artwork. Decorative visuals, not client portfolio work.",
                        "seeAll": "شاهد الأعمال الـ {count}",
                        "filterLabel": "Filter generated artwork",
                        "filterAll": "الكل",
                        "sectors": {
                            "port": "Terrain & outposts",
                            "education": "Archives & briefing",
                            "sport": "Field equipment",
                            "leisure": "Cinematic studies",
                            "brands": "Operations & signals"
                        },
                        "open": "فتح العمل: {title}",
                        "viewer": "عارض الأعمال",
                        "close": "إغلاق العارض",
                        "previous": "العمل السابق",
                        "next": "العمل التالي",
                        "sector": "القطاع",
                        "discipline": "التخصص",
                        "disciplineValue": "Generated environment art",
                        "designer": "Generated theme artwork"
                    },
                    "broadcast": {
                        "label": "المنطقة 02 · محطة البث",
                        "title": "غيّر القناة. شاهد العمل.",
                        "lead": "Explore the project channels. Legacy showreels remain pending replacement.",
                        "select": "اختيار القناة",
                        "onAir": "على الهواء",
                        "muted": "معاينة بلا صوت",
                        "noVideo": "لقطات من مواقع منشورة",
                        "enter": "ادخل إلى المشروع",
                        "all": "جميع المشاريع",
                        "onScreen": "على هذه القناة",
                        "channels": {
                            "development": {
                                "name": "التطوير",
                                "line": "الكود يصبح تجربة.",
                                "text": "مواقع إلكترونية وتطبيقات وواجهات ومشاريع تطوير."
                            },
                            "branding": {
                                "name": "العلامة التجارية",
                                "line": "أفكار تتحول إلى صور.",
                                "text": "هويات العلامات، ومحتوى وسائل التواصل، والتواصل البصري المطبوع والرقمي."
                            },
                            "motion": {
                                "name": "الموشن",
                                "line": "قصص تتحرك.",
                                "text": "مونتاج إبداعي ومحتوى موشن وسرد بصري للعلامات."
                            },
                            "campaigns": {
                                "name": "الحملات",
                                "line": "رسائل تصل بعيدًا.",
                                "text": "حملات وتواصل رقمي وإعلانات ميتا."
                            },
                            "uiux": {
                                "name": "UI/UX",
                                "line": "واجهات مفهومة.",
                                "text": "واجهات وشاشات منتجات صُممت للوضوح والاستخدام اليومي."
                            },
                            "photo": {
                                "name": "التصوير",
                                "line": "ضوء، صورة، هوية.",
                                "text": "سرد بصري وبناء الصورة الشخصية وإنشاء محتوى العلامات."
                            }
                        },
                        "services": {
                            "1": "ديكوتشينغ",
                            "2": "إدارة الموارد البشرية",
                            "3": "الإدارة التجارية",
                            "4": "الهوية البصرية",
                            "5": "التكوين اللغوي",
                            "6": "الطباعة والمطبوعات",
                            "7": "التواصل الرقمي",
                            "8": "مراجع إبداعية"
                        },
                        "workTitle": "مشاريع مختارة، على كل القنوات.",
                        "workLead": "Eight real projects by Salman Khan: portfolios, digital tools and software platforms.",
                        "grid": "Selected projects",
                        "clients": "Project brands"
                    },
                    "project": {
                        "back": "جميع المشاريع",
                        "facts": "بطاقة المشروع",
                        "type": "النوع",
                        "sector": "القطاع",
                        "studio": "الاستوديو",
                        "site": "الموقع المنشور",
                        "visit": "زيارة الموقع",
                        "next": "المشروع التالي",
                        "newTab": "يفتح في علامة تبويب جديدة",
                        "overview": "نظرة عامة"
                    },
                    "corridor": {
                        "label": "المنطقة 03 · ممر الزمن",
                        "title": "From 2019 to today, one corridor.",
                        "lead": "Professional experience verified against my published portfolio and CV.",
                        "stop": "محطة"
                    },
                    "vault": {
                        "label": "المنطقة 04 · خزانة المعرفة",
                        "title": "ما درسته، معروض هنا.",
                        "lead": "Verified education and the CV published on my portfolio.",
                        "period": "الفترة",
                        "institution": "المؤسسة",
                        "qualification": "المؤهل",
                        "open": "فتح الخزانة",
                        "opened": "مفتوحة",
                        "documents": "الوثائق"
                    },
                    "forge": {
                        "label": "المنطقة 05 · الورشة الإبداعية",
                        "title": "أدلة، لا نسب مئوية.",
                        "lead": "أربع محطات عمل يمكنك استخدامها فعلًا. كل واحدة تُظهر طريقة عملي بمواد حقيقية.",
                        "tabs": "محطات العمل",
                        "tools": "الأدوات على طاولة العمل",
                        "design": {
                            "name": "التصميم",
                            "title": "اقرأ التصميم بالقيم اللونية",
                            "text": "اسحب لإزالة اللون من حملة حقيقية. يبقى التسلسل البصري الذي يجعلها تنجح.",
                            "before": "دراسة القيم",
                            "after": "التصميم النهائي",
                            "slider": "موضع المقارنة"
                        },
                        "code": {
                            "name": "الكود",
                            "title": "غيّر الواجهة واقرأ CSS",
                            "text": "مكوّن حي. حرّك أي عنصر تحكم فتتغير الواجهة وكودها معًا.",
                            "radius": "الزوايا",
                            "weight": "السماكة",
                            "accent": "اللون المميز",
                            "lime": "ليموني",
                            "cyan": "سماوي",
                            "demoTitle": "ابدأ مشروعًا",
                            "demoText": "يكفي وصف قصير.",
                            "demoCta": "لنتحدث"
                        },
                        "motion": {
                            "name": "الموشن",
                            "title": "تنقّل داخل المونتاج",
                            "text": "اسحب داخل مونتاج فيديو حقيقي وتوقف عند أي لقطة.",
                            "scrub": "الموضع على الخط الزمني",
                            "play": "تشغيل",
                            "pause": "إيقاف مؤقت"
                        },
                        "marketing": {
                            "name": "التسويق",
                            "title": "تجوّل في حملة",
                            "text": "أعمال حقيقية من حملة حقيقية، كما تظهر للناس في الموجز.",
                            "prev": "العمل السابق",
                            "next": "العمل التالي",
                            "sponsored": "عمل من الحملة"
                        }
                    },
                    "tower": {
                        "label": "المنطقة 06 · برج الإشارة",
                        "title": "لقد استكشفت عالمي. فلنبنِ عالمك الآن.",
                        "lead": "Write a short brief. This opens your email app; review and send it there.",
                        "name": "اسمك",
                        "email": "بريدك الإلكتروني",
                        "message": "مشروعك",
                        "send": "Open email draft",
                        "sending": "Opening email app…",
                        "ok": "Your email application was requested. Nothing has been sent.",
                        "failed": "Your email application could not be opened. Please use the email link.",
                        "badName": "يرجى كتابة اسمك.",
                        "badEmail": "يرجى كتابة بريد إلكتروني صحيح.",
                        "badMessage": "يرجى وصف مشروعك في كلمات قليلة.",
                        "direct": "قنوات مباشرة",
                        "mail": "البريد الإلكتروني",
                        "whatsapp": "واتساب",
                        "finale": "سبع مناطق. توقيع واحد."
                    },
                    "footer": {
                        "explore": "استكشف",
                        "connect": "تواصل",
                        "top": "العودة إلى الأعلى",
                        "role": "Designer & Developer"
                    },
                    "cv": {
                        "label": "السيرة الرقمية",
                        "title": "السيرة الذاتية",
                        "role": "Designer & Developer",
                        "summary": "Designer & Developer based in Karachi, Pakistan, working across UI/UX Design, Web Development, Graphic Design, Software & SaaS, and AI Automation. Available for work · Remote worldwide.",
                        "experience": "الخبرة المهنية",
                        "education": "التكوين",
                        "skills": "المهارات التقنية",
                        "languages": "Languages · details on request",
                        "soft": "المهارات الشخصية",
                        "contact": "التواصل",
                        "download": "تحميل PDF",
                        "print": "طباعة هذه الصفحة"
                    },
                    "os": {
                        "open": "فتح SK//OS",
                        "subtitle": "نظام إبداعي شخصي",
                        "search": "ابحث في المشاريع والسيرة والمهارات والأعمال…",
                        "searchLabel": "البحث في الملف",
                        "empty": "لا توجد نتائج. جرّب ‎/work أو ‎/art أو ‎/cv.",
                        "close": "إغلاق SK//OS",
                        "closeWindow": "إغلاق {name}",
                        "shortcut": "Ctrl K",
                        "moveHint": "اسحب شريط العنوان، أو حدده واستخدم مفاتيح الأسهم.",
                        "apps": {
                            "projects": "المشاريع",
                            "gallery": "المعرض",
                            "cv": "سيرتي",
                            "diplomas": "الشهادات",
                            "terminal": "الطرفية",
                            "cinema": "السينما",
                            "world": "العالم",
                            "contact": "تواصل",
                            "settings": "الإعدادات"
                        },
                        "groups": {
                            "commands": "الأوامر",
                            "zones": "المناطق",
                            "projects": "المشاريع",
                            "art": "الأعمال",
                            "career": "المسار"
                        },
                        "terminal": {
                            "intro": "طرفية SK//OS. اكتب help لعرض الأوامر.",
                            "help": "الأوامر المتاحة:",
                            "unknown": "أمر غير معروف:",
                            "label": "أمر الطرفية"
                        },
                        "settings": {
                            "quality": "الجودة البصرية",
                            "high": "عالية",
                            "balanced": "متوازنة",
                            "lite": "خفيفة",
                            "language": "اللغة",
                            "motion": "تقليل الحركة يتبع إعداد جهازك."
                        },
                        "cinema": "يبقى الصوت مغلقًا حتى تفعّله من المشغل.",
                        "openPage": "فتح الصفحة كاملة",
                        "backToGallery": "العودة إلى المعرض"
                    },
                    "dive": {
                        "studio": "استوديوي",
                        "portfolio": "الأعمال",
                        "contacts": "تواصل",
                        "discuss": "ناقش مشروعًا",
                        "script": "تصميم وبرمجة",
                        "hint": "مرّر لتدخل الأعمال",
                        "skip": "تخطي المشاريع",
                        "prevLines": ["المشروع", "السابق"],
                        "nextLines": ["المشروع", "التالي"],
                        "continue": "متابعة",
                        "open": "افتح المشروع",
                        "roles": "Designer & Developer based in Karachi, Pakistan, working across UI/UX Design, Web Development, Graphic Design, Software & SaaS, and AI Automation. Available for work · Remote worldwide.",
                        "screen": "مشروع على شاشة الحاسوب",
                        "campaign": "تصميم الحملة",
                        "city": "KARACHI",
                        "tanja": "أعمال حملة المارينا على وسائل التواصل: الأيام المفتوحة، أماكن الرسو، الأكشاك وكأس المضيق.",
                        "motionTitle": "مونتاج",
                        "motionRow": "تحرير الفيديو",
                        "sites": {
                            "tangierport": {
                                "title": "KARACHI CITY PORT",
                                "kind": "موقع الميناء",
                                "text": "عند سفح المدينة العتيقة: أكبر ميناء للرحلات البحرية في المغرب، مارينا طنجة باي، العبّارات السريعة نحو طريفة، التراث والفعاليات."
                            },
                            "crafters": {
                                "title": "TECH WITH SALMAN",
                                "kind": "وكالة ويب",
                                "text": "Tech With Salman وكالة ويب في طنجة: تصميم المواقع الإلكترونية، منصات SaaS، تطبيقات الجوال، الهوية البصرية والفيديو."
                            },
                            "portazur": {
                                "title": "PORT AZUR",
                                "kind": "المراسي والموانئ",
                                "text": "نسيم البحر في المتصفح: اختر رصيفًا شاغرًا على الخريطة واحسب إقامتك وتابع المدّ والجزر."
                            },
                            "atlasnest": {
                                "title": "ATLAS NEST",
                                "kind": "العقار",
                                "text": "سرد بأسلوب مجلات العمارة وبحث دقيق في أرقى العناوين بالمغرب."
                            }
                        },
                        "concept": "مفهوم",
                        "robot": {
                            "hi": "مرحبًا!",
                            "note": "نحن هنا من أجلك."
                        }
                    },
                    "reach": {
                        "open": "Call or message Salman",
                        "title": "لنتحدث",
                        "call": "اتصال",
                        "whatsapp": "واتساب",
                        "email": "البريد الإلكتروني",
                        "contactPage": "صفحة التواصل",
                        "close": "إغلاق",
                        "website": "الموقع",
                        "socials": "شبكات التواصل",
                        "dark": "الوضع الداكن",
                        "language": "اللغة"
                    },
                    "menu": {
                        "label": "القائمة",
                        "display": "العرض",
                        "light": "فاتح",
                        "dark": "داكن",
                        "search": "ابحث في كل شيء",
                        "follow": "تابعني"
                    },
                    "gallery": {
                        "label": "معرض المنشورات والوسائط",
                        "kicker": "GENERATED TACTICAL ART",
                        "title": "منشورات ووسائط",
                        "enter": "عرض كل المنشورات",
                        "hint": ["مرّر أو اسحب للتجول", "انقر على منشور لتراه عن قرب"],
                        "focusHint": ["انقر على المنشور لفتحه", "Esc أو انقر خارجه للرجوع"],
                        "open": "افتح المنشور",
                        "look": "انقر لمشاهدة المنشور",
                        "gallery": "المعرض",
                        "list": "القائمة",
                        "listTitle": "كل المنشورات"
                    },
                    "drive": {
                        "kicker": "السيرة الذاتية · سلمان خان",
                        "schooling": "الشهادات والدراسة",
                        "experience": "الخبرة.",
                        "education": "التكوين.",
                        "skills": "المهارات.",
                        "download": "تحميل سيرتي الذاتية"
                    },
                    "home": {
                        "label": "لوحة تحكم السيرة الذاتية",
                        "tabs": {
                            "experience": "الخبرة",
                            "diplomas": "الشهادات",
                            "skills": "المهارات",
                            "soft": "المهارات الشخصية",
                            "languages": "اللغات"
                        },
                        "live": "مباشر",
                        "timeline": "المسار",
                        "tools": "أدوات",
                        "level": "المستوى",
                        "speaking": "يتحدث الآن",
                        "showing": "معروض",
                        "count": {
                            "experience": "مناصب",
                            "diplomas": "شهادات",
                            "skills": "مجموعات مهارات",
                            "soft": "مهارات",
                            "languages": "لغات"
                        },
                        "previous": "السابق",
                        "next": "التالي",
                        "actions": "إجراءات سريعة"
                    },
                    "alt": {
                        "art": "{title}, generated decorative theme artwork",
                        "project": "{title}, a project by Salman Khan",
                        "portrait": "Salman Khan — supplied character image"
                    },
                    "offline": {
                        "kicker": "نهاية البث",
                        "title": "شكرًا على المشاهدة.",
                        "text": "قبل أن تغادر: لنصنع العمل القادم معًا.",
                        "off": "انتهى البث · إلى اللقاء",
                        "standby": "يرجى الانتظار",
                        "channel": "SK//TV · CH 02",
                        "label": "تلفاز قديم على تلة ينطفئ أثناء التمرير",
                        "email": "البريد",
                        "whatsapp": "واتساب"
                    },
                    "world": {
                        "title": "استكشف العالم",
                        "lead": "Seven connected zones. The restored 3D architecture is preserved.",
                        "fastTravel": "انتقال سريع",
                        "controls": "WASD أو الأسهم: طيران · سحب: دوران · E: دخول · M: خريطة",
                        "touch": "المس وجهة وستطير الطائرة إليها.",
                        "enter": "ادخل: {zone}",
                        "pressE": "اضغط E",
                        "exit": "الوضع المهني",
                        "hub": "العودة إلى البداية",
                        "map": "خريطة العالم",
                        "visited": "تمت زيارتها",
                        "loading": "جارٍ تشغيل العالم…",
                        "lite": "يعرض الوضع الخفيف الخريطة بدل الأبعاد الثلاثية الفورية.",
                        "start3d": "تشغيل العالم ثلاثي الأبعاد",
                        "failed": "تعذر تشغيل الأبعاد الثلاثية على هذا الجهاز. الخريطة تعمل بالطريقة نفسها.",
                        "near": "بالقرب"
                    }
                }
            };
            var s = i(23995);
            let l = (0, o.createContext)([]);

            function c({
                projects: e,
                children: a
            }) {
                return (0, t.jsx)(l.Provider, {
                    value: e,
                    children: a
                })
            }
            let d = () => (0, o.useContext)(l);

            function p() {
                let e = (0, r.o)();
                return {
                    ...e,
                    c: n[e.locale]
                }
            }

            function u() {
                let {
                    locale: e
                } = p();
                return (0, o.useCallback)((a = "") => (0, s.MF)(e, a), [e])
            }
            let m = (e, a) => Object.entries(a).reduce((e, [a, i]) => e.replace(`{${a}}`, String(i)), e);

            function g() {
                let [e, a] = (0, o.useState)(!0);
                return (0, o.useEffect)(() => {
                    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
                        i = () => a(e.matches);
                    return i(), e.addEventListener("change", i), () => e.removeEventListener("change", i)
                }, []), e
            }

            function v(e = "0px") {
                let a = (0, o.useRef)(null),
                    [i, t] = (0, o.useState)(!1);
                return (0, o.useEffect)(() => {
                    let i = a.current;
                    if (!i) return;
                    let o = new IntersectionObserver(([e]) => t(e.isIntersecting), {
                        rootMargin: e
                    });
                    return o.observe(i), () => o.disconnect()
                }, [e]), [a, i]
            }
        },
        79044: (e, a, i) => {
            "use strict";
            i.d(a, {
                ZU: () => r,
                bk: () => t,
                fA: () => l,
                hL: () => n,
                li: () => o,
                zt: () => s
            });
            let t = {
                    width: 130,
                    height: 72
                },
                o = [
                    [0, 72],
                    [0, 0],
                    [14, 0],
                    [32, 34],
                    [50, 0],
                    [64, 0],
                    [64, 72],
                    [52, 72],
                    [52, 26],
                    [32, 62],
                    [12, 26],
                    [12, 72]
                ],
                r = [
                    [68, 72],
                    [92, 0],
                    [106, 0],
                    [130, 72],
                    [117, 72],
                    [99, 18],
                    [81, 72]
                ],
                n = [
                    [91.5, 46],
                    [106.5, 46],
                    [109, 54],
                    [89, 54]
                ],
                s = e => `M${e.map(([e,a])=>`${e} ${a}`).join("L")}Z`,
                l = [
                    [-27, 14],
                    [-27, -14],
                    [-13.5, 5],
                    [0, -14],
                    [0, 14],
                    [13.5, -14],
                    [27, 14]
                ]
        },
        89870: (e, a, i) => {
            "use strict";
            i.d(a, {
                IB: () => o,
                P9: () => r,
                q: () => t
            });
            let t = "en",
                o = [{
                    code: "en",
                    label: "EN",
                    name: "English",
                    dir: "ltr"
                }, {
                    code: "fr",
                    label: "FR",
                    name: "Fran\xe7ais",
                    dir: "ltr"
                }, {
                    code: "es",
                    label: "ES",
                    name: "Espa\xf1ol",
                    dir: "ltr"
                }, {
                    code: "ar",
                    label: "AR",
                    name: "العربية",
                    dir: "rtl"
                }],
                r = {
                    "en": {
                        "nav": {
                            "profile": "Profile",
                            "work": "Work",
                            "clients": "Clients",
                            "contact": "Contact",
                            "bookACall": "Book a call",
                            "openNav": "Open navigation",
                            "closeNav": "Close navigation",
                            "journey": "Journey",
                            "education": "Education",
                            "getInTouch": "Get in touch",
                            "language": "Language"
                        },
                        "hero": {
                            "specialty": "SPECIALTY",
                            "location": "Karachi, Pakistan",
                            "scrollToExplore": "Scroll to explore",
                            "previousSlide": "Previous hero slide",
                            "nextSlide": "Next hero slide",
                            "playSlideshow": "Play hero slideshow",
                            "pauseSlideshow": "Pause hero slideshow",
                            "slides": {
                                "design": {
                                    "title": ["GRAPHIC", "DESIGN"],
                                    "description": "Brand identities, social media creatives, print & digital visual communication.",
                                    "cta": "VIEW MY WORK"
                                },
                                "dev": {
                                    "title": ["IT / FULL-STACK", "DEVELOPMENT"],
                                    "description": "Websites, interfaces and digital solutions combining design and functionality.",
                                    "cta": "VIEW MY SKILLS"
                                },
                                "ads": {
                                    "title": ["META", "ADVERTISING"],
                                    "description": "High-converting campaigns, digital communication and marketing performance.",
                                    "cta": "LET'S TALK"
                                },
                                "video": {
                                    "title": ["VIDEO", "EDITING"],
                                    "description": "Creative editing, motion content and visual storytelling for brands.",
                                    "cta": "SEE MY JOURNEY"
                                },
                                "photo": {
                                    "title": ["PHOTOGRAPHY /", "PERSONAL BRANDING"],
                                    "description": "Visual storytelling, personal image building and branded content creation.",
                                    "cta": "ABOUT ME"
                                }
                            }
                        },
                        "clientsBar": {
                            "text": "SELECTED CLIENTS × COLLABORATIONS × BRANDS × PROJECTS × "
                        },
                        "skillsBanner": {
                            "text": "UI/UX DESIGN × WEB DEVELOPMENT × GRAPHIC DESIGN × SOFTWARE & SAAS × AI AUTOMATION × ",
                            "ariaLabel": "UI/UX Design, Web Development, Graphic Design, Software & SaaS, AI Automation",
                            "play": "Play skills banner",
                            "pause": "Pause skills banner"
                        },
                        "about": {
                            "label": "01 / ABOUT ME",
                            "personBehindWork": "THE PERSON BEHIND THE WORK",
                            "heading": ["A creative mind.", "Many connected worlds."],
                            "paragraph": "Designer & Developer based in Karachi, Pakistan, working across UI/UX Design, Web Development, Graphic Design, Software & SaaS, and AI Automation. Available for work · Remote worldwide.",
                            "followJourney": "Follow my journey",
                            "disciplinesLabel": "FOUR DISCIPLINES. ONE CONNECTED APPROACH.",
                            "disciplines": {
                                "design": {
                                    "title": "Design & Branding",
                                    "text": "Graphic design, visual identities, photography & personal branding"
                                },
                                "development": {
                                    "title": "Development",
                                    "text": "Full-stack websites, interfaces and UI/UX design"
                                },
                                "motion": {
                                    "title": "Motion & Media",
                                    "text": "Video editing, motion graphics & visual storytelling"
                                },
                                "marketing": {
                                    "title": "Marketing",
                                    "text": "Meta advertising, digital communication & campaigns"
                                }
                            }
                        },
                        "experience": {
                            "label": "MY JOURNEY / 2019 — PRESENT",
                            "title": "EXPERIENCE",
                            "indexLabel": "EXPERIENCE",
                            "subtitle": ["Design, development and storytelling.", "A journey shaped by the work."],
                            "items": {
                                "tanja": {
                                    "role": "Graphic Designer",
                                    "details": ["Creates social graphics, marketing materials and branded visuals in Karachi, Pakistan.", "Works on reels, short-form video and brand assets."]
                                },
                                "sgptv": {
                                    "role": "UI/UX Designer",
                                    "details": ["Designs scalable UI systems and improves product usability.", "Works across research, wireframes, prototypes and mockups; collaborates with stakeholders and mentors designers."]
                                },
                                "conceptify": {
                                    "role": "UI/UX Designer",
                                    "details": ["Led end-to-end design for responsive websites and mobile interfaces.", "Created user journeys, wireframes and prototypes, collaborating with developers and product teams."]
                                },
                                "texlab": {
                                    "role": "UI/UX Designer",
                                    "details": ["Created intuitive interfaces, wireframes, mockups and user flows.", "Developed experience in design thinking and user-centered design."]
                                }
                            }
                        },
                        "education": {
                            "label": "LEARNING / EVOLVING",
                            "title": "EDUCATION",
                            "items": {
                                "baccalaureate": {
                                    "title": "Matriculation (S.S.C Part I–II)",
                                    "institution": "Metro-Polls Govt. Boys Secondary School · General Science"
                                },
                                "fullstackDiploma": {
                                    "title": "Intermediate",
                                    "institution": "Institution not specified in the supplied CV"
                                }
                            }
                        },
                        "skills": {
                            "label": "04 / SKILLS",
                            "title": "A folder for every craft.",
                            "categories": {
                                "design": "UI/UX & GRAPHIC DESIGN",
                                "development": "WEB DEVELOPMENT",
                                "motion": "SOFTWARE & SAAS",
                                "digital": "DIGITAL DESIGN",
                                "ai": "AI AUTOMATION"
                            },
                            "levels": {
                                "Expert": "Expert",
                                "Advanced": "Advanced",
                                "Intermediate": "Intermediate",
                                "Basic": "Basic",
                                "Verified": "Verified skill"
                            },
                            "items": {
                                "megaphone": "Meta Advertising",
                                "camera": "Photography",
                                "branding": "Graphic Design",
                                "content": "Content Strategy"
                            }
                        },
                        "languagesSection": {
                            "label": "LANGUAGES",
                            "title": "Language details available on request.",
                            "names": {
                                "arabic": "Arabic",
                                "french": "French",
                                "english": "English",
                                "spanish": "Spanish",
                                "contact": "Please ask"
                            },
                            "levels": {
                                "Fluent": "Fluent",
                                "Basic": "Basic",
                                "Unspecified": "Not specified"
                            }
                        },
                        "projects": {
                            "label": "05 / SELECTED WORK",
                            "title": "Projects That Connect Design With Technology",
                            "comingSoon": "Project case studies coming soon. Explore my selected graphic work below."
                        },
                        "graphicWork": {
                            "eyebrow": "GRAPHIC DESIGN / SOCIAL CAMPAIGNS",
                            "title": "SELECTED POSTS",
                            "intro": "Ideas made visual. Explore a selection of creative campaigns.",
                            "stageAriaLabel": "Posts. Drag, swipe, or use left and right arrow keys.",
                            "previous": "Previous",
                            "next": "Next",
                            "previousPost": "Previous post",
                            "nextPost": "Next post",
                            "playAutoplay": "Enable autoplay",
                            "pauseAutoplay": "Pause autoplay",
                            "hint": "DRAG TO EXPLORE · CLICK TO VIEW",
                            "dialogAriaLabel": "Post artwork viewer",
                            "closeViewer": "Close artwork viewer",
                            "previousArtwork": "Previous artwork",
                            "nextArtwork": "Next artwork"
                        },
                        "clientsGrid": {
                            "label": "BRANDS & COLLABORATIONS",
                            "title": "SELECTED CLIENTS",
                            "intro": "Shared ideas. Distinct identities. Meaningful collaborations.",
                            "showSelected": "Show selected brands",
                            "exploreAll": "Explore all {count} brands",
                            "logoPlaceholder": "LOGO PLACEHOLDER"
                        },
                        "documents": {
                            "label": "CV & PORTFOLIO",
                            "title": "Documents worth a closer look.",
                            "cv": {
                                "title": "MY CV",
                                "description": "Professional experience, education and design skills."
                            },
                            "portfolio": {
                                "title": "MY PORTFOLIO",
                                "description": "Explore my eight actual web projects."
                            },
                            "view": "VIEW",
                            "download": "DOWNLOAD PDF",
                            "viewerClose": "Close document viewer",
                            "viewerDownload": "Download",
                            "missingFile": "This document isn't available yet."
                        },
                        "contact": {
                            "label": "YOUR NEXT IDEA STARTS HERE",
                            "heading": ["ANYTHING IN MIND?", "LET'S TALK."],
                            "paragraph": ["Design, development or a new creative direction.", "Let's make something meaningful together."],
                            "cta": "LET'S TALK"
                        },
                        "footer": {
                            "haveProject": "HAVE A PROJECT IN MIND?",
                            "roleLine": "DESIGNER & DEVELOPER",
                            "backToTop": "BACK TO TOP",
                            "backToTopAria": "Salman Khan, back to top",
                            "socialLinksAria": "Footer social links"
                        },
                        "floatingMenu": {
                            "openCard": "Open contact card",
                            "closeCard": "Close contact card",
                            "cardAriaLabel": "contact card",
                            "location": "Karachi, Pakistan",
                            "saveContact": "SAVE MY CONTACT",
                            "socialLinksAria": "Social links"
                        },
                        "common": {
                            "title": "Designer & Developer",
                            "location": "Karachi, Pakistan"
                        }
                    },
                    "fr": {
                        "nav": {
                            "profile": "Profil",
                            "work": "Travaux",
                            "clients": "Clients",
                            "contact": "Contact",
                            "bookACall": "Réserver un appel",
                            "openNav": "Ouvrir le menu",
                            "closeNav": "Fermer le menu",
                            "journey": "Parcours",
                            "education": "Formation",
                            "getInTouch": "Me contacter",
                            "language": "Langue"
                        },
                        "hero": {
                            "specialty": "SPÉCIALITÉ",
                            "location": "Karachi, Pakistan",
                            "scrollToExplore": "Faites défiler pour explorer",
                            "previousSlide": "Diapositive précédente",
                            "nextSlide": "Diapositive suivante",
                            "playSlideshow": "Lancer le diaporama",
                            "pauseSlideshow": "Mettre en pause le diaporama",
                            "slides": {
                                "design": {
                                    "title": ["DESIGN", "GRAPHIQUE"],
                                    "description": "Identités de marque, créas réseaux sociaux, communication visuelle print & digitale.",
                                    "cta": "VOIR MES TRAVAUX"
                                },
                                "dev": {
                                    "title": ["DÉVELOPPEMENT IT /", "FULL-STACK"],
                                    "description": "Sites web, interfaces et solutions digitales alliant design et fonctionnalité.",
                                    "cta": "VOIR MES COMPÉTENCES"
                                },
                                "ads": {
                                    "title": ["PUBLICITÉ", "META"],
                                    "description": "Campagnes performantes, communication digitale et résultats marketing.",
                                    "cta": "DISCUTONS"
                                },
                                "video": {
                                    "title": ["MONTAGE", "VIDÉO"],
                                    "description": "Montage créatif, contenus motion et storytelling visuel pour les marques.",
                                    "cta": "VOIR MON PARCOURS"
                                },
                                "photo": {
                                    "title": ["PHOTOGRAPHIE /", "PERSONAL BRANDING"],
                                    "description": "Storytelling visuel, image personnelle et création de contenu de marque.",
                                    "cta": "À PROPOS"
                                }
                            }
                        },
                        "clientsBar": {
                            "text": "CLIENTS SÉLECTIONNÉS × COLLABORATIONS × MARQUES × PROJETS × "
                        },
                        "skillsBanner": {
                            "text": "UI/UX DESIGN × WEB DEVELOPMENT × GRAPHIC DESIGN × SOFTWARE & SAAS × AI AUTOMATION × ",
                            "ariaLabel": "UI/UX Design, Web Development, Graphic Design, Software & SaaS, AI Automation",
                            "play": "Lancer le bandeau de compétences",
                            "pause": "Mettre en pause le bandeau de compétences"
                        },
                        "about": {
                            "label": "01 / À PROPOS",
                            "personBehindWork": "LA PERSONNE DERRIÈRE LE TRAVAIL",
                            "heading": ["Un esprit créatif.", "De nombreux univers connectés."],
                            "paragraph": "Designer & Developer based in Karachi, Pakistan, working across UI/UX Design, Web Development, Graphic Design, Software & SaaS, and AI Automation. Available for work · Remote worldwide.",
                            "followJourney": "Suivre mon parcours",
                            "disciplinesLabel": "QUATRE DISCIPLINES. UNE APPROCHE CONNECTÉE.",
                            "disciplines": {
                                "design": {
                                    "title": "Design & Branding",
                                    "text": "Design graphique, identités visuelles, photographie & personal branding"
                                },
                                "development": {
                                    "title": "Développement",
                                    "text": "Sites web full-stack, interfaces et design UI/UX"
                                },
                                "motion": {
                                    "title": "Motion & Média",
                                    "text": "Montage vidéo, motion design & storytelling visuel"
                                },
                                "marketing": {
                                    "title": "Marketing",
                                    "text": "Publicité Meta, communication digitale & campagnes"
                                }
                            }
                        },
                        "experience": {
                            "label": "MY JOURNEY / 2019 — PRESENT",
                            "title": "EXPÉRIENCE",
                            "indexLabel": "EXPÉRIENCE",
                            "subtitle": ["Design, développement et storytelling.", "Un parcours façonné par le travail."],
                            "items": {
                                "tanja": {
                                    "role": "Graphic Designer",
                                    "details": ["Creates social graphics, marketing materials and branded visuals in Karachi, Pakistan.", "Works on reels, short-form video and brand assets."]
                                },
                                "sgptv": {
                                    "role": "UI/UX Designer",
                                    "details": ["Designs scalable UI systems and improves product usability.", "Works across research, wireframes, prototypes and mockups; collaborates with stakeholders and mentors designers."]
                                },
                                "conceptify": {
                                    "role": "UI/UX Designer",
                                    "details": ["Led end-to-end design for responsive websites and mobile interfaces.", "Created user journeys, wireframes and prototypes, collaborating with developers and product teams."]
                                },
                                "texlab": {
                                    "role": "UI/UX Designer",
                                    "details": ["Created intuitive interfaces, wireframes, mockups and user flows.", "Developed experience in design thinking and user-centered design."]
                                }
                            }
                        },
                        "education": {
                            "label": "APPRENDRE / ÉVOLUER",
                            "title": "FORMATION",
                            "items": {
                                "baccalaureate": {
                                    "title": "Matriculation (S.S.C Part I–II)",
                                    "institution": "Metro-Polls Govt. Boys Secondary School · General Science"
                                },
                                "fullstackDiploma": {
                                    "title": "Intermediate",
                                    "institution": "Institution not specified in the supplied CV"
                                }
                            }
                        },
                        "skills": {
                            "label": "04 / COMPÉTENCES",
                            "title": "Un dossier pour chaque savoir-faire.",
                            "categories": {
                                "design": "UI/UX & GRAPHIC DESIGN",
                                "development": "WEB DEVELOPMENT",
                                "motion": "SOFTWARE & SAAS",
                                "digital": "DIGITAL DESIGN",
                                "ai": "AI AUTOMATION"
                            },
                            "levels": {
                                "Expert": "Expert",
                                "Advanced": "Avancé",
                                "Intermediate": "Intermédiaire",
                                "Basic": "Basique",
                                "Verified": "Verified skill"
                            },
                            "items": {
                                "megaphone": "Publicité Meta",
                                "camera": "Photographie",
                                "branding": "Graphic Design",
                                "content": "Stratégie de contenu"
                            }
                        },
                        "languagesSection": {
                            "label": "LANGUES",
                            "title": "Language details available on request.",
                            "names": {
                                "arabic": "Arabe",
                                "french": "Français",
                                "english": "Anglais",
                                "spanish": "Espagnol",
                                "contact": "Please ask"
                            },
                            "levels": {
                                "Fluent": "Courant",
                                "Basic": "Basique",
                                "Unspecified": "Not specified"
                            }
                        },
                        "projects": {
                            "label": "05 / TRAVAUX SÉLECTIONNÉS",
                            "title": "Des projets qui relient design et technologie",
                            "comingSoon": "Études de cas à venir. Découvrez en attendant mes travaux graphiques ci-dessous."
                        },
                        "graphicWork": {
                            "eyebrow": "DESIGN GRAPHIQUE / CAMPAGNES SOCIALES",
                            "title": "PUBLICATIONS SÉLECTIONNÉES",
                            "intro": "Des idées mises en image. Découvrez une sélection de campagnes créatives.",
                            "stageAriaLabel": "Publications. Glissez, balayez ou utilisez les flèches gauche et droite.",
                            "previous": "Précédent",
                            "next": "Suivant",
                            "previousPost": "Publication précédente",
                            "nextPost": "Publication suivante",
                            "playAutoplay": "Activer le défilement automatique",
                            "pauseAutoplay": "Mettre en pause le défilement automatique",
                            "hint": "GLISSEZ POUR EXPLORER · CLIQUEZ POUR VOIR",
                            "dialogAriaLabel": "Visionneuse de publication",
                            "closeViewer": "Fermer la visionneuse",
                            "previousArtwork": "Visuel précédent",
                            "nextArtwork": "Visuel suivant"
                        },
                        "clientsGrid": {
                            "label": "MARQUES & COLLABORATIONS",
                            "title": "CLIENTS SÉLECTIONNÉS",
                            "intro": "Des idées partagées. Des identités distinctes. Des collaborations qui comptent.",
                            "showSelected": "Afficher la sélection",
                            "exploreAll": "Découvrir les {count} marques",
                            "logoPlaceholder": "LOGO À VENIR"
                        },
                        "documents": {
                            "label": "CV & PORTFOLIO",
                            "title": "Des documents à consulter de plus près.",
                            "cv": {
                                "title": "MON CV",
                                "description": "Professional experience, education and design skills."
                            },
                            "portfolio": {
                                "title": "MON PORTFOLIO",
                                "description": "Explore my eight actual web projects."
                            },
                            "view": "VOIR",
                            "download": "TÉLÉCHARGER LE PDF",
                            "viewerClose": "Fermer la visionneuse",
                            "viewerDownload": "Télécharger",
                            "missingFile": "Ce document n'est pas encore disponible."
                        },
                        "contact": {
                            "label": "VOTRE PROCHAINE IDÉE COMMENCE ICI",
                            "heading": ["UNE IDÉE EN TÊTE ?", "PARLONS-EN."],
                            "paragraph": ["Design, développement ou une nouvelle direction créative.", "Créons ensemble quelque chose qui a du sens."],
                            "cta": "DISCUTONS"
                        },
                        "footer": {
                            "haveProject": "UN PROJET EN TÊTE ?",
                            "roleLine": "DESIGNER & DEVELOPER",
                            "backToTop": "RETOUR EN HAUT",
                            "backToTopAria": "Salman Khan, retour en haut",
                            "socialLinksAria": "Liens sociaux du pied de page"
                        },
                        "floatingMenu": {
                            "openCard": "Ouvrir la carte de contact",
                            "closeCard": "Fermer la carte de contact",
                            "cardAriaLabel": "carte de contact",
                            "location": "Karachi, Pakistan",
                            "saveContact": "ENREGISTRER LE CONTACT",
                            "socialLinksAria": "Liens sociaux"
                        },
                        "common": {
                            "title": "Designer & Developer",
                            "location": "Karachi, Pakistan"
                        }
                    },
                    "es": {
                        "nav": {
                            "profile": "Perfil",
                            "work": "Trabajos",
                            "clients": "Clientes",
                            "contact": "Contacto",
                            "bookACall": "Reservar una llamada",
                            "openNav": "Abrir menú",
                            "closeNav": "Cerrar menú",
                            "journey": "Trayectoria",
                            "education": "Formación",
                            "getInTouch": "Contactar",
                            "language": "Idioma"
                        },
                        "hero": {
                            "specialty": "ESPECIALIDAD",
                            "location": "Karachi, Pakistan",
                            "scrollToExplore": "Desplaza para explorar",
                            "previousSlide": "Diapositiva anterior",
                            "nextSlide": "Siguiente diapositiva",
                            "playSlideshow": "Reproducir presentación",
                            "pauseSlideshow": "Pausar presentación",
                            "slides": {
                                "design": {
                                    "title": ["DISEÑO", "GRÁFICO"],
                                    "description": "Identidades de marca, creatividades para redes y comunicación visual impresa y digital.",
                                    "cta": "VER MI TRABAJO"
                                },
                                "dev": {
                                    "title": ["DESARROLLO IT /", "FULL-STACK"],
                                    "description": "Sitios web, interfaces y soluciones digitales que combinan diseño y funcionalidad.",
                                    "cta": "VER MIS HABILIDADES"
                                },
                                "ads": {
                                    "title": ["PUBLICIDAD", "META"],
                                    "description": "Campañas de alto rendimiento, comunicación digital y resultados de marketing.",
                                    "cta": "HABLEMOS"
                                },
                                "video": {
                                    "title": ["EDICIÓN DE", "VÍDEO"],
                                    "description": "Edición creativa, contenido en movimiento y storytelling visual para marcas.",
                                    "cta": "VER MI TRAYECTORIA"
                                },
                                "photo": {
                                    "title": ["FOTOGRAFÍA /", "MARCA PERSONAL"],
                                    "description": "Storytelling visual, construcción de imagen personal y creación de contenido de marca.",
                                    "cta": "SOBRE MÍ"
                                }
                            }
                        },
                        "clientsBar": {
                            "text": "CLIENTES SELECCIONADOS × COLABORACIONES × MARCAS × PROYECTOS × "
                        },
                        "skillsBanner": {
                            "text": "UI/UX DESIGN × WEB DEVELOPMENT × GRAPHIC DESIGN × SOFTWARE & SAAS × AI AUTOMATION × ",
                            "ariaLabel": "UI/UX Design, Web Development, Graphic Design, Software & SaaS, AI Automation",
                            "play": "Reproducir la cinta de habilidades",
                            "pause": "Pausar la cinta de habilidades"
                        },
                        "about": {
                            "label": "01 / SOBRE MÍ",
                            "personBehindWork": "LA PERSONA DETRÁS DEL TRABAJO",
                            "heading": ["Una mente creativa.", "Muchos mundos conectados."],
                            "paragraph": "Designer & Developer based in Karachi, Pakistan, working across UI/UX Design, Web Development, Graphic Design, Software & SaaS, and AI Automation. Available for work · Remote worldwide.",
                            "followJourney": "Sigue mi trayectoria",
                            "disciplinesLabel": "CUATRO DISCIPLINAS. UN ENFOQUE CONECTADO.",
                            "disciplines": {
                                "design": {
                                    "title": "Diseño y Branding",
                                    "text": "Diseño gráfico, identidades visuales, fotografía y marca personal"
                                },
                                "development": {
                                    "title": "Desarrollo",
                                    "text": "Sitios web full-stack, interfaces y diseño UI/UX"
                                },
                                "motion": {
                                    "title": "Motion y Medios",
                                    "text": "Edición de vídeo, motion graphics y storytelling visual"
                                },
                                "marketing": {
                                    "title": "Marketing",
                                    "text": "Publicidad en Meta, comunicación digital y campañas"
                                }
                            }
                        },
                        "experience": {
                            "label": "MY JOURNEY / 2019 — PRESENT",
                            "title": "EXPERIENCIA",
                            "indexLabel": "EXPERIENCIA",
                            "subtitle": ["Diseño, desarrollo y storytelling.", "Una trayectoria moldeada por el trabajo."],
                            "items": {
                                "tanja": {
                                    "role": "Graphic Designer",
                                    "details": ["Creates social graphics, marketing materials and branded visuals in Karachi, Pakistan.", "Works on reels, short-form video and brand assets."]
                                },
                                "sgptv": {
                                    "role": "UI/UX Designer",
                                    "details": ["Designs scalable UI systems and improves product usability.", "Works across research, wireframes, prototypes and mockups; collaborates with stakeholders and mentors designers."]
                                },
                                "conceptify": {
                                    "role": "UI/UX Designer",
                                    "details": ["Led end-to-end design for responsive websites and mobile interfaces.", "Created user journeys, wireframes and prototypes, collaborating with developers and product teams."]
                                },
                                "texlab": {
                                    "role": "UI/UX Designer",
                                    "details": ["Created intuitive interfaces, wireframes, mockups and user flows.", "Developed experience in design thinking and user-centered design."]
                                }
                            }
                        },
                        "education": {
                            "label": "APRENDIENDO / EVOLUCIONANDO",
                            "title": "FORMACIÓN",
                            "items": {
                                "baccalaureate": {
                                    "title": "Matriculation (S.S.C Part I–II)",
                                    "institution": "Metro-Polls Govt. Boys Secondary School · General Science"
                                },
                                "fullstackDiploma": {
                                    "title": "Intermediate",
                                    "institution": "Institution not specified in the supplied CV"
                                }
                            }
                        },
                        "skills": {
                            "label": "04 / HABILIDADES",
                            "title": "Una carpeta para cada oficio.",
                            "categories": {
                                "design": "UI/UX & GRAPHIC DESIGN",
                                "development": "WEB DEVELOPMENT",
                                "motion": "SOFTWARE & SAAS",
                                "digital": "DIGITAL DESIGN",
                                "ai": "AI AUTOMATION"
                            },
                            "levels": {
                                "Expert": "Experto",
                                "Advanced": "Avanzado",
                                "Intermediate": "Intermedio",
                                "Basic": "Básico",
                                "Verified": "Verified skill"
                            },
                            "items": {
                                "megaphone": "Publicidad en Meta",
                                "camera": "Fotografía",
                                "branding": "Graphic Design",
                                "content": "Estrategia de Contenido"
                            }
                        },
                        "languagesSection": {
                            "label": "IDIOMAS",
                            "title": "Language details available on request.",
                            "names": {
                                "arabic": "Árabe",
                                "french": "Francés",
                                "english": "Inglés",
                                "spanish": "Español",
                                "contact": "Please ask"
                            },
                            "levels": {
                                "Fluent": "Fluido",
                                "Basic": "Básico",
                                "Unspecified": "Not specified"
                            }
                        },
                        "projects": {
                            "label": "05 / TRABAJOS SELECCIONADOS",
                            "title": "Proyectos que conectan diseño y tecnología",
                            "comingSoon": "Casos de estudio próximamente. Mientras tanto, descubre mi trabajo gráfico seleccionado a continuación."
                        },
                        "graphicWork": {
                            "eyebrow": "DISEÑO GRÁFICO / CAMPAÑAS SOCIALES",
                            "title": "PUBLICACIONES SELECCIONADAS",
                            "intro": "Ideas hechas visuales. Descubre una selección de campañas creativas.",
                            "stageAriaLabel": "Publicaciones. Arrastra, desliza o usa las flechas izquierda y derecha.",
                            "previous": "Anterior",
                            "next": "Siguiente",
                            "previousPost": "Publicación anterior",
                            "nextPost": "Siguiente publicación",
                            "playAutoplay": "Activar reproducción automática",
                            "pauseAutoplay": "Pausar reproducción automática",
                            "hint": "ARRASTRA PARA EXPLORAR · HAZ CLIC PARA VER",
                            "dialogAriaLabel": "Visor de la publicación",
                            "closeViewer": "Cerrar visor",
                            "previousArtwork": "Pieza anterior",
                            "nextArtwork": "Siguiente pieza"
                        },
                        "clientsGrid": {
                            "label": "MARCAS Y COLABORACIONES",
                            "title": "CLIENTES SELECCIONADOS",
                            "intro": "Ideas compartidas. Identidades distintas. Colaboraciones con sentido.",
                            "showSelected": "Mostrar selección",
                            "exploreAll": "Explorar las {count} marcas",
                            "logoPlaceholder": "LOGO PRÓXIMAMENTE"
                        },
                        "documents": {
                            "label": "CV Y PORTFOLIO",
                            "title": "Documentos que merece la pena revisar.",
                            "cv": {
                                "title": "MI CV",
                                "description": "Professional experience, education and design skills."
                            },
                            "portfolio": {
                                "title": "MI PORTFOLIO",
                                "description": "Explore my eight actual web projects."
                            },
                            "view": "VER",
                            "download": "DESCARGAR PDF",
                            "viewerClose": "Cerrar visor de documentos",
                            "viewerDownload": "Descargar",
                            "missingFile": "Este documento aún no está disponible."
                        },
                        "contact": {
                            "label": "TU PRÓXIMA IDEA EMPIEZA AQUÍ",
                            "heading": ["¿TIENES ALGO EN MENTE?", "HABLEMOS."],
                            "paragraph": ["Diseño, desarrollo o una nueva dirección creativa.", "Creemos juntos algo con sentido."],
                            "cta": "HABLEMOS"
                        },
                        "footer": {
                            "haveProject": "¿TIENES UN PROYECTO EN MENTE?",
                            "roleLine": "DESIGNER & DEVELOPER",
                            "backToTop": "VOLVER ARRIBA",
                            "backToTopAria": "Salman Khan, volver arriba",
                            "socialLinksAria": "Enlaces sociales del pie de página"
                        },
                        "floatingMenu": {
                            "openCard": "Abrir tarjeta de contacto",
                            "closeCard": "Cerrar tarjeta de contacto",
                            "cardAriaLabel": "tarjeta de contacto",
                            "location": "Karachi, Pakistan",
                            "saveContact": "GUARDAR CONTACTO",
                            "socialLinksAria": "Enlaces sociales"
                        },
                        "common": {
                            "title": "Designer & Developer",
                            "location": "Karachi, Pakistan"
                        }
                    },
                    "ar": {
                        "nav": {
                            "profile": "الملف الشخصي",
                            "work": "الأعمال",
                            "clients": "العملاء",
                            "contact": "تواصل",
                            "bookACall": "احجز مكالمة",
                            "openNav": "فتح القائمة",
                            "closeNav": "إغلاق القائمة",
                            "journey": "المسار المهني",
                            "education": "التكوين",
                            "getInTouch": "تواصل معي",
                            "language": "اللغة"
                        },
                        "hero": {
                            "specialty": "التخصص",
                            "location": "Karachi, Pakistan",
                            "scrollToExplore": "مرر للاستكشاف",
                            "previousSlide": "الشريحة السابقة",
                            "nextSlide": "الشريحة التالية",
                            "playSlideshow": "تشغيل العرض",
                            "pauseSlideshow": "إيقاف العرض مؤقتاً",
                            "slides": {
                                "design": {
                                    "title": ["التصميم", "الجرافيكي"],
                                    "description": "هويات بصرية، محتوى إبداعي لمواقع التواصل، وتواصل بصري مطبوع ورقمي.",
                                    "cta": "شاهد أعمالي"
                                },
                                "dev": {
                                    "title": ["تطوير الويب", "والبرمجة الشاملة"],
                                    "description": "مواقع وواجهات وحلول رقمية تجمع بين التصميم والوظيفة.",
                                    "cta": "شاهد مهاراتي"
                                },
                                "ads": {
                                    "title": ["إعلانات", "ميتا"],
                                    "description": "حملات عالية التحويل، تواصل رقمي وأداء تسويقي متميز.",
                                    "cta": "لنتحدث"
                                },
                                "video": {
                                    "title": ["مونتاج", "الفيديو"],
                                    "description": "مونتاج إبداعي، محتوى حركي وسرد بصري للعلامات التجارية.",
                                    "cta": "شاهد مساري"
                                },
                                "photo": {
                                    "title": ["التصوير الفوتوغرافي /", "العلامة الشخصية"],
                                    "description": "سرد بصري، بناء صورة شخصية وإنشاء محتوى للعلامة التجارية.",
                                    "cta": "نبذة عني"
                                }
                            }
                        },
                        "clientsBar": {
                            "text": "عملاء مختارون × تعاونات × علامات تجارية × مشاريع × "
                        },
                        "skillsBanner": {
                            "text": "UI/UX DESIGN × WEB DEVELOPMENT × GRAPHIC DESIGN × SOFTWARE & SAAS × AI AUTOMATION × ",
                            "ariaLabel": "UI/UX Design, Web Development, Graphic Design, Software & SaaS, AI Automation",
                            "play": "تشغيل شريط المهارات",
                            "pause": "إيقاف شريط المهارات مؤقتاً"
                        },
                        "about": {
                            "label": "01 / نبذة عني",
                            "personBehindWork": "الشخص وراء هذا العمل",
                            "heading": ["عقل مبدع.", "عوالم متعددة ومترابطة."],
                            "paragraph": "Designer & Developer based in Karachi, Pakistan, working across UI/UX Design, Web Development, Graphic Design, Software & SaaS, and AI Automation. Available for work · Remote worldwide.",
                            "followJourney": "تابع مساري المهني",
                            "disciplinesLabel": "أربعة تخصصات. مقاربة واحدة مترابطة.",
                            "disciplines": {
                                "design": {
                                    "title": "التصميم والعلامة التجارية",
                                    "text": "تصميم جرافيكي، هويات بصرية، تصوير فوتوغرافي وعلامة شخصية"
                                },
                                "development": {
                                    "title": "التطوير",
                                    "text": "مواقع ويب شاملة، واجهات وتصميم تجربة المستخدم"
                                },
                                "motion": {
                                    "title": "الحركة والوسائط",
                                    "text": "مونتاج فيديو، موشن غرافيك وسرد بصري"
                                },
                                "marketing": {
                                    "title": "التسويق",
                                    "text": "إعلانات ميتا، تواصل رقمي وحملات تسويقية"
                                }
                            }
                        },
                        "experience": {
                            "label": "MY JOURNEY / 2019 — PRESENT",
                            "title": "الخبرة المهنية",
                            "indexLabel": "خبرة",
                            "subtitle": ["تصميم، تطوير وسرد بصري.", "مسار شكّله العمل نفسه."],
                            "items": {
                                "tanja": {
                                    "role": "Graphic Designer",
                                    "details": ["Creates social graphics, marketing materials and branded visuals in Karachi, Pakistan.", "Works on reels, short-form video and brand assets."]
                                },
                                "sgptv": {
                                    "role": "UI/UX Designer",
                                    "details": ["Designs scalable UI systems and improves product usability.", "Works across research, wireframes, prototypes and mockups; collaborates with stakeholders and mentors designers."]
                                },
                                "conceptify": {
                                    "role": "UI/UX Designer",
                                    "details": ["Led end-to-end design for responsive websites and mobile interfaces.", "Created user journeys, wireframes and prototypes, collaborating with developers and product teams."]
                                },
                                "texlab": {
                                    "role": "UI/UX Designer",
                                    "details": ["Created intuitive interfaces, wireframes, mockups and user flows.", "Developed experience in design thinking and user-centered design."]
                                }
                            }
                        },
                        "education": {
                            "label": "التعلّم / التطوّر",
                            "title": "التكوين",
                            "items": {
                                "baccalaureate": {
                                    "title": "Matriculation (S.S.C Part I–II)",
                                    "institution": "Metro-Polls Govt. Boys Secondary School · General Science"
                                },
                                "fullstackDiploma": {
                                    "title": "Intermediate",
                                    "institution": "Institution not specified in the supplied CV"
                                }
                            }
                        },
                        "skills": {
                            "label": "04 / المهارات",
                            "title": "ملف لكل تخصص.",
                            "categories": {
                                "design": "UI/UX & GRAPHIC DESIGN",
                                "development": "WEB DEVELOPMENT",
                                "motion": "SOFTWARE & SAAS",
                                "digital": "DIGITAL DESIGN",
                                "ai": "AI AUTOMATION"
                            },
                            "levels": {
                                "Expert": "خبير",
                                "Advanced": "متقدم",
                                "Intermediate": "متوسط",
                                "Basic": "أساسي",
                                "Verified": "Verified skill"
                            },
                            "items": {
                                "megaphone": "إعلانات ميتا",
                                "camera": "التصوير الفوتوغرافي",
                                "branding": "Graphic Design",
                                "content": "استراتيجية المحتوى"
                            }
                        },
                        "languagesSection": {
                            "label": "اللغات",
                            "title": "Language details available on request.",
                            "names": {
                                "arabic": "العربية",
                                "french": "الفرنسية",
                                "english": "الإنجليزية",
                                "spanish": "الإسبانية",
                                "contact": "Please ask"
                            },
                            "levels": {
                                "Fluent": "بطلاقة",
                                "Basic": "أساسي",
                                "Unspecified": "Not specified"
                            }
                        },
                        "projects": {
                            "label": "05 / أعمال مختارة",
                            "title": "مشاريع تربط بين التصميم والتقنية",
                            "comingSoon": "دراسات الحالة قادمة قريباً. اكتشف في الأثناء أعمالي الجرافيكية المختارة أدناه."
                        },
                        "graphicWork": {
                            "eyebrow": "تصميم جرافيكي / حملات تواصل اجتماعي",
                            "title": "منشورات مختارة",
                            "intro": "أفكار تحوّلت إلى صور. اكتشف مجموعة مختارة من الحملات الإبداعية.",
                            "stageAriaLabel": "المنشورات. اسحب أو مرر أو استخدم مفتاحي السهم الأيمن والأيسر.",
                            "previous": "السابق",
                            "next": "التالي",
                            "previousPost": "المنشور السابق",
                            "nextPost": "المنشور التالي",
                            "playAutoplay": "تفعيل التشغيل التلقائي",
                            "pauseAutoplay": "إيقاف التشغيل التلقائي مؤقتاً",
                            "hint": "اسحب للاستكشاف · انقر للمشاهدة",
                            "dialogAriaLabel": "عارض أعمال المنشور",
                            "closeViewer": "إغلاق العارض",
                            "previousArtwork": "العمل السابق",
                            "nextArtwork": "العمل التالي"
                        },
                        "clientsGrid": {
                            "label": "علامات تجارية وتعاونات",
                            "title": "عملاء مختارون",
                            "intro": "أفكار مشتركة. هويات متميزة. تعاونات ذات معنى.",
                            "showSelected": "عرض العلامات المختارة",
                            "exploreAll": "استكشف كل العلامات ({count})",
                            "logoPlaceholder": "شعار قادم قريباً"
                        },
                        "documents": {
                            "label": "السيرة الذاتية والمحفظة",
                            "title": "مستندات تستحق نظرة عن قرب.",
                            "cv": {
                                "title": "سيرتي الذاتية",
                                "description": "Professional experience, education and design skills."
                            },
                            "portfolio": {
                                "title": "محفظة أعمالي",
                                "description": "Explore my eight actual web projects."
                            },
                            "view": "عرض",
                            "download": "تحميل PDF",
                            "viewerClose": "إغلاق عارض المستند",
                            "viewerDownload": "تحميل",
                            "missingFile": "هذا المستند غير متوفر بعد."
                        },
                        "contact": {
                            "label": "فكرتك القادمة تبدأ هنا",
                            "heading": ["لديك فكرة في ذهنك؟", "لنتحدث."],
                            "paragraph": ["تصميم، تطوير أو توجّه إبداعي جديد.", "لننجز معاً شيئاً ذا معنى."],
                            "cta": "لنتحدث"
                        },
                        "footer": {
                            "haveProject": "لديك مشروع في ذهنك؟",
                            "roleLine": "DESIGNER & DEVELOPER",
                            "backToTop": "العودة للأعلى",
                            "backToTopAria": "محمد أندلوسي، العودة للأعلى",
                            "socialLinksAria": "روابط التواصل الاجتماعي في التذييل"
                        },
                        "floatingMenu": {
                            "openCard": "فتح بطاقة التواصل",
                            "closeCard": "إغلاق بطاقة التواصل",
                            "cardAriaLabel": "بطاقة التواصل",
                            "location": "Karachi, Pakistan",
                            "saveContact": "حفظ جهة الاتصال",
                            "socialLinksAria": "روابط التواصل الاجتماعي"
                        },
                        "common": {
                            "title": "Designer & Developer",
                            "location": "Karachi, Pakistan"
                        }
                    }
                }
        }
    }
]);