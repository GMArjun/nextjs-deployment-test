import nextPlugin from "eslint-config-next";

import rootConfig from "../../eslint.config.mjs";

const eslintConfig = [
  ...nextPlugin,
  ...rootConfig,
  {
    rules: {
      "react-hooks/set-state-in-effect": "warn",
    },
  },
];

export default eslintConfig;
