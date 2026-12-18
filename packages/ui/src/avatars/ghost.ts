import type { AvatarDefinition } from "open-bot-avatar";

export const ghostAvatar: AvatarDefinition = {
  version: 1,
  id: "ghost",
  name: "Ghost",
  body: {
    path: "M14.286 67.857 C10.714 32.143 25 7.143 50 7.143 C75 7.143 89.286 32.143 85.714 67.857 C85.714 85.714 75 89.286 67.857 78.571 Q62.5 71.429 57.143 78.571 Q50 92.857 42.857 78.571 Q37.5 71.429 32.143 78.571 C25 89.286 14.286 85.714 14.286 67.857Z",
  },
  eyes: {
    x: 50,
    y: 42.857,
    spacing: 22.143,
    scale: 1,
  },
};
