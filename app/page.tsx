"use client";
import { useEffect, useRef, useState } from "react";

function openDb() {
  return new Promise<IDBDatabase>((ok, no) => {
    const r = indexedDB.open("matchday", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("s");
    r.onsuccess = () => ok(r.result);
    r.onerror = () => no(r.error);
  });
}

export default function Home() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [status, setStatus] = useState("Get ready for matchday.");
  const [party, setParty] = useState(false);
  const [sub, setSub] = useState("");
  const use = (b?: Blob) => { if (b) audio.current = new Audio(URL.createObjectURL(b)); };

  useEffect(() => {
    navigator.serviceWorker?.register("/sw.js");
    openDb().then(d => {
      const r = d.transaction("s").objectStore("s").get("song");
      r.onsuccess = () => use(r.result);
    });
    if (location.search.includes("match")) {
      setParty(true);
      setStatus("Kickoff is about 10 minutes away. Tap Play my song.");
    }
  }, []);

  async function choose(file?: File) {
    if (!file) return;
    use(file);
    (await openDb()).transaction("s", "readwrite").objectStore("s").put(file, "song");
    setStatus("Song saved.");
  }

  async function enable() {
    try {
      if (await Notification.requestPermission() !== "granted") return setStatus("Allow notifications in iPhone Settings.");
      const reg = await navigator.serviceWorker.ready;
      const s = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY });
      setSub(JSON.stringify(s));
      setStatus("Copy this text into the Netlify variable PUSH_SUBSCRIPTION.");
    } catch {
      setStatus("Open this from your Home Screen icon and check your public key.");
    }
  }

  return (
    <main>
      <h1>Hala Madrid!</h1>
      <p role="status">{status}</p>
      <button id="play" onClick={() => { setParty(true); audio.current ? audio.current.play() : setStatus("Choose your song file first."); }}>Play my song</button>
      <label>Choose song file<input type="file" accept="audio/*" onChange={e => choose(e.target.files?.[0])} /></label>
      <button onClick={enable}>Enable notifications</button>
      {sub && <textarea readOnly value={sub} />}
      {party && Array.from({ length: 40 }, (_, n) => (
        <i key={n} style={{ left: `${(n * 37) % 100}%`, background: n % 2 ? "#f2c14e" : "#fff", animationDelay: `${(n % 10) * 0.3}s` }} />
      ))}
    </main>
  );
}
