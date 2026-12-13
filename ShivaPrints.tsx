import * as React from "react"
import { addPropertyControls } from "framer"

const BASE = "https://raw.githubusercontent.com/nabilrahman/shiva-prints/main/"

type Size = { key: string; label: string; use: string; w: number; h: number; print: string }

const SIZES: Size[] = [
    { key: "phone", label: "Phone & web", use: "Wallpaper, WhatsApp status, social posts", w: 1080, h: 1440, print: "Prints sharp up to 3.5 × 4.75 in" },
    { key: "small-print", label: "Photo print", use: "4 × 6, 5 × 7, pocket and puja-room prints", w: 1800, h: 2400, print: "Sharp up to 6 × 8 in" },
    { key: "a4-frame", label: "Framed print", use: "A4, Letter, 8 × 10, 9 × 12 frames", w: 2700, h: 3600, print: "Sharp up to 9 × 12 in" },
    { key: "large-print", label: "Poster", use: "A3, A2, 16 × 20, 18 × 24", w: 4500, h: 6000, print: "Sharp up to 15 × 20 in · 22 × 30 in for posters" },
    { key: "billboard", label: "Banner & billboard", use: "Temple and festival banners, vertical billboards, large canvas", w: 6912, h: 9216, print: "23 × 31 in up close · 11 × 15 ft from a distance" },
]

type L = { lang: string; text: string }
type Work = { slug: string; title: string; hi: string; ta: string; note: string; more: L[] }

const WORKS: Work[] = [
    {
        slug: "shiva-mahayogi",
        title: "Mahayogi",
        hi: "महायोगी शिव",
        ta: "மகாயோகி சிவன்",
        note: "Shiva in meditation on Kailash at dawn: Ganga in his hair, the trishula and damaru beside him, Nandi resting.",
        more: [{ lang: "ml", text: "മഹായോഗിയായ ശിവൻ" }, { lang: "te", text: "మహాయోగి శివుడు" }, { lang: "kn", text: "ಮಹಾಯೋಗಿ ಶಿವ" }, { lang: "bn", text: "মহাযোগী শিব" }],
    },
    {
        slug: "shiva-nataraja",
        title: "Nataraja",
        hi: "नटराज",
        ta: "நடராஜர்",
        note: "The cosmic dance in the ring of fire, the drum of creation in one hand and the flame of dissolution in the other, the dwarf of ignorance underfoot.",
        more: [{ lang: "ml", text: "നടരാജൻ" }, { lang: "te", text: "నటరాజు" }, { lang: "kn", text: "ನಟರಾಜ" }, { lang: "bn", text: "নটরাজ" }],
    },
    {
        slug: "shiva-ganga",
        title: "The Descent of the Ganga",
        hi: "गंगावतरण",
        ta: "கங்கை இறங்குதல்",
        note: "Shiva on the Himalaya, taking the falling river into his hair so the earth can bear her.",
        more: [{ lang: "ml", text: "ഗംഗാവതരണം" }, { lang: "te", text: "గంగావతరణం" }, { lang: "kn", text: "ಗಂಗಾವತರಣ" }, { lang: "bn", text: "গঙ্গাবতরণ" }],
    },
    {
        slug: "shiva-portrait",
        title: "Shiva, Blessing",
        hi: "शिव, आशीर्वाद देते हुए",
        ta: "அருள்புரியும் சிவன்",
        note: "A half-length portrait for the home shrine: hand raised in blessing, the cobra at his shoulder, Kailash behind and Nandi at his side.",
        more: [{ lang: "ml", text: "അനുഗ്രഹിക്കുന്ന ശിവൻ" }, { lang: "te", text: "ఆశీర్వదించే శివుడు" }, { lang: "kn", text: "ಆಶೀರ್ವದಿಸುವ ಶಿವ" }, { lang: "bn", text: "আশীর্বাদরত শিব" }],
    },
]

const IND = "'Noto Serif Devanagari', 'Noto Serif Tamil', 'Noto Serif Malayalam', 'Noto Serif Telugu', 'Noto Serif Kannada', 'Noto Serif Bengali', 'Noto Sans Devanagari', 'Noto Sans Tamil'"

