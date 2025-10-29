import { type AstroIntegration } from "astro";
import { type CookieConsentConfig } from "vanilla-cookieconsent";

const createPlugin = (config: CookieConsentConfig): AstroIntegration => {
  const onChangeString = config.onChange?.toString()
  const onConsentString = config.onConsent?.toString()
  const onFirstConsentString = config.onFirstConsent?.toString()
  return {
    name: "@jop-software/astro-cookieconsent",
    hooks: {
      "astro:config:setup": async ({ injectScript }) => {
        injectScript(
          "page",
          "import * as cookieConsent from 'vanilla-cookieconsent';"
        );
        injectScript(
          "page-ssr",
          "import 'vanilla-cookieconsent/dist/cookieconsent.css';"
        );
        injectScript("page", `window.__astro_cc_config=${JSON.stringify(config)};`);
        if(onChangeString){
            injectScript("page", `window.__astro_cc_config.onChange = ${onChangeString};`);
        }
        if(onConsentString){
            injectScript("page", `window.__astro_cc_config.onConsent = ${onConsentString};`);
        }
        if(onFirstConsentString){
            injectScript("page", `window.__astro_cc_config.onFirstConsent = ${onFirstConsentString};`);
        }
        injectScript("page", `cookieConsent.run(window.__astro_cc_config);`);
      },
    },
  };
};

export type { CookieConsentConfig };

export default createPlugin;
