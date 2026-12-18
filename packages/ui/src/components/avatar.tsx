
import { useEffect, useRef } from "react";
import {
  mountAvatar,
  type AvatarOptions,
  type MountedAvatar,
} from "open-bot-avatar/dom";

interface BotAvatarProps extends AvatarOptions {
  size?: number;
}

export function BotAvatar({ size = 96, ...options }: BotAvatarProps) {
  const host = useRef<HTMLDivElement>(null);
  const avatar = useRef<MountedAvatar | null>(null);

  useEffect(() => {
    if (!host.current) return;

    avatar.current = mountAvatar(host.current, options);

    return () => {
      avatar.current?.destroy();
      avatar.current = null;
    };
  }, [options.definition]);

  useEffect(() => {
    avatar.current?.update(options);
  }, [
    options.color,
    options.eyeColor,
    options.state,
    options.mood,
    options.followPointer,
    options.lookAt,
    options.holdGaze,
    options.view,
    options.depth,
    options.material,
    options.reducedMotion,
  ]);

  return (
    <div
      ref={host}
      style={{
        width: size,
        aspectRatio: "1",
      }}
    />
  );
}
