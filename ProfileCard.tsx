import type { CSSProperties } from "react";
import "./ProfileCard.css";

export interface ProfileCardProps {
  name: string;
  role: string;
}

export function ProfileCard({ name, role }: ProfileCardProps) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return (
    <article className="profile-card" aria-label={`${name}, ${role}`}>
      <div className="profile-card__avatar" aria-hidden="true">
        {initials || "?"}
      </div>
      <div className="profile-card__details">
        <h2 className="profile-card__name">{name}</h2>
        <p className="profile-card__role">{role}</p>
      </div>
    </article>
  );
}

export default ProfileCard;