const MORE_NAMES: L[] = [
    { lang: "ml", text: "ശിവന്റെ ചിത്രങ്ങൾ" },
    { lang: "te", text: "శివుని చిత్రాలు" },
    { lang: "kn", text: "ಶಿವನ ಚಿತ್ರಗಳು" },
    { lang: "bn", text: "শিবের ছবি" },
    { lang: "mr", text: "शिवाची चित्रे" },
]
const MORE_FREE: L[] = [
    { lang: "ml", text: "എല്ലാവർക്കും സൗജന്യം. ഡൗൺലോഡ് ചെയ്യാം, പ്രിന്റ് ചെയ്യാം, ഫ്രെയിം ചെയ്യാം, വിൽക്കാം, പങ്കിടാം. അനുമതിയോ കടപ്പാടോ ആവശ്യമില്ല." },
    { lang: "te", text: "అందరికీ ఉచితం. డౌన్‌లోడ్ చేయండి, ప్రింట్ చేయండి, ఫ్రేమ్ కట్టించండి, అమ్మండి లేదా పంచుకోండి. ఎటువంటి అనుమతి లేదా క్రెడిట్ అవసరం లేదు." },
    { lang: "kn", text: "ಎಲ್ಲರಿಗೂ ಉಚಿತ. ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ, ಮುದ್ರಿಸಿ, ಚೌಕಟ್ಟು ಹಾಕಿಸಿ, ಮಾರಾಟ ಮಾಡಿ ಅಥವಾ ಹಂಚಿಕೊಳ್ಳಿ. ಯಾವುದೇ ಅನುಮತಿ ಅಥವಾ ಕೃತಜ್ಞತೆ ಅಗತ್ಯವಿಲ್ಲ." },
    { lang: "bn", text: "সবার জন্য বিনামূল্যে। ডাউনলোড করুন, প্রিন্ট করুন, ফ্রেমে বাঁধান, বিক্রি করুন বা শেয়ার করুন। কোনো অনুমতি বা কৃতজ্ঞতা স্বীকারের প্রয়োজন নেই।" },
    { lang: "mr", text: "सर्वांसाठी मोफत. डाउनलोड करा, प्रिंट करा, फ्रेम करा, विका किंवा शेअर करा. कोणत्याही परवानगीची किंवा श्रेयाची गरज नाही." },
]
const MORE_LABEL = "More languages · മലയാളം · తెలుగు · ಕನ್ನಡ · বাংলা · मराठी"
const SHARE_TEXT = "शिव के चित्र · சிவனின் படங்கள் · Free images of Shiva to print: https://nabilrahman.com/shiva"

const C = {
    bg: "#100F14",
    surface: "#1A1820",
    line: "rgba(236,232,222,0.12)",
    text: "#ECE8DE",
    muted: "#A39E92",
    accent: "#3E6FA8",
}

const ICONOGRAPHY: { h: string; t: string }[] = [
    { h: "Crescent moon", t: "Worn in the hair as Chandrashekhara. It marks Shiva as master of time, the moon’s waxing and waning." },
    { h: "The Ganga in his hair", t: "When the heavenly river fell to earth, Shiva caught her in his matted locks to break her force (Gangadhara)." },
    { h: "Third eye", t: "The eye of insight between the brows. Opened in anger, it burned Kama, the god of desire, to ash." },
    { h: "Blue throat", t: "Neelakantha: he drank the poison that rose from the churning of the ocean and held it in his throat to save the world." },
    { h: "Three lines of ash", t: "Tripundra, the vibhuti marks worn by devotees of Shiva, recalling the ash that everything returns to." },
    { h: "Cobra", t: "Coiled at his neck: fear and death worn as an ornament, mastered rather than avoided." },
    { h: "Trishula and damaru", t: "The trident of creation, preservation and dissolution, and the small drum whose beat is said to have given rise to sound and the Sanskrit letters." },
    { h: "Nandi", t: "The bull who carries Shiva and sits facing his shrine in every Shiva temple, the model of a devotee’s attention." },
    { h: "Tiger skin", t: "Worn or sat upon: the ascetic who has overcome the wild force of desire and pride." },
]

