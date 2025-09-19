//const { defineConfig } = require("cypress");
import { defineConfig } from "cypress";

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      on("task", {
        log(args) {
          console.log(...args);
          return null;
        }
      });
    },
  },
});
