export interface ContentProps {
  /**
   * Variant
   * Friendly names map to internal IDs:
   *   "Dark header open" → p2yOVTjBW
   *   "Dark Header" → Fazx9PwZ0
   *   "Desktop Default - Opened" → m0Ad3nMll
   *   "Desktop Default" → VMNv7iSJG
   *   "Mobile default" → vldecbmYq
   *   "Mobile open" → i6iGqhvC7
   */
  variant?: 'Dark header open' | 'Dark Header' | 'Desktop Default - Opened' | 'Desktop Default' | 'Mobile default' | 'Mobile open' | 'VMNv7iSJG' | 'm0Ad3nMll' | 'Fazx9PwZ0' | 'p2yOVTjBW' | 'vldecbmYq' | 'i6iGqhvC7';
  /**
   * Click — pass as `V4rnJlDL4` not `click`.
   */
  V4rnJlDL4?: () => void;
  /** Additional properties */
  [key: string]: unknown;
}

import type { ComponentType } from "react";
declare const _default: ComponentType<ContentProps & { variant?: string }>;
export default _default;
