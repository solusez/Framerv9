export interface CtacompletpureProps {
  /**
   * Variant
   * Friendly names map to internal IDs:
   *   "Variant 1" → xw5NbmATL
   *   "Mobile" → HQsrcdZQs
   *   "Tablet" → LyWFLVafP
   */
  variant?: 'Variant 1' | 'Mobile' | 'Tablet' | 'xw5NbmATL' | 'HQsrcdZQs' | 'LyWFLVafP';
  /** Additional properties */
  [key: string]: unknown;
}

import type { ComponentType } from "react";
declare const _default: ComponentType<CtacompletpureProps & { variant?: string }>;
export default _default;
