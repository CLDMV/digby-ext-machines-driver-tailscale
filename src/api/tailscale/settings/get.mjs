/**
 *
 *	@Project: @cldmv/digby-ext-machines-driver-tailscale
 *	@Filename: src/api/tailscale/settings/get.mjs
 *	@Date: 2026-10-31T21:59:08-07:00 (1793509148)
 *	@Author: Nate Corcoran <CLDMV>
 *	@Email: <Shinrai@users.noreply.github.com>
 *	-----
 *	@Last modified by: Nate Corcoran <CLDMV> (Shinrai@users.noreply.github.com)
 *	@Last modified time: 2026-12-20T15:09:07-08:00 (1797808147)
 *	-----
 *	@Copyright: Copyright (c) 2013-2026 Catalyzed Motivation Inc. All rights reserved.
 *
 */

import { protectedGet } from "@cldmv/rummage/storage";
import { settings } from "../../../../sql/settings.mjs";

/**
 * Slothlet leaf — exposed at ext.<app>.tailscale.settings.get
 * (siblings reach it as self.settings.get).
 * Cross-extension calls go through this wrapper; it consults the
 * declaration in sql/settings.mjs to validate the caller's read access.
 * Own-extension reads should use `context.storage.settings.get(key)`
 * directly from activate() — faster, no access check needed for self.
 */
export default protectedGet(settings);
