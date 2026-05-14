import { useEffect, useState } from "react";
import Image from "next/image";

interface UserData {
  bio?: string;
}

export default function Home() {
  const [data, setData] = useState<UserData | null>(null);

  useEffect(() => {
    fetch("/api/user?id=1")
      .then((res) => res.json())
      .then((d) => setData(d));
  }, []);

  return (
    <div>
      <h1>Welcome</h1>

      <Image src="/logo.png" alt="Logo" width={100} height={100} />

      <button onClick={() => alert("clicked")}>Click</button>

      <div
        dangerouslySetInnerHTML={{
          __html: data?.bio,
        }}
      />

      <button onClick={() => console.log("debug")}>Log</button>

      {[1, 2, 3].map((item) => (
        <p key={item}>{item}</p>
      ))}
    </div>
  );
}