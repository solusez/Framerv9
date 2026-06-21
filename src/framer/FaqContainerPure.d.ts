export interface FaqcontainerpureProps {
  /**
   * Variant
   * Friendly names map to internal IDs:
   *   "Desktop" → nFuoi5PRr
   *   "Phone" → KjA8lItZ_
   *   "Tablet" → LP237oOdg
   */
  variant?: 'Desktop' | 'Phone' | 'Tablet' | 'nFuoi5PRr' | 'LP237oOdg' | 'KjA8lItZ_';
  /** Additional properties */
  [key: string]: unknown;
}

import type { ComponentType } from "react";
declare const _default: ComponentType<FaqcontainerpureProps & { variant?: string }>;
export default _default;
