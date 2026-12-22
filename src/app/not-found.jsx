import Link from "next/link";
import Ornament from "@/components/Ornament";

export const metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main>
      <article className="subpage wrap">
        <Ornament title="PAGE NOT FOUND" as="h1" />
        <p className="lede">
          This page doesn&apos;t exist. <Link href="/">Return to the home page</Link>.
        </p>
      </article>
    </main>
  );
}
