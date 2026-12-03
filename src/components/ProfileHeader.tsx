import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="text-center">
      <div className="mx-auto mb-6 grid size-28 place-items-center overflow-hidden rounded-full border-2 border-line bg-background text-4xl font-bold text-accent">
        {profile.avatar ? (
          <Image
            src={profile.avatar}
            alt={profile.name}
            width={112}
            height={112}
            className="size-full object-cover"
            priority
          />
        ) : (
          <span aria-hidden="true">{profile.name.charAt(0)}</span>
        )}
      </div>
      <h1 className="mb-1.5 text-[22px] font-bold">{profile.name}</h1>
      <p className="text-[15px] text-muted">{profile.bio}</p>
    </header>
  );
}
