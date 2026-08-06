import Image from "next/image";

type AvatarProps = {
  name: string;
  src?: string;
  size?: number;
};

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  const initials = parts.length > 1 ? `${parts[0][0]}${parts[parts.length - 1][0]}` : parts[0].slice(0, 2);
  return initials.toUpperCase();
}

export function Avatar({ name, src, size = 48 }: AvatarProps) {
  if (src) {
    return (
      <Image
        src={src}
        alt={name}
        width={size}
        height={size}
        className="rounded-full object-cover"
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 font-mono text-sm font-semibold text-background"
      style={{ width: size, height: size }}
    >
      {getInitials(name)}
    </div>
  );
}