function fileName(slug: string, s: Size) {
    return `${slug}-${s.key}-${s.w}x${s.h}.jpg`
}
function mb(b?: number) {
    if (!b) return ""
    return b < 1e6 ? `${Math.round(b / 1e3)} KB` : `${(b / 1e6).toFixed(1)} MB`
}

function useWidth() {
    const ref = React.useRef<HTMLDivElement>(null)
    const [w, setW] = React.useState(1200)
    React.useLayoutEffect(() => {
        if (!ref.current) return
        const ro = new ResizeObserver((e) => setW(e[0].contentRect.width))
        ro.observe(ref.current)
        return () => ro.disconnect()
    }, [])
    return [ref, w] as const
}

function More({ children, mt = 0 }: { children: React.ReactNode; mt?: number }) {
    return (
        <details style={{ marginTop: mt }}>
            <summary style={{ cursor: "pointer", minHeight: 44, display: "flex", alignItems: "center", gap: 8, font: `600 14px/1.4 ${IND}, 'Atkinson Hyperlegible', system-ui, sans-serif`, color: C.text, listStylePosition: "inside" }}>
                {MORE_LABEL}
            </summary>
            <div style={{ paddingTop: 8 }}>{children}</div>
        </details>
    )
}

function DownloadButton({ slug, size }: { slug: string; size: Size }) {
    const [state, setState] = React.useState<"idle" | "busy" | "done">("idle")
    const name = fileName(slug, size)
    const url = BASE + name
    const onClick = async (e: React.MouseEvent) => {
        e.preventDefault()
        if (state === "busy") return
        setState("busy")
        try {
            const r = await fetch(url)
            if (!r.ok) throw new Error(String(r.status))
            const blob = await r.blob()
            const a = document.createElement("a")
            a.href = URL.createObjectURL(blob)
            a.download = name
            document.body.appendChild(a)
            a.click()
            a.remove()
            setTimeout(() => URL.revokeObjectURL(a.href), 4000)
            setState("done")
            setTimeout(() => setState("idle"), 2500)
        } catch {
            window.open(url, "_blank", "noopener")
            setState("idle")
        }
    }
    return (
        <a
            href={url}
            onClick={onClick}
            aria-label={`Download ${size.label}, ${size.w} by ${size.h} pixels`}
            style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                minWidth: 124,
                minHeight: 44,
                padding: "0 16px",
                borderRadius: 999,
                border: `1px solid ${state === "done" ? C.accent : "rgba(236,232,222,0.35)"}`,
                background: state === "done" ? C.accent : "transparent",
                color: C.text,
                font: "600 14px/1 'Atkinson Hyperlegible', system-ui, sans-serif",
                textDecoration: "none",
                cursor: state === "busy" ? "progress" : "pointer",
                whiteSpace: "nowrap",
                transition: "background .2s, border-color .2s",
            }}
        >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
            </svg>
            {state === "busy" ? "Preparing…" : state === "done" ? "Saved" : "Download"}
        </a>
    )
}

function useBytes(slug: string) {
    const [bytes, setBytes] = React.useState<number[]>([])
    React.useEffect(() => {
        let live = true
        Promise.all(
            SIZES.map((s) =>
                fetch(BASE + fileName(slug, s), { method: "HEAD" })
                    .then((r) => (r.ok ? Number(r.headers.get("content-length")) || 0 : 0))
                    .catch(() => 0)
            )
        ).then((b) => live && setBytes(b))
        return () => {
            live = false
        }
    }, [slug])
    return bytes
}

