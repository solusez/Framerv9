export interface SavingcardspureProps {
  /**
   * Variant
   * Friendly names map to internal IDs:
   *   "Desktop" → I7eJ3aeaH
   *   "Phone" → yfqDdHBIZ
   *   "Tablet" → aNTWNJiwU
   */
  variant?: 'Desktop' | 'Phone' | 'Tablet' | 'I7eJ3aeaH' | 'aNTWNJiwU' | 'yfqDdHBIZ';
  /** Additional properties */
  [key: string]: unknown;
}

import type { ComponentType } from "react";
declare const _default: ComponentType<SavingcardspureProps & { variant?: string }>;
export default _default;
