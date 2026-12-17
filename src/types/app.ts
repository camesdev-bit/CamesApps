export type AppStatus = "pending" | "approved" | "rejected" | "suspended";

/** Mirrors `apps/<slug>/app.json` in the `cames-data` repo (see CLAUDE.md §2). */
export interface AppMeta {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  category: string;
  developer: { githubId: number; githubUsername: string };
  version: string;
  versionCode: number;
  minAndroid: string;
  packageName: string;
  sizeBytes: number;
  sha256: string;
  release: { tag: string; assetId: number; assetName: string };
  status: AppStatus;
  createdAt: string;
  updatedAt: string;
}

/** Display-ready app: metadata plus resolved image URLs. */
export interface AppListing extends AppMeta {
  iconUrl: string;
  /** Wide image shown on the left of the app card ("BENNER" in the mockup). */
  bannerUrl: string;
  screenshotUrls: string[];
  featured?: boolean;
}

export interface Category {
  slug: string;
  label: string;
}
