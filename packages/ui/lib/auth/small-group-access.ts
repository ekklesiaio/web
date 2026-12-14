import "server-only";

import type { SmallGroupAccess } from "./permissions";

import { getPermissions } from "./get-permissions";
import { getSmallGroupAccess } from "./permissions";

/** The signed-in user's small group access, read from the session permissions. */
export async function getCurrentSmallGroupAccess(): Promise<SmallGroupAccess> {
  return getSmallGroupAccess(await getPermissions());
}
