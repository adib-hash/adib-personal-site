import { useState, useEffect, useRef } from "react";
import { ExternalLink } from "lucide-react";
import Seo from "../../components/Seo";
import ListenBar from "../../components/ListenBar";
import audioManifest from "../../data/audio/democracy.json";

// An unlisted audio edition of someone else's essay, for personal listening.
// It is not linked from the site or the sitemap, and is marked noindex here and
// with an X-Robots-Tag header in vercel.json. It plays the audio and links to
// the original rather than reproducing the text.
const ORIGINAL = "https://patrickcollison.substack.com/p/democracy-in-america";

// ListenBar appends alpha to hex values, so it needs literal colours. These
// match the research pieces' warm palette and follow the system light/dark mode.
const DARK = { bg: "#16140f", surface: "#1d1b16", card: "#25221c", border: "#38332b", text: "#efe9de", dim: "#c4bbab", muted: "#8e8576", accent: "#d6a64a" };
const LIGHT = { bg: "#f3f1ec", surface: "#e9e5dd", card: "#fbfaf7", border: "#d6cfc3", text: "#1e1a14", dim: "#463f34", muted: "#776d5f", accent: "#946512" };

function usePalette() {
  const q = typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;
  const [light, setLight] = useState(!!q?.matches);
  useEffect(() => {
    if (!q) return;
    const on = (e) => setLight(e.matches);
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return light ? LIGHT : DARK;
}

function useNoIndex() {
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);
}

const CSS = `
.dm-root{
  --bg:${DARK.bg}; --line:${DARK.border}; --text:${DARK.text}; --dim:${DARK.dim}; --muted:${DARK.muted}; --gold:${DARK.accent};
  --jb-mono:var(--font-mono); --jb-sans:var(--font-sans);
  background:var(--bg); color:var(--text); min-height:100vh; min-height:100dvh;
  display:flex; flex-direction:column;
  padding:max(48px, env(safe-area-inset-top)) max(20px, env(safe-area-inset-right)) max(40px, env(safe-area-inset-bottom)) max(20px, env(safe-area-inset-left));
}
@media (prefers-color-scheme: light){.dm-root{
  --bg:${LIGHT.bg}; --line:${LIGHT.border}; --text:${LIGHT.text}; --dim:${LIGHT.dim}; --muted:${LIGHT.muted}; --gold:${LIGHT.accent}; color-scheme:light;
}}
.dm-wrap{width:100%; max-width:620px; margin:auto}
.dm-kicker{font-family:var(--font-sans); font-size:12px; letter-spacing:.14em; text-transform:uppercase; color:var(--gold); margin:0}
.dm-title{font-family:var(--font-serif); font-weight:400; font-size:clamp(40px, 11vw, 64px); line-height:1.02; letter-spacing:-.01em; margin:16px 0 14px; color:var(--text); text-wrap:balance}
.dm-byline{font-family:var(--font-display); font-size:19px; line-height:1.5; color:var(--dim); margin:0 0 32px}
.dm-note{font-family:var(--font-display); font-size:16px; line-height:1.65; color:var(--muted); margin:28px 0 0; padding-top:20px; border-top:1px solid var(--line)}
.dm-link{display:inline-flex; align-items:center; gap:6px; margin-top:14px; font-family:var(--font-sans); font-size:15px; color:var(--gold); text-decoration:none; padding:8px 0}
.dm-link:hover{text-decoration:underline; text-underline-offset:3px}
.dm-root :focus-visible{outline:2px solid var(--gold); outline-offset:3px; border-radius:2px}
`;

export default function Democracy() {
  const palette = usePalette();
  const audioRef = useRef(null);
  useNoIndex();

  return (
    <div className="dm-root">
      <Seo title="Democracy in America (audio)" description="An audio edition of Patrick Collison's essay." />
      <style>{CSS}</style>
      <main className="dm-wrap">
        <p className="dm-kicker">Audio edition</p>
        <h1 className="dm-title">Democracy in America</h1>
        <p className="dm-byline">Patrick Collison · Nov 25, 2026</p>

        <ListenBar manifest={audioManifest} palette={palette} controlsRef={audioRef} />

        <p className="dm-note">
          Read aloud in full from the original post, for listening on the go. The words and the essay are Patrick’s.
          <br />
          <a className="dm-link" href={ORIGINAL} target="_blank" rel="noopener noreferrer">
            Read the original on Substack <ExternalLink size={15} aria-hidden="true" />
          </a>
        </p>
      </main>
    </div>
  );
}
