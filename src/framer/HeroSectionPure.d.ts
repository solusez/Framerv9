export interface HerosectionpureProps {
  /**
   * Variant
   * Friendly names map to internal IDs:
   *   "Desktop" → eaYIKhva8
   *   "Phone" → JCFRQ1j_9
   *   "Tablet" → wmcNIBhBJ
   */
  variant?: 'Desktop' | 'Phone' | 'Tablet' | 'eaYIKhva8' | 'wmcNIBhBJ' | 'JCFRQ1j_9';
  /** Additional properties */
  [key: string]: unknown;
}

import type { ComponentType } from "react";
declare const _default: ComponentType<HerosectionpureProps & { variant?: string }>;
export default _default;
