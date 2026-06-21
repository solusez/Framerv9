export interface RecentproductspureProps {
  /**
   * Variant
   * Friendly names map to internal IDs:
   *   "Desktop" → CVyuuJGdl
   *   "Phone" → OmtxD8cSL
   *   "Tablet" → ia7KrFGpY
   */
  variant?: 'Desktop' | 'Phone' | 'Tablet' | 'CVyuuJGdl' | 'ia7KrFGpY' | 'OmtxD8cSL';
  /** Additional properties */
  [key: string]: unknown;
}

import type { ComponentType } from "react";
declare const _default: ComponentType<RecentproductspureProps & { variant?: string }>;
export default _default;
