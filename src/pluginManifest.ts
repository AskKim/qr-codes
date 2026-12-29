/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the QR Codes & Barn Card Scanner Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/qr-codes`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/qr-codes',
  version: '0.1.0-alpha.1',
  moduleId: 'qr-codes',
  kind: 'panel',
  title: 'QR Codes & Barn Card Scanner Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
  "@domain/carrierGenetics",
  "@domain/deepLinkRoutes",
  "@domain/geneticsEngine",
  "@domain/inputSanitization",
  "@domain/models",
  "@domain/pedigreeCalculator",
  "@domain/syncAndExports/thermalLabelPresetTypes",
  "@utils/useAccessibleDialog",
  "DialogShell"
]),
  sourceFileCount: 4,
  sourceFiles: Object.freeze([
  "src/components/common/QrCardScannerModal.tsx",
  "src/domain/qrCode.ts",
  "src/domain/qrCardDeepLink.ts",
  "src/domain/syncAndExports/thermalCageCard.ts"
]),
});
