import type { ComponentType } from "react";

import type { Route, SiteConfig } from "../../lib/site-config";

import type { PageContent } from "../../lib/content";

import { Home } from "./Pages";
import { Contact } from "./Pages";
import { Cookies } from "./Pages";
import { Privacy } from "./Pages";
import { Terms } from "./Pages";

// AUTO-COMPOSED by the per-route native authoring pass — entries are
// merged per route from each accepted patch; hand edits are overwritten.
// An unregistered route renders the deterministic composition.

export type NativeRouteProps = {
  route: Route;
  content: PageContent;
  config: SiteConfig;
};

export const nativeRoutes: Record<string, ComponentType<NativeRouteProps>> = {
  "/": Home,
  "/contact/": Contact,
  "/cookies/": Cookies,
  "/privacy/": Privacy,
  "/terms/": Terms,
};

