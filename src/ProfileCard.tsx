import "./ProfileCard.css";

export interface ProfileCardProps {
  name: string;
  role: string;
}

export default function ProfileCard({ name, role }: ProfileCardProps) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("");
  return (
    <article className="profile-card" aria-label={`${name}, ${role}`}>
      <div className="profile-card__avatar" aria-hidden="true">{initials || "?"}</div>
      <div className="profile-card__details">
        <h2 className="profile-card__name">{name}</h2>
        <p className="profile-card__role"><span className="role-indicator" />{role}</p>
      </div>
      <span className="profile-card__arrow" aria-hidden="true">↗</span>
    </article>
  );
}
