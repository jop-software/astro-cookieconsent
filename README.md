<div align="center">
    <h1>vanilla-cookieconsent + Astro Integration</h1>
</div>

> Use [vanilla-cookieconsent](https://github.com/orestbida/cookieconsent) natively in Astro 🍪

## Installation

### Installation using the Astro CLI

Using the Astro CLI is the [recommended way](https://docs.astro.build/en/guides/integrations-guide/#automatic-integration-setup) to setup integrations in Astro.

```console
# npm
npx astro add @jop-software/astro-cookieconsent

# pnpm
pnpm astro add @jop-software/astro-cookieconsent
```

### Manual Installation

When the automatic setup from Astro is not an option for you, feel free to install the package manually.

```console
# npm
npm install @jop-software/astro-cookieconsent

# pnpm
pnpm add @jop-software/astro-cookieconsent
```

Make sure that either your package manager installs peer dependencies or to manually install the [`vanilla-cookieconsent`](https://www.npmjs.com/package/vanilla-cookieconsent) package.

## Usage

Add the integration to your Astro config. The configuration is passed directly to [vanilla-cookieconsent](https://github.com/orestbida/cookieconsent), so you can use all of its [configuration options](https://cookieconsent.orestbida.com/reference/configuration-reference.html).

> [!IMPORTANT]
> `categories` and `language` are **required**. Without them, no consent banner is shown and the browser console logs an error.
> The configuration uses the format of vanilla-cookieconsent **v3**. Configurations written for v2 do not work.

```javascript
// astro.config.mjs
import { defineConfig } from "astro/config";
import cookieconsent from "@jop-software/astro-cookieconsent";

export default defineConfig({
  integrations: [
    cookieconsent({
      guiOptions: {
        consentModal: {
          layout: "cloud",
          position: "bottom center",
          equalWeightButtons: true,
          flipButtons: false,
        },
        preferencesModal: {
          layout: "box",
          position: "right",
          equalWeightButtons: true,
          flipButtons: false,
        },
      },
      // Required: at least one category.
      categories: {
        necessary: {
          enabled: true, // enabled by default
          readOnly: true, // cannot be disabled
        },
        // Optional categories are disabled until the visitor opts in.
        analytics: {},
        marketing: {},
      },
      // Required: at least one language.
      language: {
        default: "en",
        translations: {
          en: {
            consentModal: {
              title: "We use cookies",
              description:
                "We use cookies to make this website work and, with your consent, to understand how it is used.",
              acceptAllBtn: "Accept all",
              acceptNecessaryBtn: "Reject all",
              showPreferencesBtn: "Manage preferences",
            },
            preferencesModal: {
              title: "Cookie preferences",
              acceptAllBtn: "Accept all",
              acceptNecessaryBtn: "Reject all",
              savePreferencesBtn: "Save preferences",
              closeIconLabel: "Close",
              sections: [
                {
                  title: "Strictly necessary",
                  description: "Required for the website to work. They cannot be disabled.",
                  linkedCategory: "necessary",
                },
                {
                  title: "Analytics",
                  description: "Help us understand how visitors use the website.",
                  linkedCategory: "analytics",
                },
                {
                  title: "Marketing",
                  description: "Used to show you relevant advertising.",
                  linkedCategory: "marketing",
                },
              ],
            },
          },
        },
      },
    }),
  ],
});
```

The integration adds the vanilla-cookieconsent script and stylesheet to every page. You don't need to import anything else.

> [!TIP]
> Using `astro.config.ts`? The integration exports the `CookieConsentConfig` type:
> `import cookieconsent, { type CookieConsentConfig } from "@jop-software/astro-cookieconsent";`

### Open the preferences dialog

Any element with `data-cc="show-preferencesModal"` opens the preferences dialog, for example in your footer:

```html
<button type="button" data-cc="show-preferencesModal">Cookie preferences</button>
```

## Reacting to consent

Functions in the configuration (for example `onConsent` or `onChange`) are **not supported**: the configuration is serialized to JSON when it's passed from `astro.config.mjs` to the browser, and functions are silently dropped. Use one of the following instead.

### Load scripts only after consent

Set `type="text/plain"` and a `data-category` on a script. vanilla-cookieconsent runs it once the visitor accepts that category. See [Manage scripts](https://cookieconsent.orestbida.com/advanced/manage-scripts.html).

```html
<script type="text/plain" data-category="analytics">
  // runs only after the visitor accepted "analytics"
</script>
```

### Events

vanilla-cookieconsent dispatches events on `window` for every callback. See [Callbacks and events](https://cookieconsent.orestbida.com/advanced/callbacks-events.html).

| Event | Fired when | `event.detail` |
| --- | --- | --- |
| `cc:onFirstConsent` | the visitor makes their first choice | `cookie` |
| `cc:onConsent` | the visitor makes their first choice, and on every page load once consent exists | `cookie` |
| `cc:onChange` | the visitor changes their choice | `cookie`, `changedCategories`, `changedServices` |
| `cc:onModalReady` | a dialog is created in the DOM | `modalName`, `modal` |
| `cc:onModalShow` | a dialog is opened | `modalName` |
| `cc:onModalHide` | a dialog is closed | `modalName` |

Register the listeners in a `<script is:inline>` in the `<head>` of your layout. vanilla-cookieconsent fires `cc:onConsent` as soon as it starts, and a regular Astro `<script>` may be loaded too late to catch it.

```astro
---
// src/layouts/Layout.astro
---
<html lang="en">
  <head>
    <script is:inline>
      window.addEventListener("cc:onConsent", ({ detail }) => {
        console.log("Accepted categories:", detail.cookie.categories);
      });

      window.addEventListener("cc:onChange", ({ detail }) => {
        console.log("Changed categories:", detail.changedCategories);
      });
    </script>
  </head>
  <body>
    <slot />
  </body>
</html>
```

### Using the API

You can import vanilla-cookieconsent in your own scripts. It is the same instance the integration started, so the full [API](https://cookieconsent.orestbida.com/reference/api-reference.html) is available:

```astro
<script>
  import * as CookieConsent from "vanilla-cookieconsent";

  if (CookieConsent.acceptedCategory("analytics")) {
    // ...
  }
</script>
```

## Theming and dark mode

vanilla-cookieconsent uses its dark theme when the `cc--darkmode` class is set on `<html>`. If your site switches themes with a `dark` class on `<html>` (as many Tailwind themes do), keep both in sync:

```astro
<head>
  <script is:inline>
    const html = document.documentElement;
    const syncDarkMode = () =>
      html.classList.toggle("cc--darkmode", html.classList.contains("dark"));
    syncDarkMode();
    new MutationObserver(syncDarkMode).observe(html, {
      attributes: true,
      attributeFilter: ["class"],
    });
  </script>
</head>
```

To match your site's colors, override vanilla-cookieconsent's CSS variables in a global stylesheet, for example:

```css
#cc-main {
  --cc-bg: #ffffff;
  --cc-primary-color: #1f2937;
  --cc-btn-primary-bg: #4f46e5;
  --cc-btn-primary-border-color: #4f46e5;
  --cc-btn-primary-hover-bg: #4338ca;
  --cc-btn-primary-hover-border-color: #4338ca;
}
```

See [UI customization](https://cookieconsent.orestbida.com/advanced/ui-customization.html) for all variables and the dark mode defaults.

## Troubleshooting

- **No consent banner, and an error in the browser console:** check that your configuration contains `categories` and `language` (see [Usage](#usage)).
- **No consent banner in automated tests (Playwright, Puppeteer, …):** vanilla-cookieconsent hides the banner from bots by default. Set `hideFromBots: false` in your test configuration.
- **The banner was shown once and never again:** that's expected after the visitor made a choice. Delete the `cc_cookie` cookie to see it again.

## Development

The [`playground/`](playground) folder contains a small Astro site that uses the local build of this integration. It uses the configuration from [Usage](#usage) and shows the events, script blocking, the API and dark mode from this README.

```console
pnpm install
pnpm --dir playground install
pnpm run playground
```

Then open http://localhost:4321. After changing `src/`, run `pnpm run build` again (or keep `pnpm run build:watch` running) and reload the page.

## Versions

| Version | State | `vanilla-cookieconsent` Version |
| --- | --- | --- |
| `3.x` | ![Active support](https://img.shields.io/badge/active_support-green?style=for-the-badge) | `3.x` |
| `2.x` | ![Security and enterprise](https://img.shields.io/badge/security_and_enterprise-orange?style=for-the-badge) | `2.x` |
| `1.x` | ![Unsupported](https://img.shields.io/badge/unsupported-red?style=for-the-badge) | `2.x` |


## Professional support

Professional support is available. Please contact [support@jop-software.de](mailto:support@jop-software.de) for more information.

<div align=center>&copy; 2023–2026, <a href="https://jop-software.de">jop-software Inh. Johannes Przymusinski</a></div>
