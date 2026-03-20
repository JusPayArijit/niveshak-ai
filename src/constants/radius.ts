export const Radius = {
  none: 0,
  xs: 6,
  sm: 10,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  full: 9999,
} as const;

export type RadiusKey = keyof typeof Radius;
export type RadiusValue = (typeof Radius)[RadiusKey];

// Semantic radius aliases
export const ComponentRadius = {
  button: Radius.xl,         // 20px — primary buttons
  card: Radius.lg,           // 16px — cards
  input: Radius.md,          // 12px — text inputs
  badge: Radius.full,        // pill-shaped badges
  modal: Radius.xl,          // 20px — bottom sheet modals
  chip: Radius.full,         // pill chips (e.g. language toggle)
  progressBar: Radius.full,  // rounded progress bars
  icon: Radius.sm,           // 10px — icon containers
} as const;
