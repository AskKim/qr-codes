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
  version: '0.1.0-alpha.4',
  moduleId: 'qr-codes',
  kind: 'panel',
  title: 'QR Codes & Barn Card Scanner Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
  "@domain/deepLinkRoutes",
  "@domain/syncAndExports/thermalLabelPresetTypes"
]),
  sourceFileCount: 4,
  sourceFiles: Object.freeze([
  "src/components/common/QrCardScannerModal.tsx",
  "src/domain/qrCode.ts",
  "src/domain/qrCardDeepLink.ts",
  "src/domain/syncAndExports/thermalCageCard.ts"
]),
});
