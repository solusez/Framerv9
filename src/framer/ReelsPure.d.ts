export interface ReelspureProps {
  /**
   * Variant
   * Friendly names map to internal IDs:
   *   "Desktop" → Rx4VOkbMM
   *   "Phone" → pIRfLjakA
   *   "Tablet" → SNQlDTi2i
   */
  variant?: 'Desktop' | 'Phone' | 'Tablet' | 'Rx4VOkbMM' | 'SNQlDTi2i' | 'pIRfLjakA';
  /** Additional properties */
  [key: string]: unknown;
}

import type { ComponentType } from "react";
declare const _default: ComponentType<ReelspureProps & { variant?: string }>;
export default _default;
