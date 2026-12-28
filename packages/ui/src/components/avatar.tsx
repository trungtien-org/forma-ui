/**
 * @registry
 * name="avatar"
 * type="ui"
 * title="Avatar"
 * description="Geometric monogram and portrait frame built on @base-ui/react/avatar."
 * dependencies="@base-ui/react"
 * registryDependencies="forma-provider"
 */
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { cn } from "../lib/cn";

export interface AvatarProps {
  src?: string;
  alt?: string;
  fallback: string;
  size?: "sm" | "md" | "lg";
  shape?: "square" | "circle";
  className?: string;
}

export function Avatar({
  src,
  alt,
  fallback,
  size = "md",
  shape = "square",
  className,
}: AvatarProps) {
  const dims =
    size === "sm"
      ? "h-8 w-8 text-xs"
      : size === "lg"
        ? "h-12 w-12 text-base"
        : "h-10 w-10 text-sm";

  return (
    <BaseAvatar.Root
      className={cn(
        "forma-frame inline-flex shrink-0 items-center justify-center overflow-hidden bg-[var(--forma-secondary)] text-[var(--forma-secondary-fg)] font-bold",
        dims,
        shape === "circle" ? "rounded-full" : "rounded-[var(--forma-radius)]",
        className,
      )}
    >
      {src ? (
        <BaseAvatar.Image
          src={src}
          alt={alt ?? fallback}
          className="h-full w-full object-cover"
        />
      ) : null}
      <BaseAvatar.Fallback className="forma-mono uppercase tracking-wider">
        {fallback}
      </BaseAvatar.Fallback>
    </BaseAvatar.Root>
  );
}
