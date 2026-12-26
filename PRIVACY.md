# Privacy Notice

Last updated: 2026-12-26

This repository contains stateless proxy software and its [tutorial site](#tutorial-site). The proxy
does not use cookies, browser storage, a database, or an application analytics service.

## Data Processed

A deployed instance receives the request body and standard network information needed to serve an
HTTP request, including the client IP address and Cloudflare-provided country code. The Worker:

- Forwards the request payload to one configured Steem RPC node.
- Returns the country code and selected node as response metadata.
- Marks country-specific responses as private to prevent shared caching.
- Does not persist request data in application code.

Cloudflare and the selected upstream RPC operator may process or retain request and network data
under their own policies. A deployment operator may also enable platform logging outside this
repository. Do not send secrets or sensitive personal data through a public proxy.

This notice describes the public instance linked from [README.md](README.md) and the behavior of the
included source code. Independent deployments are controlled by their operators.

## Tutorial Site

The [tutorial](https://doctorlai.github.io/steem-proxy-cloudflare/) is a static page on GitHub
Pages, separate from the proxy. GitHub handles requests under its
[privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
The page also loads two Google services, which receive your IP address, browser details, and the
page address:

- **Google Analytics** uses cookies to count visits. Opt out with the
  [Google Analytics opt-out add-on](https://tools.google.com/dlpage/gaoptout).
- **Google AdSense** shows ads. Third-party vendors, including Google, use cookies to serve ads
  based on your prior visits to this and other websites. Google's advertising cookies enable it and
  its partners to serve ads based on those visits. Opt out of personalized advertising in
  [Google Ads Settings](https://adssettings.google.com/), or opt out of some third-party vendors'
  use of these cookies at [www.aboutads.info](https://www.aboutads.info/choices/).

See
[how Google uses information from sites that use its services](https://policies.google.com/technologies/partner-sites).

## Contact

Questions can be raised through the channels in [SUPPORT.md](SUPPORT.md). Security concerns should
be reported privately under [SECURITY.md](SECURITY.md).
