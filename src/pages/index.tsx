import { useEffect, useState } from "react";


export default function Home() {
  const [data, setData] = useState<any>(null); // ❌ any type

  useEffect(() => {
    fetch("/api/user?id=1")
      .then((res) => res.json())
      .then((d) => setData(d));
  }, []); // ❌ missing error handling

  return (
    <div>
      <h1>Welcome</h1>

      {/* ❌ Accessibility: img missing alt */}
      <img src="/logo.png" />

      {/* ❌ Accessibility: button without accessible label */}
      <button onClick={() => alert("clicked")}>Click</button>

      {/* ❌ Security: dangerouslySetInnerHTML */}
      <div
        dangerouslySetInnerHTML={{
          __html: data?.bio,
        }}
      />

      {/* ❌ ESLint: inline function + console */}
      <button onClick={() => console.log("debug")}>Log</button>

      {/* ❌ Missing key in list */}
      {[1, 2, 3].map((item) => (
        <p>{item}</p>
      ))}
    </div>
  );
}
