visualise the bun audit result for my repository

Pasting the response here

bun audit v1.3.1 (89fa0f34)
tar  <3.2.2
  workspace:@comp/app › fleetctl
  @semantic-release/npm › npm › node-gyp › tar
  gitmoji › kexec › node-gyp › tar
  high: Arbitrary File Creation/Overwrite due to insufficient absolute path sanitization - https://github.com/advisories/GHSA-3jfq-g458-7qm9
  high: Arbitrary File Creation/Overwrite on Windows via insufficient relative path sanitization - https://github.com/advisories/GHSA-5955-9wpr-37jh
  moderate: Denial of service while parsing a tar file due to lack of folders count validation - https://github.com/advisories/GHSA-f5x3-32g6-xq36

dompurify  <3.2.4
  workspace:@comp/app › @calcom/atoms
  workspace:@comp/app › jspdf
  workspace:@comp/app › @monaco-editor/react
  moderate: DOMPurify allows Cross-site Scripting (XSS) - https://github.com/advisories/GHSA-vhxf-7vqr-mrjg

semver  <5.7.2
  @semantic-release/npm › semver
  workspace:@trycompai/integrations › jsonwebtoken
  semantic-release › semver
  workspace:@trycompai/integrations › sharp
  syncpack › npm-package-arg › semver
  workspace:@comp/api › ts-jest
  workspace:@comp/api › ts-loader
  workspace:@comp/app › @vitejs/plugin-react
  workspace:@comp/app › @prisma/instrumentation
  workspace:@comp/app › puppeteer-core
  workspace:@comp/api › typescript-eslint
  @semantic-release/commit-analyzer › conventional-changelog-writer › semver
  @semantic-release/release-notes-generator › conventional-changelog-writer › semver
  workspace:@comp/app › eslint-config-next
  workspace:@comp/api › @nestjs/cli
  @commitlint/cli › @commitlint/lint › @commitlint/is-ignored › semver
  workspace:@comp/app › @trigger.dev/build
  workspace:@comp/app › @trigger.dev/react-hooks
  workspace:@comp/app › @trigger.dev/sdk
  workspace:@comp/api › jest
  gitmoji › kexec › node-gyp › semver
  high: semver vulnerable to Regular Expression Denial of Service - https://github.com/advisories/GHSA-c2qf-rxjj-qqgw

tough-cookie  <4.1.3
  workspace:@comp/app › jsdom
  gitmoji › kexec › node-gyp › request › tough-cookie
  @semantic-release/npm › npm › node-gyp › request › tough-cookie
  moderate: tough-cookie Prototype Pollution vulnerability - https://github.com/advisories/GHSA-72xf-g2v4-qvf3

prismjs  <1.30.0
  workspace:@comp/app › react-syntax-highlighter
  workspace:@comp/app › @react-email/components
  moderate: PrismJS DOM Clobbering vulnerability - https://github.com/advisories/GHSA-x7hr-w5r2-h6wg

request  <=2.88.2
  gitmoji › kexec › node-gyp › request
  @semantic-release/npm › npm › node-gyp › request
  moderate: Server-Side Request Forgery in Request - https://github.com/advisories/GHSA-p8p7-x288-28g6

vite  >=5.2.0 <5.2.14
  workspace:@comp/app › @dub/embed-react
  workspace:@comp/app › @vitejs/plugin-react
  workspace:@comp/app › vite-tsconfig-paths
  workspace:@comp/app › vitest
  workspace:@comp/app › @playwright/experimental-ct-react
  moderate: Vite's `server.fs.deny` is bypassed when using `?import&raw` - https://github.com/advisories/GHSA-9cwx-2883-4wfx
  moderate: Vite DOM Clobbering gadget found in vite bundled scripts that leads to XSS - https://github.com/advisories/GHSA-64vr-g452-qvp3
  moderate: Websites were able to send any requests to the development server and read the response in vite - https://github.com/advisories/GHSA-vg6x-rcgg-rjx6
  moderate: Vite bypasses server.fs.deny when using ?raw?? - https://github.com/advisories/GHSA-x574-m823-4x7w
  moderate: Vite has a `server.fs.deny` bypassed for `inline` and `raw` with `?import` query - https://github.com/advisories/GHSA-4r4m-qw57-chr8
  moderate: Vite has an `server.fs.deny` bypass with an invalid `request-target` - https://github.com/advisories/GHSA-356w-63v5-8wf4
  moderate: Vite's server.fs.deny bypassed with /. for files under project root - https://github.com/advisories/GHSA-859w-5945-r5v3
  moderate: Vite allows server.fs.deny to be bypassed with .svg or relative paths - https://github.com/advisories/GHSA-xcj6-pq6g-qj4x
  low: Vite middleware may serve files starting with the same name with the public directory - https://github.com/advisories/GHSA-g4jq-h2w9-997c
  low: Vite's `server.fs` settings were not applied to HTML files - https://github.com/advisories/GHSA-jqfw-vq24-v9c3
  moderate: vite allows server.fs.deny bypass via backslash on Windows - https://github.com/advisories/GHSA-93m4-6634-74q7

jsondiffpatch  <0.7.2
  workspace:@comp/app › @ai-sdk/rsc
  moderate: jsondiffpatch is vulnerable to Cross-site Scripting (XSS) via HtmlFormatter::nodeBegin - https://github.com/advisories/GHSA-33vc-wfww-vjfv

form-data  <2.5.4
  @azure/core-http › form-data
  workspace:@trycompai/integrations › @slack/web-api
  workspace:@trycompai/integrations › @types/node-fetch
  workspace:@comp/api › axios
  workspace:@comp/api › @types/supertest
  workspace:@comp/api › supertest
  gitmoji › kexec › node-gyp › request › form-data
  @semantic-release/npm › npm › node-gyp › request › form-data
  critical: form-data uses unsafe random function in form-data for choosing boundary - https://github.com/advisories/GHSA-fjxv-7rqg-78g4

esbuild  <=0.24.2
  workspace:@comp/app › react-email
  workspace:@trycompai/analytics › tsup
  workspace:@comp/app › @dub/embed-react
  workspace:@comp/app › @vitejs/plugin-react
  workspace:@comp/app › vite-tsconfig-paths
  workspace:@comp/app › vitest
  workspace:@comp/app › @playwright/experimental-ct-react
  moderate: esbuild enables any website to send any requests to the development server and read the response - https://github.com/advisories/GHSA-67mh-4wv8-2f99

cookie  <0.7.0
  workspace:@comp/api › express
  workspace:@comp/app › react-email
  workspace:@comp/app › @trigger.dev/build
  workspace:@comp/app › @trigger.dev/react-hooks
  workspace:@comp/app › @trigger.dev/sdk
  low: cookie accepts cookie name, path, and domain with out of bounds characters - https://github.com/advisories/GHSA-pxg6-pf52-xh8x

23 vulnerabilities (1 critical, 3 high, 16 moderate, 3 low)

To update all dependencies to the latest compatible versions:
  bun update

To update all dependencies to the latest versions (including breaking changes):
  bun update --latest