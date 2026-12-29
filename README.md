# Orkaflo public website

Static HTML, CSS and JavaScript. No build, database, external fonts or API keys.
Serve this folder locally with `python3 -m http.server 8000`.

- [Homepage](index.html) includes Product, Why Orka and the email demo request.
- [Privacy Policy](privacy.html) includes [account deletion instructions](privacy.html#deletion).
- [Terms & Conditions](terms.html) includes support information.

For GitHub Pages, publish the repository root from the main branch. All site paths are relative.
After deployment, test the following URLs in a signed-out browser before submitting them to the stores.

- https://rahulsahani-wmp.github.io/orka-public-website/
- https://rahulsahani-wmp.github.io/orka-public-website/privacy.html
- https://rahulsahani-wmp.github.io/orka-public-website/terms.html
- https://rahulsahani-wmp.github.io/orka-public-website/support.html
- https://rahulsahani-wmp.github.io/orka-public-website/delete-account.html

## Store submission checks

Use the public privacy page for both stores, the support page for Apple’s Support URL and the deletion page for Google Play’s deletion resource. Keep reviewer credentials in the store consoles only.

- Verify the email request process and complete a test deletion with a disposable account. Check how long deletion takes, which data remains and when it expires, including backup copies. Update the public text to match verified practices.
- Confirm service providers’ data protections, SDK and server logging, collection and sharing against the shipped app. Complete Play Data Safety and Apple App Privacy separately.
- Make the policy accessible from the app. If the app supports account creation, verify the required in-app deletion flow for ordinary users. A public email link alone cannot satisfy that requirement.
- Confirm the publisher name, actual storage and retention practices, deletion process and legal wording before publishing. Verify that connect@wingmanpartners.com accepts external email. The demo link opens a draft in the visitor’s mail app. Visitors must send it themselves.

The original OrkaFlo design exports are reference files. Only the web assets in `assets/` are needed for hosting.
