export interface CompareskinpureProps {
  /**
   * Variant
   * Friendly names map to internal IDs:
   *   "Desktop" → p3vbfCSYT
   *   "Phone" → uGs_7WKbe
   *   "Tablet" → OJyNErxoW
   */
  variant?: 'Desktop' | 'Phone' | 'Tablet' | 'p3vbfCSYT' | 'OJyNErxoW' | 'uGs_7WKbe';
  /** Additional properties */
  [key: string]: unknown;
}

import type { ComponentType } from "react";
declare const _default: ComponentType<CompareskinpureProps & { variant?: string }>;
export default _default;
