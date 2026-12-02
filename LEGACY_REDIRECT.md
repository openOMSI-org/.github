# Legacy website bridge

This repository's Pages site binds openomsi.org and redirects browser navigation to https://openomsi.net, preserving the path, query and fragment. The main website and its existing workflow remain in openOMSI-org/openOMSI.

This is a static browser redirect, not an HTTP 301. With JavaScript disabled a visitor gets a visible link to the new homepage. Unknown paths use GitHub Pages' custom 404 page; its initial HTTP status remains 404 before the browser redirects. API traffic is not supported by this bridge.

The old domain must continue reaching GitHub Pages through its current DNS/proxy. That infrastructure remains outside the current session's Cloudflare access. This bridge cannot override an old proxy redirect, origin host override, or DNS change. A permanent HTTP redirect at the old domain's edge remains preferable when its administrator can configure it.
