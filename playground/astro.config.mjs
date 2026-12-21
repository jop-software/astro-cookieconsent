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
