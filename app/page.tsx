import { redirect } from "next/navigation";

// The site itself is the static page in public/index.html, served at "/" by a rewrite in next.config.mjs.
export default function Home() {
  redirect("/index.html");
}
