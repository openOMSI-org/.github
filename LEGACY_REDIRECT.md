# Secondary domain redirect

openomsi.org remains the primary website, hosted by openOMSI-org/openOMSI with its existing workflow. This repository's Pages site binds openomsi.net and redirects browser visits to https://openomsi.org, preserving the path, query string and fragment. The net domain remains verified and available for new services on separately configured subdomains.

This is a static browser redirect, not an HTTP 301. With JavaScript disabled visitors get a visible link to the primary homepage. Deep links initially use the custom 404 page before redirecting. API traffic must use its own service hostname and is not supported by this bridge.

The net DNS records remain DNS only, pointing at GitHub Pages. No changes to old-domain DNS, account ownership, permissions or billing are needed. The .org Cloudflare proxy configuration remains outside the current session's access.
