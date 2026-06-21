export interface AboutpureProps {
  /**
   * Variant
   * Friendly names map to internal IDs:
   *   "Desktop" → cCyu7hZ5R
   *   "Phone" → DI_vQuWeE
   *   "Tablet" → h7emkZMHk
   */
  variant?: 'Desktop' | 'Phone' | 'Tablet' | 'cCyu7hZ5R' | 'h7emkZMHk' | 'DI_vQuWeE';
  /** Additional properties */
  [key: string]: unknown;
}

import type { ComponentType } from "react";
declare const _default: ComponentType<AboutpureProps & { variant?: string }>;
export default _default;
