// Shared motion values so every animation feels the same.
export const ease = [0.22, 1, 0.36, 1] as const;

export const blurIn = {
  hidden: { opacity: 0, filter: "blur(10px)", y: 20 },
  visible: { opacity: 1, filter: "blur(0px)", y: 0 },
};
