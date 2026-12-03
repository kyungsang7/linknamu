import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-8">
      <section className="w-full max-w-[420px] rounded-[32px] border-2 border-line bg-card px-6 pt-14 pb-12 sm:px-8">
        <ProfileHeader profile={profile} />

        <ul className="mt-9 flex flex-col gap-3.5">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>

        <footer className="mt-8 text-center text-xs text-muted">🌳 링크나무</footer>
      </section>
    </main>
  );
}