function WorkBlock({ work, index, narrow }: { work: Work; index: number; narrow: boolean }) {
    const preview = BASE + fileName(work.slug, SIZES[0])
    const bytes = useBytes(work.slug)
    return (
        <section
            aria-labelledby={`w-${work.slug}`}
            style={{
                display: "grid",
                gridTemplateColumns: narrow ? "1fr" : "minmax(0, 5fr) minmax(0, 6fr)",
                gap: narrow ? 24 : 56,
                alignItems: "start",
                padding: narrow ? "40px 0" : "72px 0",
                borderTop: `1px solid ${C.line}`,
            }}
        >
            <figure style={{ margin: 0, position: narrow ? "static" : "sticky", top: 32 }}>
                <img
                    src={preview}
                    alt={`${work.hi} · ${work.ta} · ${work.more.map((t) => t.text).join(" · ")} · ${work.title}: free image of Shiva to print`}
                    loading={index === 0 ? "eager" : "lazy"}
                    width={1080}
                    height={1440}
                    style={{ display: "block", width: "100%", height: "auto", aspectRatio: "3 / 4", objectFit: "cover", borderRadius: 4, background: C.surface, boxShadow: "0 1px 2px rgba(0,0,0,.4), 0 12px 40px rgba(0,0,0,.35)" }}
                />
            </figure>
            <div>
                <div style={{ font: "500 13px/1 'Atkinson Hyperlegible', system-ui, sans-serif", letterSpacing: "0.12em", textTransform: "uppercase", color: C.muted }}>
                    {String(index + 1).padStart(2, "0")} / {String(WORKS.length).padStart(2, "0")}
                </div>
                <h2 id={`w-${work.slug}`} style={{ margin: "14px 0 10px", font: `500 ${narrow ? 34 : 44}px/1.05 'Cormorant Garamond', Georgia, serif`, color: C.text }}>
                    {work.title}
                </h2>
                <div style={{ margin: "0 0 14px", display: "flex", flexWrap: "wrap", gap: "4px 14px", font: `500 ${narrow ? 18 : 20}px/1.5 ${IND}, Georgia, serif`, color: C.text }}>
                    <span lang="hi">{work.hi}</span>
                    <span lang="ta" style={{ color: C.muted }}>{work.ta}</span>
                </div>
                <div style={{ margin: "-6px 0 14px", display: "flex", flexWrap: "wrap", gap: "2px 12px", font: `400 ${narrow ? 14 : 15}px/1.7 ${IND}, Georgia, serif`, color: C.muted }}>
                    {work.more.map((t) => <span key={t.lang} lang={t.lang}>{t.text}</span>)}
                </div>
                <p style={{ margin: "0 0 28px", maxWidth: 520, font: "400 17px/1.55 'Atkinson Hyperlegible', system-ui, sans-serif", color: C.muted }}>
                    {work.note}
                </p>
                <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                    {SIZES.map((s, i) => (
                        <li
                            key={s.key}
                            style={{
                                display: "flex",
                                flexWrap: narrow ? "wrap" : "nowrap",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 16,
                                padding: "18px 0",
                                borderTop: `1px solid ${C.line}`,
                                borderBottom: i === SIZES.length - 1 ? `1px solid ${C.line}` : undefined,
                            }}
                        >
                            <div style={{ minWidth: 0, flex: "1 1 220px" }}>
                                <div style={{ display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}>
                                    <span style={{ font: "700 16px/1.3 'Atkinson Hyperlegible', system-ui, sans-serif", color: C.text }}>{s.label}</span>
                                    <span style={{ font: "400 14px/1.3 'Atkinson Hyperlegible', system-ui, sans-serif", color: C.muted, fontVariantNumeric: "tabular-nums" }}>
                                        {s.w.toLocaleString()} × {s.h.toLocaleString()} px{bytes[i] ? ` · ${mb(bytes[i])}` : ""}
                                    </span>
                                </div>
                                <div style={{ marginTop: 4, font: "400 14px/1.45 'Atkinson Hyperlegible', system-ui, sans-serif", color: C.muted }}>
                                    {s.use}. {s.print}.
                                </div>
                            </div>
                            <DownloadButton slug={work.slug} size={s} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

function ArtistNote({ narrow }: { narrow: boolean }) {
    const ind = `400 ${narrow ? 15 : 16}px/1.75 ${IND}, system-ui, sans-serif`
    return (
        <aside aria-labelledby="artist-note" style={{ margin: narrow ? "36px 0 0" : "48px 0 0", maxWidth: 720 }}>
            <div id="artist-note" style={{ font: "500 13px/1 'Atkinson Hyperlegible', system-ui, sans-serif", letterSpacing: "0.12em", textTransform: "uppercase", color: C.muted, marginBottom: 14 }}>
                A note from the artist
            </div>
            <p style={{ margin: "0 0 14px", font: `italic 500 ${narrow ? 22 : 26}px/1.35 'Cormorant Garamond', Georgia, serif`, color: C.text }}>
                I’m an artist, and these images are my work. Indian painters have always given the gods the faces of living people: Raja Ravi Varma painted his deities from models he knew, and the calendar and bazaar prints that followed filled millions of homes with faces from their own streets. I am working in that tradition.
            </p>
            <p style={{ margin: "0 0 16px", font: "400 16px/1.6 'Atkinson Hyperlegible', system-ui, sans-serif", color: C.muted }}>
                They are an artist’s devotional interpretation, painted to keep the traditional forms of Shiva (the moon, the Ganga, the third eye, the blue throat, the trishula and damaru) intact. They are free for anyone to use.
            </p>
            <div style={{ font: "500 15px/1.4 'Atkinson Hyperlegible', system-ui, sans-serif", color: C.text, marginBottom: 18 }}>— Nabil Rahman</div>
            <p lang="hi" style={{ margin: "0 0 8px", font: ind, color: C.text }}>मैं एक कलाकार हूँ। भारतीय चित्रकारों ने हमेशा देवताओं को जीवित लोगों के चेहरे दिए हैं; ये चित्र उसी परंपरा में मेरा योगदान हैं।</p>
            <p lang="ta" style={{ margin: "0 0 8px", font: ind, color: C.text }}>நான் ஒரு கலைஞன். இந்திய ஓவியர்கள் எப்போதும் தெய்வங்களுக்கு வாழும் மனிதர்களின் முகங்களைக் கொடுத்துள்ளனர்; இந்தப் படங்கள் அந்த மரபில் என் பங்களிப்பு.</p>
        </aside>
    )
}

function IconographySection({ narrow }: { narrow: boolean }) {
    return (
        <section id="reading" aria-labelledby="reading-h" style={{ borderTop: `1px solid ${C.line}`, padding: narrow ? "40px 0 48px" : "72px 0 80px" }}>
            <h2 id="reading-h" style={{ margin: "0 0 8px", font: `500 ${narrow ? 34 : 44}px/1.05 'Cormorant Garamond', Georgia, serif` }}>
                Reading the image
            </h2>
            <div style={{ margin: "0 0 28px", display: "flex", flexWrap: "wrap", gap: "4px 16px", font: `500 ${narrow ? 18 : 20}px/1.5 ${IND}, Georgia, serif` }}>
                <span lang="hi">शिव के प्रतीक</span>
                <span lang="ta" style={{ color: C.muted }}>சிவனின் அடையாளங்கள்</span>
            </div>
            <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: narrow ? "1fr" : "repeat(3, minmax(0, 1fr))", gap: narrow ? 0 : "0 40px", maxWidth: 1080 }}>
                {ICONOGRAPHY.map((p, i) => (
                    <li key={p.h} style={{ display: "grid", gridTemplateColumns: "32px minmax(0, 1fr)", gap: 10, padding: "20px 0", borderTop: `1px solid ${C.line}` }}>
                        <span aria-hidden style={{ font: "500 13px/1.9 'Atkinson Hyperlegible', system-ui, sans-serif", color: C.muted, fontVariantNumeric: "tabular-nums" }}>{String(i + 1).padStart(2, "0")}</span>
                        <div>
                            <h3 style={{ margin: "0 0 6px", font: "700 17px/1.35 'Atkinson Hyperlegible', system-ui, sans-serif", color: C.text }}>{p.h}</h3>
                            <p style={{ margin: 0, font: "400 15px/1.6 'Atkinson Hyperlegible', system-ui, sans-serif", color: C.muted }}>{p.t}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    )
}

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 */
export default function ShivaPrints() {
    const [ref, width] = useWidth()
    const narrow = width < 760
    const pad = narrow ? 20 : 48
    React.useEffect(() => {
        const id = "sp-fonts"
        if (document.getElementById(id)) return
        const l = document.createElement("link")
        l.id = id
        l.rel = "stylesheet"
        l.href = "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Cormorant+Garamond:ital,wght@0,500;1,500&family=Noto+Serif+Devanagari:wght@500;700&family=Noto+Serif+Tamil:wght@500;700&family=Noto+Serif+Malayalam:wght@500;700&family=Noto+Serif+Telugu:wght@500;700&family=Noto+Serif+Kannada:wght@500;700&family=Noto+Serif+Bengali:wght@500;700&display=swap"
        document.head.appendChild(l)
    }, [])
    return (
        <div ref={ref} style={{ width: "100%", background: C.bg, color: C.text, overflowX: "clip" }}>
            <main style={{ maxWidth: 1180, margin: "0 auto", padding: `0 ${pad}px` }}>
                <header style={{ padding: narrow ? "28px 0 40px" : "40px 0 72px" }}>
                    <a href="/" style={{ font: "500 14px/1 'Atkinson Hyperlegible', system-ui, sans-serif", color: C.muted, textDecoration: "none", letterSpacing: "0.04em" }}>
                        Nabil Rahman
                    </a>
                    <h1 style={{ margin: narrow ? "48px 0 16px" : "88px 0 20px", maxWidth: 1040, font: `500 ${narrow ? 46 : 76}px/0.98 'Cormorant Garamond', Georgia, serif`, letterSpacing: "-0.01em" }}>
                        Images of Shiva, <em style={{ fontStyle: "italic" }}>free to print</em>
                    </h1>
                    <div style={{ margin: "0 0 18px", display: "flex", flexWrap: "wrap", gap: "4px 16px", font: `500 ${narrow ? 20 : 24}px/1.5 ${IND}, Georgia, serif` }}>
                        <span lang="hi">शिव के चित्र</span>
                        <span lang="ta" style={{ color: C.muted }}>சிவனின் படங்கள்</span>
                    </div>
                    <div style={{ margin: "-10px 0 18px", display: "flex", flexWrap: "wrap", gap: "2px 14px", font: `500 ${narrow ? 15 : 17}px/1.7 ${IND}, Georgia, serif`, color: C.muted }}>
                        {MORE_NAMES.map((n) => <span key={n.lang} lang={n.lang}>{n.text}</span>)}
                    </div>
                    <p style={{ margin: 0, maxWidth: 560, font: `400 ${narrow ? 17 : 19}px/1.55 'Atkinson Hyperlegible', system-ui, sans-serif`, color: C.muted }}>
                        Four devotional images, each in five sizes, from a phone screen to a billboard. Pick the size closest to how big you’ll print it.
                    </p>
                    <div style={{ margin: narrow ? "28px 0 0" : "36px 0 0", maxWidth: 720, padding: narrow ? "18px 18px" : "22px 26px", background: C.surface, border: `1px solid ${C.line}`, borderLeft: `3px solid ${C.accent}`, borderRadius: 6 }}>
                        <p lang="hi" style={{ margin: "0 0 12px", font: `400 ${narrow ? 16 : 17}px/1.75 ${IND}, system-ui, sans-serif`, color: C.text }}>
                            <strong style={{ fontWeight: 700 }}>सबके लिए मुफ़्त।</strong> डाउनलोड करें, प्रिंट करें, फ़्रेम करें, बेचें या साझा करें। किसी अनुमति या श्रेय की ज़रूरत नहीं।
                        </p>
                        <p lang="ta" style={{ margin: "0 0 12px", font: `400 ${narrow ? 16 : 17}px/1.75 ${IND}, system-ui, sans-serif`, color: C.text }}>
                            <strong style={{ fontWeight: 700 }}>அனைவருக்கும் இலவசம்.</strong> பதிவிறக்கலாம், அச்சிடலாம், சட்டமிடலாம், விற்கலாம், பகிரலாம். அனுமதியோ நன்றிக்குறிப்போ தேவையில்லை.
                        </p>
                        <More>
                            {MORE_FREE.map((f) => (
                                <p key={f.lang} lang={f.lang} style={{ margin: "0 0 12px", font: `400 ${narrow ? 15 : 16}px/1.75 ${IND}, system-ui, sans-serif`, color: C.text }}>{f.text}</p>
                            ))}
                        </More>
                        <p lang="en" style={{ margin: 0, font: "400 15px/1.6 'Atkinson Hyperlegible', system-ui, sans-serif", color: C.muted }}>
                            <strong style={{ fontWeight: 700, color: C.text }}>Free for everyone.</strong> Download, print, frame, sell or share. No permission or credit needed. Public domain (<a href="https://creativecommons.org/publicdomain/zero/1.0/" rel="license" style={{ color: C.text }}>CC0</a>).
                        </p>
                    </div>
                    <a
                        href={`https://wa.me/?text=${encodeURIComponent(SHARE_TEXT)}`}
                        target="_blank"
                        rel="noopener"
                        style={{ display: "inline-flex", alignItems: "center", gap: 10, marginTop: 20, minHeight: 48, padding: "0 22px", borderRadius: 999, background: C.accent, color: "#fff", textDecoration: "none", font: `600 16px/1 ${IND}, 'Atkinson Hyperlegible', system-ui, sans-serif` }}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                            <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13" />
                        </svg>
                        <span lang="hi">WhatsApp पर भेजें</span>
                        <span style={{ opacity: 0.85, fontFamily: "'Atkinson Hyperlegible', system-ui, sans-serif" }}>· Share</span>
                    </a>
                    <ArtistNote narrow={narrow} />
                </header>
                {WORKS.map((w, i) => (
                    <WorkBlock key={w.slug} work={w} index={i} narrow={narrow} />
                ))}
                <IconographySection narrow={narrow} />
                <section aria-labelledby="guide" style={{ borderTop: `1px solid ${C.line}`, padding: narrow ? "40px 0 56px" : "72px 0 96px" }}>
                    <h2 id="guide" style={{ margin: "0 0 20px", font: `500 ${narrow ? 30 : 36}px/1.1 'Cormorant Garamond', Georgia, serif` }}>
                        Choosing a size
                    </h2>
                    <div style={{ display: "grid", gridTemplateColumns: narrow ? "1fr" : "repeat(3, minmax(0, 1fr))", gap: narrow ? 20 : 40, maxWidth: 1000 }}>
                        {[
                            ["Held in the hand", "Cards, photos and frames are seen from arm’s length, so they need about 300 pixels per inch. Use Photo print or Framed print."],
                            ["On a wall", "Posters are looked at from a few feet away; 150–200 pixels per inch is plenty. Use Poster for anything up to about 2 × 3 ft."],
                            ["Across a temple ground or road", "Banners and billboards are seen from far off and print at 15–50 pixels per inch. The largest file covers them; tell the printer it is a vertical design."],
                        ].map(([h, t]) => (
                            <div key={h}>
                                <div style={{ font: "700 16px/1.3 'Atkinson Hyperlegible', system-ui, sans-serif", marginBottom: 6 }}>{h}</div>
                                <p style={{ margin: 0, font: "400 15px/1.55 'Atkinson Hyperlegible', system-ui, sans-serif", color: C.muted }}>{t}</p>
                            </div>
                        ))}
                    </div>
                    <p style={{ margin: narrow ? "32px 0 0" : "48px 0 0", maxWidth: 640, font: "400 15px/1.55 'Atkinson Hyperlegible', system-ui, sans-serif", color: C.muted }}>
                        All files are 3:4 portrait JPEGs. For a different shape, such as 4 × 6 or A-sizes, ask the printer to fit the image with a narrow border rather than crop it, so nothing at the edges gets cut off.
                    </p>
                </section>
            </main>
        </div>
    )
}

addPropertyControls(ShivaPrints, {})
