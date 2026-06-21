export interface TestimonialpureProps {
  /**
   * Variant
   * Friendly names map to internal IDs:
   *   "Desktop" → jZ6XvJ8mr
   *   "Phone" → X6TRaA5jT
   *   "Tablet" → WnEMX6FG6
   */
  variant?: 'Desktop' | 'Phone' | 'Tablet' | 'jZ6XvJ8mr' | 'WnEMX6FG6' | 'X6TRaA5jT';
  /** Additional properties */
  [key: string]: unknown;
}

import type { ComponentType } from "react";
declare const _default: ComponentType<TestimonialpureProps & { variant?: string }>;
export default _default;
